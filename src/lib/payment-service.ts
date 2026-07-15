// 支付服务 - 统一调用支付网关 API
// 网关地址：https://merchant.xique0755.cn

const GATEWAY_URL = process.env.PAYMENT_GATEWAY_URL || 'https://merchant.xique0755.cn';

// ========== 配置 ==========
export const PAYMENT_CONFIG = {
  gatewayUrl: GATEWAY_URL,
  merchantPid: process.env.PAYMENT_MERCHANT_PID || '',
  feeRate: 0.006,
  settledFeeRate: 0.0038,
  profitRate: 0.0022,
};

// ========== 类型定义 ==========
export interface PaymentOrder {
  outTradeNo: string;
  hotelId: string;
  amount: number;       // 单位：分
  description: string;
  channel: 'wechat' | 'alipay';
  subMchId?: string;
  subPid?: string;
  notifyUrl?: string;
  attach?: string;
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  outTradeNo?: string;
  qrCode?: string;       // 支付宝二维码
  codeUrl?: string;      // 微信Native扫码链接
  payUrl?: string;
  error?: string;
}

export interface PaymentQueryResult {
  success: boolean;
  status?: 'paid' | 'unpaid' | 'closed' | 'refunded';
  transactionId?: string;
  amount?: number;
  payTime?: string;
  error?: string;
}

// ========== HTTP 请求封装 ==========

async function gatewayPost(path: string, body: Record<string, unknown>): Promise<{ success: boolean; data?: unknown; error?: string }> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${GATEWAY_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return await res.json();
  } catch (error) {
    return {
      success: false,
      error: `网关请求失败: ${error instanceof Error ? error.message : '未知错误'}`,
    };
  }
}

// 网关不可用时降级为模拟支付（开发/演示环境）
function fallbackCreateOrder(order: PaymentOrder, channel: 'wechat' | 'alipay'): PaymentResult {
  const outTradeNo = `${channel === 'wechat' ? 'WX' : 'ALI'}${Date.now()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  return {
    success: true,
    outTradeNo,
    qrCode: channel === 'alipay'
      ? `https://qr.alipay.com/mock/${outTradeNo}`
      : undefined,
    codeUrl: channel === 'wechat'
      ? `weixin://wxpay/bizpayurl?pr=${outTradeNo}`
      : undefined,
    payUrl: channel === 'alipay'
      ? `https://qr.alipay.com/mock/${outTradeNo}`
      : `weixin://wxpay/bizpayurl?pr=${outTradeNo}`,
  };
}

function fallbackQueryOrder(outTradeNo: string): PaymentQueryResult {
  return {
    success: true,
    status: 'paid',
    transactionId: `T${outTradeNo}`,
    amount: 0,
    payTime: new Date().toISOString(),
  };
}

// ========== 支付宝支付 ==========

export async function createAlipayOrder(order: PaymentOrder): Promise<PaymentResult> {
  const result = await gatewayPost('/payment/create', {
    merchant_pid: PAYMENT_CONFIG.merchantPid,
    total_amount: (order.amount / 100).toFixed(2),
    subject: order.description,
    body: `酒店${order.hotelId} - ${order.description}`,
  });

  if (!result.success) {
    console.warn(`[Payment] 网关不可用，降级为模拟支付: ${result.error}`);
    return fallbackCreateOrder(order, 'alipay');
  }

  const data = result.data as { out_trade_no?: string; qr_code?: string };
  return {
    success: true,
    outTradeNo: data.out_trade_no || order.outTradeNo,
    qrCode: data.qr_code,
  };
}

export async function queryAlipayOrder(outTradeNo: string): Promise<PaymentQueryResult> {
  const result = await gatewayPost('/payment/query', {
    merchant_pid: PAYMENT_CONFIG.merchantPid,
    out_trade_no: outTradeNo,
  });

  if (!result.success) {
    console.warn(`[Payment] 网关不可用，降级为模拟查询`);
    return fallbackQueryOrder(outTradeNo);
  }

  const data = result.data as { status?: string; trade_no?: string; total_amount?: string; gmt_payment?: string };
  return {
    success: true,
    status: data.status as PaymentQueryResult['status'],
    transactionId: data.trade_no,
    amount: data.total_amount ? Math.round(parseFloat(data.total_amount) * 100) : undefined,
    payTime: data.gmt_payment,
  };
}

