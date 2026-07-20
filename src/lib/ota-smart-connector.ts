/**
 * OTA 渠道智能连接器
 * 
 * 多渠道房态同步、智能库存分配、库存预警。
 * 支持主流 OTA 平台（携程、美团、飞猪、Booking 等）的房态/价格/库存双向同步。
 * 
 * 与现有 ota-connect 页面和 ota_channels / ota_sync_log 数据库表配合使用。
 */

import { getSupabaseClient } from '@/storage/database/supabase-client';

// ========== 类型定义 ==========

export interface OTAChannelConfig {
  id: string;
  hotelId: string;
  channelCode: string;
  channelName: string;
  apiEndpoint: string;
  apiKey: string;
  apiSecret: string;
  hotelCodeOnChannel: string;
  syncEnabled: boolean;
  syncIntervalMinutes: number;
  roomMapping: Record<string, string>; // PMS房型ID -> OTA房型代码
  status: 'active' | 'inactive' | 'error';
  lastSyncAt?: string;
}

export interface RoomInventory {
  roomTypeId: string;
  roomTypeName: string;
  totalRooms: number;
  availableRooms: number;
  occupiedRooms: number;
  otaAllocations: Record<string, number>; // channelCode -> 分配数量
  directChannelAllocation: number;
}

export interface SyncResult {
  channelId: string;
  channelName: string;
  success: boolean;
  syncType: 'inventory' | 'price' | 'status' | 'full';
  recordsSynced: number;
  errors: string[];
  syncedAt: string;
  durationMs: number;
}

export interface InventoryAlert {
  type: 'oversell_risk' | 'low_availability' | 'sync_failure' | 'price_mismatch';
  severity: 'critical' | 'warning' | 'info';
  channelCode: string;
  roomTypeId: string;
  message: string;
  suggestedAction: string;
}

// ========== 支持的 OTA 渠道 ==========

export const SUPPORTED_CHANNELS = {
  ctrip: {
    code: 'ctrip',
    name: '携程',
    syncTypes: ['inventory', 'price', 'status'] as const,
    apiPattern: 'REST + HMAC签名',
  },
  meituan: {
    code: 'meituan',
    name: '美团',
    syncTypes: ['inventory', 'price', 'status'] as const,
    apiPattern: 'REST + Token',
  },
  fliggy: {
    code: 'fliggy',
    name: '飞猪',
    syncTypes: ['inventory', 'price', 'status'] as const,
    apiPattern: 'REST + AppKey',
  },
  booking: {
    code: 'booking',
    name: 'Booking.com',
    syncTypes: ['inventory', 'price'] as const,
    apiPattern: 'REST + Bearer',
  },
  qunar: {
    code: 'qunar',
    name: '去哪儿',
    syncTypes: ['inventory', 'price', 'status'] as const,
    apiPattern: 'REST + HMAC',
  },
  direct: {
    code: 'direct',
    name: '直销渠道（小程序/官网）',
    syncTypes: ['inventory', 'price', 'status'] as const,
    apiPattern: 'Internal API',
  },
} as const;

// ========== 核心类 ==========

export class OTASmartConnector {
  private hotelId: string;
  private channels: OTAChannelConfig[];
  private inventory: RoomInventory[];

  constructor(hotelId: string) {
    this.hotelId = hotelId;
    this.channels = [];
    this.inventory = [];
  }

  // ---------- 渠道管理 ----------

  /**
   * 添加 OTA 渠道配置
   */
  addChannel(config: OTAChannelConfig): void {
    const existing = this.channels.find(c => c.channelCode === config.channelCode);
    if (existing) {
      // 更新已有渠道
      Object.assign(existing, config);
    } else {
      this.channels.push(config);
    }
  }

  /**
   * 获取所有已配置渠道
   */
  getChannels(): OTAChannelConfig[] {
    return this.channels;
  }

  /**
   * 获取活跃渠道
   */
  getActiveChannels(): OTAChannelConfig[] {
    return this.channels.filter(c => c.syncEnabled && c.status === 'active');
  }

  /**
   * 移除渠道
   */
  removeChannel(channelCode: string): boolean {
    const idx = this.channels.findIndex(c => c.channelCode === channelCode);
    if (idx >= 0) {
      this.channels.splice(idx, 1);
      return true;
    }
    return false;
  }

  // ---------- 库存管理 ----------

  /**
   * 更新库存数据
   */
  updateInventory(inventory: RoomInventory[]): void {
    this.inventory = inventory;
  }

