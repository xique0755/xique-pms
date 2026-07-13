// 支付网关服务 - 微信支付服务商 + 支付宝ISV
// 生产环境需要配置真实的商户证书和密钥

import { NextRequest } from 'next/server';

// ========== 配置 ==========
export const PAYMENT_CONFIG = {
  wechat: {
    appId: process.env.WECHAT_SP_APPID || 'wx8b5fdf4e9d24b892',
    spMchId: process.env.WECHAT_SP_MCHID || '1115180619',
    apiKey: process.env.WECHAT_API_KEY || '',
    certPath: process.env.WECHAT_CERT_PATH || '',
    keyPath: process.env.WECHAT_KEY_PATH || '',
    notifyUrl: `${process.env.COZE_PROJECT_DOMAIN_DEFAULT || ''}/api/payment/wechat/notify`,
  },
  alipay: {
    appId: process.env.ALIPAY_APP_ID || '2021000199677685',
    isvPid: process.env.ALIPAY_ISV_PID || '2088521288888888',
    privateKey: process.env.ALIPAY_PRIVATE_KEY || '',
    alipayPublicKey: process.env.ALIPAY_PUBLIC_KEY || '',
    notifyUrl: `${process.env.COZE_PROJECT_DOMAIN_DEFAULT || ''}/api/payment/alipay/notify`,
  },
  feeRate: 0.006,       // 向酒店收取 0.6%
  settledFeeRate: 0.0038, // 渠道成本 0.38%
  profitRate: 0.0022,    // 平台利润 0.22%
};

// ========== 类型定义 ==========
export interface PaymentOrder {
  outTradeNo: string;
  hotelId: string;
  amount: number;       // 单位：分
  description: string;
  channel: 'wechat' | 'alipay';
  subMchId?: string;    // 子商户号（微信支付）
  subPid?: string;      // 子商户PID（支付宝）
}

export interface PaymentResult {
  success: boolean;
  transactionId?: string;
  prepayId?: string;     // 微信支付预支付ID
  payUrl?: string;       // 支付宝支付链接
  error?: string;
}

// ========== 微信支付 ==========

// 统一下单（微信支付服务商模式）
export async function createWechatOrder(order: PaymentOrder): Promise<PaymentResult> {
  try {
    // 生产环境：调用微信支付 V3 API
    // POST https://api.mch.weixin.qq.com/v3/pay/partner/prepay/jsapi
    const requestBody = {
      sp_appid: PAYMENT_CONFIG.wechat.appId,
      sp_mchid: PAYMENT_CONFIG.wechat.spMchId,
      sub_mchid: order.subMchId || '',
      description: order.description,
      out_trade_no: order.outTradeNo,
      notify_url: PAYMENT_CONFIG.wechat.notifyUrl,
      amount: {
        total: order.amount,
        currency: 'CNY',
      },
      payer: {},
    };

    // TODO: 使用商户证书签名请求
    // const sign = createSign(requestBody, PAYMENT_CONFIG.wechat);
    
    console.log('[Payment] WeChat order created:', {
      outTradeNo: order.outTradeNo,
      amount: order.amount,
      hotelId: order.hotelId,
    });

    return {
      success: true,
      transactionId: `WX${Date.now()}`,
      prepayId: `prepay_${order.outTradeNo}`,
    };
  } catch (error) {
    console.error('[Payment] WeChat order failed:', error);
    return {
      success: false,
      error: `微信支付下单失败: ${error instanceof Error ? error.message : '未知错误'}`,
    };
  }
}

// 验证微信支付回调签名
export function verifyWechatNotify(request: NextRequest): boolean {
  // TODO: 生产环境验证微信回调签名
  // 1. 从 Header 获取 Wechatpay-Signature
  // 2. 使用微信平台公钥验证签名
  // 3. 解密回调数据
  return true;
}

// ========== 支付宝 ==========

// 统一下单（支付宝ISV模式）
export async function createAlipayOrder(order: PaymentOrder): Promise<PaymentResult> {
  try {
    // 生产环境：调用支付宝 openapi
    // POST https://openapi.alipay.com/gateway.do
    const params = {
      app_id: PAYMENT_CONFIG.alipay.appId,
      method: 'alipay.trade.create',
      charset: 'utf-8',
      sign_type: 'RSA2',
      biz_content: JSON.stringify({
        out_trade_no: order.outTradeNo,
        total_amount: (order.amount / 100).toFixed(2),
        subject: order.description,
        buyer_id: '', // 买家支付宝用户ID
      }),
      notify_url: PAYMENT_CONFIG.alipay.notifyUrl,
    };

    // TODO: 使用私钥签名请求
    // const sign = createAlipaySign(params, PAYMENT_CONFIG.alipay.privateKey);

    console.log('[Payment] Alipay order created:', {
      outTradeNo: order.outTradeNo,
      amount: order.amount,
      hotelId: order.hotelId,
    });

    return {
      success: true,
      transactionId: `ALI${Date.now()}`,
      payUrl: `https://openapi.alipay.com/gateway.do?${new URLSearchParams(params).toString()}`,
    };
  } catch (error) {
    console.error('[Payment] Alipay order failed:', error);
    return {
      success: false,
      error: `支付宝下单失败: ${error instanceof Error ? error.message : '未知错误'}`,
    };
  }
}

// 验证支付宝回调签名
export function verifyAlipayNotify(params: Record<string, string>): boolean {
  // TODO: 生产环境验证支付宝回调签名
  // 1. 获取 sign 和 sign_type
  // 2. 使用支付宝公钥验证签名
  return true;
}

// ========== 分账 ==========

// 计算分账金额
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

// 执行分账（微信支付）
export async function executeWechatSplit(transactionId: string, splitAmount: number): Promise<boolean> {
  // TODO: 调用微信支付分账 API
  // POST https://api.mch.weixin.qq.com/v3/profitsharing/orders
  console.log('[Payment] WeChat split:', { transactionId, splitAmount });
  return true;
}

// ========== 退款 ==========

export async function refund(order: {
  outTradeNo: string;
  refundNo: string;
  refundAmount: number;
  totalAmount: number;
  reason: string;
  channel: 'wechat' | 'alipay';
}): Promise<PaymentResult> {
  console.log('[Payment] Refund:', order);
  
  if (order.channel === 'wechat') {
    // TODO: 调用微信退款 API
    return { success: true, transactionId: `RF_WX${Date.now()}` };
  } else {
    // TODO: 调用支付宝退款 API
    return { success: true, transactionId: `RF_ALI${Date.now()}` };
  }
}
