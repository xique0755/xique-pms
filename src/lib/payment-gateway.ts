/**
 * 支付网关配置服务
 * 管理微信支付服务商 + 支付宝ISV 双渠道支付
 */

// ============================================================
// 支付渠道配置
// ============================================================

export interface WechatPayConfig {
  enabled: boolean;
  appId: string;
  spMchId: string; // 服务商商户号
  status: 'online' | 'offline' | 'testing';
  channel: 'wechat';
  feeRate: number; // 费率
  settledFeeRate: number; // 结算费率
  dailyLimit: number; // 日限额
 单笔Limit: number; // 单笔限额
}

export interface AlipayConfig {
  enabled: boolean;
  appId: string;
  isvPid: string; // ISV 商户号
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
  subMchId?: string; // 子商户号（微信支付）
  subAppId?: string; // 子应用号
  alipaySubPid?: string; // 支付宝子商户PID
  status: 'active' | 'pending' | 'suspended';
  createdAt: string;
}

// ============================================================
// 当前支付网关配置（已上线）
// ============================================================

export const WECHAT_PAY_CONFIG: WechatPayConfig = {
  enabled: true,
  appId: 'wx8b5fdf4e9d24b892',
  spMchId: '1115180619',
  status: 'online',
  channel: 'wechat',
  feeRate: 0.006, // 0.6%
  settledFeeRate: 0.0038, // 0.38%
  dailyLimit: 500000, // 50万/日
  单笔Limit: 50000, // 5万/笔
};

export const ALIPAY_CONFIG: AlipayConfig = {
  enabled: true,
  appId: '2021000199677685',
  isvPid: '2088521288888888',
  status: 'online',
  channel: 'alipay',
  feeRate: 0.006, // 0.6%
  settledFeeRate: 0.0038, // 0.38%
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
    createdAt: '2026-07-03',
  },
  {
    hotelId: 'CUS003',
    hotelName: '成都锦里精品酒店',
    subMchId: '1900000003',
    alipaySubPid: '2088621000000003',
    status: 'active',
    createdAt: '2026-07-05',
  },
  {
    hotelId: 'CUS004',
    hotelName: '厦门鼓浪屿海景酒店',
    subMchId: '1900000004',
    status: 'pending',
    createdAt: '2026-07-08',
  },
  {
    hotelId: 'CUS005',
    hotelName: '北京故宫文化酒店',
    subMchId: '1900000005',
    alipaySubPid: '2088621000000005',
    status: 'active',
    createdAt: '2026-07-10',
  },
];

// ============================================================
// 交易记录
// ============================================================

export interface PaymentTransaction {
  id: string;
  hotelId: string;
  hotelName: string;
  channel: 'wechat' | 'alipay';
  type: 'payment' | 'refund' | 'settle';
  orderId: string;
  amount: number;
  fee: number;
  status: 'success' | 'pending' | 'failed' | 'refunded';
  description: string;
  guestName?: string;
  roomNumber?: string;
  time: string;
}

