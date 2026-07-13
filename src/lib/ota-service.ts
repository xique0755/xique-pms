// OTA 渠道直连服务 - 携程/美团/飞猪/抖音/小红书
// 生产环境需要申请各平台的商家API权限

// ========== 渠道配置 ==========
export const OTA_CONFIG = {
  ctrip: {
    name: '携程',
    apiBase: 'https://openapi.ctrip.com',
    appKey: process.env.CTRIP_APP_KEY || '',
    appSecret: process.env.CTRIP_APP_SECRET || '',
    commissionRate: 0.15, // 佣金率 15%
  },
  meituan: {
    name: '美团',
    apiBase: 'https://openapi.meituan.com',
    appKey: process.env.MEITUAN_APP_KEY || '',
    appSecret: process.env.MEITUAN_APP_SECRET || '',
    commissionRate: 0.12,
  },
  fliggy: {
    name: '飞猪',
    apiBase: 'https://openapi.fliggy.com',
    appKey: process.env.FLIGGY_APP_KEY || '',
    appSecret: process.env.FLIGGY_APP_SECRET || '',
    commissionRate: 0.10,
  },
  douyin: {
    name: '抖音',
    apiBase: 'https://open.douyin.com',
    appKey: process.env.DOUYIN_APP_KEY || '',
    appSecret: process.env.DOUYIN_APP_SECRET || '',
    commissionRate: 0.08,
  },
  xiaohongshu: {
    name: '小红书',
    apiBase: 'https://open.xiaohongshu.com',
    appKey: process.env.XHS_APP_KEY || '',
    appSecret: process.env.XHS_APP_SECRET || '',
    commissionRate: 0.05,
  },
};

// ========== 类型定义 ==========
export type OTAChannel = keyof typeof OTA_CONFIG;

export interface OTAOrder {
  otaOrderId: string;
  channel: OTAChannel;
  hotelId: string;
  roomTypeId: string;
  checkIn: string;
  checkOut: string;
  guestName: string;
  guestPhone: string;
  roomCount: number;
  totalAmount: number;
  commissionAmount: number;
  status: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';
}

export interface OTARoomStatus {
  roomTypeId: string;
  channel: OTAChannel;
  available: number;
  sold: number;
  price: number;
  lastUpdated: string;
}

// ========== 订单同步 ==========

// 拉取 OTA 订单
export async function fetchOTAOrders(channel: OTAChannel, hotelId: string, dateRange: { start: string; end: string }): Promise<OTAOrder[]> {
  const config = OTA_CONFIG[channel];
  
  try {
    // 生产环境：调用各平台 API 拉取订单
    // const response = await fetch(`${config.apiBase}/orders?hotel_id=${hotelId}&start=${dateRange.start}&end=${dateRange.end}`, {
    //   headers: { 'Authorization': `Bearer ${getAccessToken(channel)}` }
    // });
    
    console.log(`[OTA] Fetching orders from ${config.name}:`, { hotelId, dateRange });
    
    // 返回模拟数据（生产环境替换为真实API响应）
    return [];
  } catch (error) {
    console.error(`[OTA] Failed to fetch orders from ${config.name}:`, error);
    return [];
  }
}

// 推送房态到 OTA
export async function pushRoomStatus(channel: OTAChannel, hotelId: string, rooms: OTARoomStatus[]): Promise<boolean> {
  const config = OTA_CONFIG[channel];
  
  try {
    // 生产环境：调用各平台 API 推送房态
    console.log(`[OTA] Pushing room status to ${config.name}:`, { hotelId, roomCount: rooms.length });
    return true;
  } catch (error) {
    console.error(`[OTA] Failed to push room status to ${config.name}:`, error);
    return false;
  }
}

// 推送价格到 OTA
export async function pushPricing(channel: OTAChannel, hotelId: string, pricing: {
  roomTypeId: string;
  date: string;
  price: number;
  breakfast: number;
}[]): Promise<boolean> {
  const config = OTA_CONFIG[channel];
  
  try {
    console.log(`[OTA] Pushing pricing to ${config.name}:`, { hotelId, pricingCount: pricing.length });
    return true;
  } catch (error) {
    console.error(`[OTA] Failed to push pricing to ${config.name}:`, error);
    return false;
  }
}

// ========== 订单处理 ==========

// 确认订单
export async function confirmOrder(channel: OTAChannel, otaOrderId: string): Promise<boolean> {
  const config = OTA_CONFIG[channel];
  console.log(`[OTA] Confirming order on ${config.name}:`, { otaOrderId });
  return true;
}

// 取消订单
export async function cancelOrder(channel: OTAChannel, otaOrderId: string, reason: string): Promise<boolean> {
  const config = OTA_CONFIG[channel];
  console.log(`[OTA] Cancelling order on ${config.name}:`, { otaOrderId, reason });
  return true;
}

// ========== 渠道授权 ==========

// 获取 OAuth 授权链接
export function getAuthUrl(channel: OTAChannel, redirectUri: string): string {
  const config = OTA_CONFIG[channel];
  // 生产环境：构造各平台 OAuth 授权链接
  return `${config.apiBase}/oauth/authorize?app_key=${config.appKey}&redirect_uri=${encodeURIComponent(redirectUri)}`;
}

// 获取渠道连接状态
export function getChannelStatus(): Record<OTAChannel, { connected: boolean; lastSync: string | null; orderCount: number }> {
  return {
    ctrip: { connected: false, lastSync: null, orderCount: 0 },
    meituan: { connected: false, lastSync: null, orderCount: 0 },
    fliggy: { connected: false, lastSync: null, orderCount: 0 },
    douyin: { connected: false, lastSync: null, orderCount: 0 },
    xiaohongshu: { connected: false, lastSync: null, orderCount: 0 },
  };
}