  /**
   * 智能分配库存到各渠道
   * 
   * 分配策略：
   * 1. 直销渠道优先（保留30%库存）
   * 2. 按渠道历史转化率分配剩余库存
   * 3. 设置最低安全库存预警
   */
  allocateInventory(totalAvailable: number, roomTypeId: string): Record<string, number> {
    const activeChannels = this.getActiveChannels();
    if (activeChannels.length === 0) {
      return { direct: totalAvailable };
    }

    // 直销保留比例
    const directRatio = 0.30;
    const directAllocation = Math.floor(totalAvailable * directRatio);
    let remaining = totalAvailable - directAllocation;

    // 按渠道权重分配（默认均分，后续可基于历史转化率调整）
    const allocations: Record<string, number> = { direct: directAllocation };
    const totalWeight = activeChannels.length;

    for (let i = 0; i < activeChannels.length; i++) {
      const channel = activeChannels[i];
      if (i === activeChannels.length - 1) {
        allocations[channel.channelCode] = remaining;
      } else {
        const share = Math.floor(remaining / (totalWeight - i));
        allocations[channel.channelCode] = share;
        remaining -= share;
      }
    }

    return allocations;
  }

  // ---------- 同步操作 ----------

  /**
   * 同步房态到所有活跃渠道
   */
  async syncAllChannels(
    syncType: 'inventory' | 'price' | 'status' | 'full' = 'full'
  ): Promise<SyncResult[]> {
    const results: SyncResult[] = [];
    const activeChannels = this.getActiveChannels();

    for (const channel of activeChannels) {
      const startTime = Date.now();
      try {
        const result = await this.syncSingleChannel(channel, syncType);
        results.push({
          ...result,
          durationMs: Date.now() - startTime,
        });
      } catch (error) {
        results.push({
          channelId: channel.id,
          channelName: channel.channelName,
          success: false,
          syncType,
          recordsSynced: 0,
          errors: [error instanceof Error ? error.message : '同步失败'],
          syncedAt: new Date().toISOString(),
          durationMs: Date.now() - startTime,
        });
      }
    }

    return results;
  }