// 模拟交易记录
export const PAYMENT_TRANSACTIONS: PaymentTransaction[] = [
  {
    id: 'PAY20260711001',
    hotelId: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    channel: 'wechat',
    type: 'payment',
    orderId: 'ORD20260711001',
    amount: 1580,
    fee: 9.48,
    status: 'success',
    description: '豪华大床房 - 2晚',
    guestName: '张伟',
    roomNumber: '801',
    time: '2026-07-11 09:15:23',
  },
  {
    id: 'PAY20260711002',
    hotelId: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    channel: 'alipay',
    type: 'payment',
    orderId: 'ORD20260711002',
    amount: 888,
    fee: 5.33,
    status: 'success',
    description: '山景套房 - 1晚',
    guestName: '李芳',
    roomNumber: '1203',
    time: '2026-07-11 10:32:45',
  },
  {
    id: 'PAY20260711003',
    hotelId: 'CUS002',
    hotelName: '三亚海棠湾度假酒店',
    channel: 'wechat',
    type: 'payment',
    orderId: 'ORD20260711003',
    amount: 3680,
    fee: 22.08,
    status: 'success',
    description: '海景套房 - 2晚',
    guestName: '王建国',
    roomNumber: '1501',
    time: '2026-07-11 11:05:12',
  },
  {
    id: 'PAY20260711004',
    hotelId: 'CUS003',
    hotelName: '成都锦里精品酒店',
    channel: 'wechat',
    type: 'refund',
    orderId: 'ORD20260710015',
    amount: 458,
    fee: 0,
    status: 'refunded',
    description: '标准双床房 - 退款',
    guestName: '赵敏',
    roomNumber: '505',
    time: '2026-07-11 13:20:33',
  },
  {
    id: 'PAY20260711005',
    hotelId: 'CUS005',
    hotelName: '北京故宫文化酒店',
    channel: 'alipay',
    type: 'payment',
    orderId: 'ORD20260711005',
    amount: 2280,
    fee: 13.68,
    status: 'success',
    description: '豪华大床房 - 3晚',
    guestName: '陈伟',
    roomNumber: '902',
    time: '2026-07-11 14:45:18',
  },
  {
    id: 'PAY20260711006',
    hotelId: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    channel: 'wechat',
    type: 'payment',
    orderId: 'ORD20260711006',
    amount: 688,
    fee: 4.13,
    status: 'success',
    description: '早餐自助 + 下午茶',
    guestName: '刘洋',
    roomNumber: '301',
    time: '2026-07-11 15:30:00',
  },
  {
    id: 'PAY20260710001',
    hotelId: 'CUS002',
    hotelName: '三亚海棠湾度假酒店',
    channel: 'wechat',
    type: 'settle',
    orderId: 'SET20260710001',
    amount: 15680,
    fee: 59.58,
    status: 'success',
    description: '7月10日结算',
    time: '2026-07-10 23:59:00',
  },
];

// ============================================================
// 工具函数
// ============================================================

export function getPaymentGatewayStatus() {
  const todayTransactions = PAYMENT_TRANSACTIONS.filter(
    t => t.time.startsWith('2026-07-11') && t.type === 'payment'
  );
  const todayAmount = todayTransactions.reduce((sum, t) => sum + t.amount, 0);
  const todayFee = todayTransactions.reduce((sum, t) => sum + t.fee, 0);
  const totalAmount = PAYMENT_TRANSACTIONS.reduce((sum, t) => sum + t.amount, 0);
  const totalFee = PAYMENT_TRANSACTIONS.reduce((sum, t) => sum + t.fee, 0);

  return {
    wechat: {
      ...WECHAT_PAY_CONFIG,
      todayTransactions: todayTransactions.filter(t => t.channel === 'wechat').length,
      todayAmount: todayTransactions.filter(t => t.channel === 'wechat').reduce((s, t) => s + t.amount, 0),
    },
    alipay: {
      ...ALIPAY_CONFIG,
      todayTransactions: todayTransactions.filter(t => t.channel === 'alipay').length,
      todayAmount: todayTransactions.filter(t => t.channel === 'alipay').reduce((s, t) => s + t.amount, 0),
    },
    summary: {
      todayAmount,
      todayFee,
      todayTransactions: todayTransactions.length,
      totalAmount,
      totalFee,
      totalTransactions: PAYMENT_TRANSACTIONS.length,
      activeHotels: HOTEL_PAYMENT_CONFIGS.filter(h => h.status === 'active').length,
      pendingHotels: HOTEL_PAYMENT_CONFIGS.filter(h => h.status === 'pending').length,
    },
  };
}

export function getHotelPaymentStats(hotelId: string) {
  const hotel = HOTEL_PAYMENT_CONFIGS.find(h => h.hotelId === hotelId);
  const transactions = PAYMENT_TRANSACTIONS.filter(t => t.hotelId === hotelId);
  const payments = transactions.filter(t => t.type === 'payment' && t.status === 'success');
  const refunds = transactions.filter(t => t.type === 'refund');
  const settles = transactions.filter(t => t.type === 'settle');

  return {
    config: hotel,
    totalPayments: payments.length,
    totalPaymentAmount: payments.reduce((s, t) => s + t.amount, 0),
    totalRefunds: refunds.length,
    totalRefundAmount: refunds.reduce((s, t) => s + t.amount, 0),
    totalSettles: settles.length,
    totalSettleAmount: settles.reduce((s, t) => s + t.amount, 0),
    totalFee: transactions.reduce((s, t) => s + t.fee, 0),
    wechatAmount: payments.filter(t => t.channel === 'wechat').reduce((s, t) => s + t.amount, 0),
    alipayAmount: payments.filter(t => t.channel === 'alipay').reduce((s, t) => s + t.amount, 0),
    transactions: transactions.slice(0, 10),
  };
}
