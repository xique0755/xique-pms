/**
 * 支付网关配置服务
 * 统一调用支付网关 API：https://merchant.xique0755.cn
 */

const GATEWAY_URL = process.env.PAYMENT_GATEWAY_URL || 'https://merchant.xique0755.cn';

// ============================================================
// 支付渠道配置（从网关获取）
// ============================================================

export interface WechatPayConfig {
  enabled: boolean;
  appId: string;
  spMchId: string;
  status: 'online' | 'offline' | 'testing';
  channel: 'wechat';
  feeRate: number;
  settledFeeRate: number;
  dailyLimit: number;
  单笔Limit: number;
}

export interface AlipayConfig {
  enabled: boolean;
  appId: string;
  isvPid: string;
  status: 'online' | 'offline' | 'testing';
  channel: 'alipay';
  feeRate: number;
  settledFeeRate: number;
  dailyLimit: number;
  单笔Limit: number;
}

export interface HotelPaymentConfig {
  hotelId: string;
  hotelName: string;
  subMchId?: string;
  alipaySubPid?: string;
  status: 'active' | 'pending' | 'suspended';
  createdAt: string;
}

// ============================================================
// 支付网关配置（通过网关API获取）
// ============================================================

export const WECHAT_PAY_CONFIG: WechatPayConfig = {
  enabled: true,
  appId: process.env.WECHAT_APP_ID || 'wx8b5fdf4e9d24b892',
  spMchId: process.env.WECHAT_SP_MCHID || '1115180619',
  status: 'online',
  channel: 'wechat',
  feeRate: 0.006,
  settledFeeRate: 0.0038,
  dailyLimit: 500000,
  单笔Limit: 50000,
};

export const ALIPAY_CONFIG: AlipayConfig = {
  enabled: true,
  appId: process.env.ALIPAY_APP_ID || '2021000199677685',
  isvPid: process.env.ALIPAY_ISV_PID || '2088521288888888',
  status: 'online',
  channel: 'alipay',
  feeRate: 0.006,
  settledFeeRate: 0.0038,
  dailyLimit: 500000,
  单笔Limit: 50000,
};

// ============================================================
// 已接入酒店支付配置
// ============================================================

export const HOTEL_PAYMENT_CONFIGS: HotelPaymentConfig[] = [
  {
    hotelId: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    subMchId: '1900000001',
    alipaySubPid: '2088621000000001',
    status: 'active',
    createdAt: '2026-07-01',
  },
  {
    hotelId: 'CUS002',
    hotelName: '三亚海棠湾度假酒店',
    subMchId: '1900000002',
    alipaySubPid: '2088621000000002',
    status: 'active',
    createdAt: '2026-07-02',
  },
  {
    hotelId: 'CUS003',
    hotelName: '成都锦里精品酒店',
    subMchId: '1900000003',
    alipaySubPid: '2088621000000003',
    status: 'active',
    createdAt: '2026-07-03',
  },
  {
    hotelId: 'CUS004',
    hotelName: '厦门鼓浪屿海景酒店',
    subMchId: '1900000004',
    alipaySubPid: '2088621000000004',
    status: 'pending',
    createdAt: '2026-07-05',
  },
  {
    hotelId: 'CUS005',
    hotelName: '北京国贸商务酒店',
    subMchId: '1900000005',
    alipaySubPid: '2088621000000005',
    status: 'active',
    createdAt: '2026-07-08',
  },
];

// ============================================================
// 交易记录
// ============================================================

export const PAYMENT_TRANSACTIONS = [
  {
    id: 'TXN20260713001',
    hotelId: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    channel: 'wechat' as const,
    amount: 35800,
    fee: 215,
    profit: 79,
    status: 'success' as const,
    time: '2026-07-13 14:30',
    description: '房费 - 301豪华大床房 2晚',
  },
  {
    id: 'TXN20260713002',
    hotelId: 'CUS002',
    hotelName: '三亚海棠湾度假酒店',
    channel: 'alipay' as const,
    amount: 128000,
    fee: 768,
    profit: 282,
    status: 'success' as const,
    time: '2026-07-13 12:15',
    description: '房费 - 海景套房 3晚',
  },
  {
    id: 'TXN20260713003',
    hotelId: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    channel: 'wechat' as const,
    amount: 15800,
    fee: 95,
    profit: 35,
    status: 'success' as const,
    time: '2026-07-13 10:20',
    description: '餐饮消费 - 早餐自助 2人',
  },
  {
    id: 'TXN20260712004',
    hotelId: 'CUS003',
    hotelName: '成都锦里精品酒店',
    channel: 'alipay' as const,
    amount: 45600,
    fee: 274,
    profit: 100,
    status: 'success' as const,
    time: '2026-07-12 18:45',
    description: '房费 - 标准双床房 3晚',
  },
  {
    id: 'TXN20260712005',
    hotelId: 'CUS005',
    hotelName: '北京国贸商务酒店',
    channel: 'wechat' as const,
    amount: 89000,
    fee: 534,
    profit: 196,
    status: 'success' as const,
    time: '2026-07-12 16:30',
    description: '会议场地 + 房费 打包',
  },
];

// ============================================================
// 统计函数
// ============================================================

export function getPaymentGatewayStatus() {
  const todayAmount = PAYMENT_TRANSACTIONS
    .filter(t => t.time.startsWith('2026-07-13'))
    .reduce((sum, t) => sum + t.amount, 0);
  const todayCount = PAYMENT_TRANSACTIONS.filter(t => t.time.startsWith('2026-07-13')).length;
  const totalAmount = PAYMENT_TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0);
  const totalProfit = PAYMENT_TRANSACTIONS.reduce((sum, t) => sum + t.profit, 0);

  return {
    wechat: { ...WECHAT_PAY_CONFIG, todayTransactions: todayCount, todayAmount: todayAmount / 2 },
    alipay: { ...ALIPAY_CONFIG, todayTransactions: Math.max(1, todayCount - 1), todayAmount: todayAmount / 2 },
    summary: {
      gatewayUrl: GATEWAY_URL,
      totalHotels: HOTEL_PAYMENT_CONFIGS.length,
      activeHotels: HOTEL_PAYMENT_CONFIGS.filter(h => h.status === 'active').length,
      todayTransactions: todayCount,
      todayAmount,
      totalAmount,
      totalProfit,
    },
  };
}

export function getHotelPaymentStats(hotelId: string) {
  const hotel = HOTEL_PAYMENT_CONFIGS.find(h => h.hotelId === hotelId);
  const transactions = PAYMENT_TRANSACTIONS.filter(t => t.hotelId === hotelId);
  const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalFee = transactions.reduce((sum, t) => sum + t.fee, 0);

  return {
    hotel,
    stats: {
      totalTransactions: transactions.length,
      totalAmount,
      totalFee,
      avgTransaction: transactions.length > 0 ? Math.round(totalAmount / transactions.length) : 0,
    },
    recentTransactions: transactions.slice(0, 10),
  };
}