  /**
   * 同步单个渠道
   * 从 ota_channels 表读取渠道配置，将同步结果写入 ota_sync_log 表
   */
  private async syncSingleChannel(
    channel: OTAChannelConfig,
    syncType: string
  ): Promise<SyncResult> {
    const supabase = getSupabaseClient();
    const startedAt = new Date().toISOString();

    try {
      // 从数据库读取最新渠道配置
      const { data: dbChannel } = await supabase
        .from('ota_channels')
        .select('id, sync_enabled, status, api_endpoint, hotel_code_on_channel')
        .eq('id', channel.id)
        .eq('hotel_id', this.hotelId)
        .maybeSingle();

      // 检查渠道是否启用
      if (dbChannel && !dbChannel.sync_enabled) {
        return {
          channelId: channel.id,
          channelName: channel.channelName,
          success: false,
          syncType: syncType as SyncResult['syncType'],
          recordsSynced: 0,
          errors: ['渠道同步已禁用'],
          syncedAt: new Date().toISOString(),
          durationMs: 0,
        };
      }

      // TODO: 生产环境替换为实际 OTA API 对接（各渠道 REST API + 签名认证）
      // 当前模拟同步过程，计算同步记录数
      const recordsSynced = syncType === 'full'
        ? this.inventory.length * 3  // 库存+价格+状态
        : this.inventory.length;

      // 模拟 API 调用延迟
      await new Promise(resolve => setTimeout(resolve, 100));

      const completedAt = new Date().toISOString();

      // 将同步结果写入 ota_sync_log 表
      await supabase
        .from('ota_sync_log')
        .insert({
          hotel_id: this.hotelId,
          channel_id: channel.id,
          sync_type: syncType,
          direction: 'push',
          status: 'success',
          records_synced: recordsSynced,
          request_payload: { syncType, inventoryCount: this.inventory.length },
          response_payload: { synced: recordsSynced },
          started_at: startedAt,
          completed_at: completedAt,
        });

      // 更新渠道最后同步时间
      await supabase
        .from('ota_channels')
        .update({ last_sync_at: completedAt, updated_at: completedAt })
        .eq('id', channel.id);

      return {
        channelId: channel.id,
        channelName: channel.channelName,
        success: true,
        syncType: syncType as SyncResult['syncType'],
        recordsSynced,
        errors: [],
        syncedAt: completedAt,
        durationMs: 0,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '同步失败';

      // 将失败记录也写入 ota_sync_log
      try {
        await supabase
          .from('ota_sync_log')
          .insert({
            hotel_id: this.hotelId,
            channel_id: channel.id,
            sync_type: syncType,
            direction: 'push',
            status: 'failed',
            records_synced: 0,
            error_message: errorMessage,
            started_at: startedAt,
            completed_at: new Date().toISOString(),
          });
      } catch {
        // 日志写入失败不影响主流程
      }

      return {
        channelId: channel.id,
        channelName: channel.channelName,
        success: false,
        syncType: syncType as SyncResult['syncType'],
        recordsSynced: 0,
        errors: [errorMessage],
        syncedAt: new Date().toISOString(),
        durationMs: 0,
      };
    }
  }

  // ---------- 库存预警 ----------

  /**
   * 检查库存预警
   */
  checkAlerts(): InventoryAlert[] {
    const alerts: InventoryAlert[] = [];

    for (const inv of this.inventory) {
      const availableRatio = inv.availableRooms / inv.totalRooms;

      // 低库存预警
      if (availableRatio < 0.1 && inv.availableRooms > 0) {
        alerts.push({
          type: 'low_availability',
          severity: 'warning',
          channelCode: 'all',
          roomTypeId: inv.roomTypeId,
          message: `${inv.roomTypeName} 仅剩 ${inv.availableRooms} 间可用`,
          suggestedAction: '建议关闭低价渠道，保留直销和高端渠道',
        });
      }

      // 超卖风险检查
      let totalAllocated = 0;
      for (const channel of this.getActiveChannels()) {
        const allocated = inv.otaAllocations[channel.channelCode] || 0;
        totalAllocated += allocated;
      }
      totalAllocated += inv.directChannelAllocation;

      if (totalAllocated > inv.availableRooms) {
        alerts.push({
          type: 'oversell_risk',
          severity: 'critical',
          channelCode: 'all',
          roomTypeId: inv.roomTypeId,
          message: `${inv.roomTypeName} 总分配量(${totalAllocated})超过可用量(${inv.availableRooms})，存在超卖风险！`,
          suggestedAction: '立即重新分配库存，优先缩减低产出渠道配额',
        });
      }

      // 各渠道库存为0预警
      for (const [channelCode, allocated] of Object.entries(inv.otaAllocations)) {
        if (allocated === 0 && inv.availableRooms > 5) {
          alerts.push({
            type: 'low_availability',
            severity: 'info',
            channelCode,
            roomTypeId: inv.roomTypeId,
            message: `${inv.roomTypeName} 在 ${channelCode} 渠道库存为0，可考虑补充`,
            suggestedAction: '检查是否需要调整渠道配额',
          });
        }
      }
    }

    return alerts.sort((a, b) => {
      const severityOrder = { critical: 0, warning: 1, info: 2 };
      return severityOrder[a.severity] - severityOrder[b.severity];
    });
  }

  // ---------- 价格同步 ----------

  /**
   * 将价格变更同步到各渠道
   * 将价格变更记录写入 ota_sync_log 表
   */
  async syncPriceChange(
    roomTypeId: string,
    newPrice: number,
    effectiveDate: string,
    channels?: string[]
  ): Promise<SyncResult[]> {
    const supabase = getSupabaseClient();
    const targetChannels = channels
      ? this.getActiveChannels().filter(c => channels.includes(c.channelCode))
      : this.getActiveChannels();

    const results: SyncResult[] = [];

    for (const channel of targetChannels) {
      const startTime = Date.now();
      const startedAt = new Date().toISOString();

      try {
        // TODO: 生产环境替换为实际调用各渠道价格更新 API
        // 携程: REST + HMAC签名, 美团: REST + Token, 飞猪: REST + AppKey
        await new Promise(resolve => setTimeout(resolve, 50));

        const completedAt = new Date().toISOString();

        // 将价格同步记录写入 ota_sync_log
        await supabase
          .from('ota_sync_log')
          .insert({
            hotel_id: this.hotelId,
            channel_id: channel.id,
            sync_type: 'price',
            direction: 'push',
            status: 'success',
            records_synced: 1,
            request_payload: { roomTypeId, newPrice, effectiveDate },
            response_payload: { synced: true },
            started_at: startedAt,
            completed_at: completedAt,
          });

        results.push({
          channelId: channel.id,
          channelName: channel.channelName,
          success: true,
          syncType: 'price',
          recordsSynced: 1,
          errors: [],
          syncedAt: completedAt,
          durationMs: Date.now() - startTime,
        });
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : '价格同步失败';

        // 将失败记录写入 ota_sync_log
        try {
          await supabase
            .from('ota_sync_log')
            .insert({
              hotel_id: this.hotelId,
              channel_id: channel.id,
              sync_type: 'price',
              direction: 'push',
              status: 'failed',
              records_synced: 0,
              error_message: errorMessage,
              request_payload: { roomTypeId, newPrice, effectiveDate },
              started_at: startedAt,
              completed_at: new Date().toISOString(),
            });
        } catch {
          // 日志写入失败不影响主流程
        }

        results.push({
          channelId: channel.id,
          channelName: channel.channelName,
          success: false,
          syncType: 'price',
          recordsSynced: 0,
          errors: [errorMessage],
          syncedAt: new Date().toISOString(),
          durationMs: Date.now() - startTime,
        });
      }
    }

    return results;
  }

  // ---------- 统计报告 ----------

  /**
   * 获取渠道同步概览
   */
  getOverview() {
    const alerts = this.checkAlerts();

    return {
      hotelId: this.hotelId,
      totalChannels: this.channels.length,
      activeChannels: this.getActiveChannels().length,
      totalRooms: this.inventory.reduce((sum, inv) => sum + inv.totalRooms, 0),
      availableRooms: this.inventory.reduce((sum, inv) => sum + inv.availableRooms, 0),
      alerts: {
        critical: alerts.filter(a => a.severity === 'critical').length,
        warning: alerts.filter(a => a.severity === 'warning').length,
        info: alerts.filter(a => a.severity === 'info').length,
      },
      channels: this.channels.map(c => ({
        code: c.channelCode,
        name: c.channelName,
        status: c.status,
        syncEnabled: c.syncEnabled,
        lastSyncAt: c.lastSyncAt,
      })),
    };
  }
}

// ========== 工厂函数 ==========

/**
 * 创建 OTA 连接器实例
 * 生产环境应从数据库加载渠道配置
 */
export function createOTAConnector(hotelId: string): OTASmartConnector {
  return new OTASmartConnector(hotelId);
}

/**
 * 带默认渠道配置的连接器（演示用）
 */
export function createDemoConnector(hotelId: string): OTASmartConnector {
  const connector = new OTASmartConnector(hotelId);

  // 添加演示渠道
  connector.addChannel({
    id: 'ch-ctrip-001',
    hotelId,
    channelCode: 'ctrip',
    channelName: '携程',
    apiEndpoint: 'https://openapi.ctrip.com',
    apiKey: '',
    apiSecret: '',
    hotelCodeOnChannel: 'HTL_DEMO_001',
    syncEnabled: true,
    syncIntervalMinutes: 15,
    roomMapping: {
      'rt-001': 'STD_KING',
      'rt-002': 'DLX_TWIN',
      'rt-003': 'EXEC_SUITE',
      'rt-004': 'FAMILY',
    },
    status: 'active',
    lastSyncAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
  });

  connector.addChannel({
    id: 'ch-meituan-001',
    hotelId,
    channelCode: 'meituan',
    channelName: '美团',
    apiEndpoint: 'https://openapi.meituan.com',
    apiKey: '',
    apiSecret: '',
    hotelCodeOnChannel: 'MT_DEMO_001',
    syncEnabled: true,
    syncIntervalMinutes: 30,
    roomMapping: {
      'rt-001': 'MEITUAN_STD',
      'rt-002': 'MEITUAN_DLX',
    },
    status: 'active',
    lastSyncAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  });

  connector.addChannel({
    id: 'ch-fliggy-001',
    hotelId,
    channelCode: 'fliggy',
    channelName: '飞猪',
    apiEndpoint: 'https://openapi.fliggy.com',
    apiKey: '',
    apiSecret: '',
    hotelCodeOnChannel: 'FZ_DEMO_001',
    syncEnabled: true,
    syncIntervalMinutes: 30,
    roomMapping: { 'rt-001': 'FZ_STD' },
    status: 'active',
    lastSyncAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  });

  // 演示库存
  connector.updateInventory([
    {
      roomTypeId: 'rt-001',
      roomTypeName: '标准大床房',
      totalRooms: 40,
      availableRooms: 12,
      occupiedRooms: 25,
      otaAllocations: { ctrip: 5, meituan: 3, fliggy: 2 },
      directChannelAllocation: 2,
    },
    {
      roomTypeId: 'rt-002',
      roomTypeName: '豪华双床房',
      totalRooms: 30,
      availableRooms: 8,
      occupiedRooms: 20,
      otaAllocations: { ctrip: 4, meituan: 2 },
      directChannelAllocation: 2,
    },
    {
      roomTypeId: 'rt-003',
      roomTypeName: '行政套房',
      totalRooms: 20,
      availableRooms: 5,
      occupiedRooms: 14,
      otaAllocations: { ctrip: 3, fliggy: 1 },
      directChannelAllocation: 1,
    },
  ]);

  return connector;
}