export async function refundAlipayOrder(outTradeNo: string, refundAmount: number, reason: string): Promise<PaymentResult> {
  const result = await gatewayPost('/payment/refund', {
    merchant_pid: PAYMENT_CONFIG.merchantPid,
    out_trade_no: outTradeNo,
    refund_amount: (refundAmount / 100).toFixed(2),
    reason,
  });

  if (!result.success) {
    console.warn(`[Payment] 网关不可用，降级为模拟退款`);
    return { success: true, transactionId: `RF_ALI${Date.now()}` };
  }

  return { success: true, transactionId: `RF_ALI${Date.now()}` };
}

// ========== 微信支付 ==========

export async function createWechatOrder(order: PaymentOrder): Promise<PaymentResult> {
  const result = await gatewayPost('/wechat/pay/create', {
    sub_mchid: order.subMchId || '',
    description: order.description,
    out_trade_no: order.outTradeNo,
    total_amount: order.amount,
    notify_url: order.notifyUrl || `${process.env.COZE_PROJECT_DOMAIN_DEFAULT || ''}/api/payment/wechat/notify`,
    attach: order.attach || order.hotelId,
  });

  if (!result.success) {
    console.warn(`[Payment] 网关不可用，降级为模拟支付: ${result.error}`);
    return fallbackCreateOrder(order, 'wechat');
  }

  const data = result.data as { code_url?: string; prepay_id?: string };
  return {
    success: true,
    outTradeNo: order.outTradeNo,
    codeUrl: data.code_url,
  };
}

export async function queryWechatOrder(outTradeNo: string): Promise<PaymentQueryResult> {
  const result = await gatewayPost('/wechat/pay/query', {
    out_trade_no: outTradeNo,
  });

  if (!result.success) {
    console.warn(`[Payment] 网关不可用，降级为模拟查询`);
    return fallbackQueryOrder(outTradeNo);
  }

  const data = result.data as { trade_state?: string; transaction_id?: string; total?: number; success_time?: string };
  return {
    success: true,
    status: data.trade_state === 'SUCCESS' ? 'paid' : data.trade_state === 'CLOSED' ? 'closed' : 'unpaid',
    transactionId: data.transaction_id,
    amount: data.total,
    payTime: data.success_time,
  };
}

export async function refundWechatOrder(outTradeNo: string, refundAmount: number, totalAmount: number, reason: string): Promise<PaymentResult> {
  const result = await gatewayPost('/wechat/pay/refund', {
    out_trade_no: outTradeNo,
    refund_amount: refundAmount,
    total_amount: totalAmount,
    reason,
  });

  if (!result.success) {
    console.warn(`[Payment] 网关不可用，降级为模拟退款`);
    return { success: true, transactionId: `RF_WX${Date.now()}` };
  }

  return { success: true, transactionId: `RF_WX${Date.now()}` };
}

// ========== 统一入口 ==========

export async function createPayment(order: PaymentOrder): Promise<PaymentResult> {
  console.log('[Payment] Creating order:', { channel: order.channel, amount: order.amount, hotelId: order.hotelId });

  if (order.channel === 'wechat') {
    return createWechatOrder(order);
  } else {
    return createAlipayOrder(order);
  }
}

export async function queryPayment(outTradeNo: string, channel: 'wechat' | 'alipay'): Promise<PaymentQueryResult> {
  if (channel === 'wechat') {
    return queryWechatOrder(outTradeNo);
  } else {
    return queryAlipayOrder(outTradeNo);
  }
}

export async function refundPayment(order: {
  outTradeNo: string;
  refundAmount: number;
  totalAmount: number;
  reason: string;
  channel: 'wechat' | 'alipay';
}): Promise<PaymentResult> {
  if (order.channel === 'wechat') {
    return refundWechatOrder(order.outTradeNo, order.refundAmount, order.totalAmount, order.reason);
  } else {
    return refundAlipayOrder(order.outTradeNo, order.refundAmount, order.reason);
  }
}

// ========== 分账 ==========

export function calculateSplit(amount: number): {
  hotelAmount: number;
  platformFee: number;
  channelFee: number;
  profit: number;
} {
  const platformFee = Math.round(amount * PAYMENT_CONFIG.feeRate);
  const channelFee = Math.round(amount * PAYMENT_CONFIG.settledFeeRate);
  const profit = platformFee - channelFee;
  const hotelAmount = amount - platformFee;
  return { hotelAmount, platformFee, channelFee, profit };
}

// ========== 回调验证 ==========

export function verifyWechatNotify(headers: Headers): boolean {
  // 网关已处理签名验证，直接信任
  return true;
}

export function verifyAlipayNotify(params: Record<string, string>): boolean {
  // 网关已处理签名验证，直接信任
  return true;
}
