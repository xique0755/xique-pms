// 离线数据同步机制
// 联网后自动将离线操作同步到服务器

import {
  getPendingOperations,
  markOperationSynced,
  getPendingCount,
  cacheDataFromServer,
  type OfflineOperation,
} from './offline-db';

export type SyncStatus = 'online' | 'offline' | 'syncing' | 'error';

export interface SyncState {
  status: SyncStatus;
  lastSyncTime: number | null;
  pendingCount: number;
  error: string | null;
}

type SyncListener = (state: SyncState) => void;

let syncState: SyncState = {
  status: typeof navigator !== 'undefined' && navigator.onLine ? 'online' : 'offline',
  lastSyncTime: null,
  pendingCount: 0,
  error: null,
};

const listeners: Set<SyncListener> = new Set();

export function subscribeSyncState(listener: SyncListener): () => void {
  listeners.add(listener);
  listener(syncState);
  return () => listeners.delete(listener);
}

function notifyListeners() {
  listeners.forEach((listener) => listener({ ...syncState }));
}

function updateSyncState(partial: Partial<SyncState>) {
  syncState = { ...syncState, ...partial };
  notifyListeners();
}

// 初始化同步监听
export function initSync() {
  if (typeof window === 'undefined') return;

  // 监听网络状态
  window.addEventListener('online', () => {
    updateSyncState({ status: 'online', error: null });
    syncNow();
  });

  window.addEventListener('offline', () => {
    updateSyncState({ status: 'offline' });
  });

  // 初始化 pending count
  getPendingCount().then((count) => {
    updateSyncState({ pendingCount: count });
  });

  // 注册 Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(
      (registration) => {
        console.log('[PWA] Service Worker registered, scope:', registration.scope);
      },
      (error) => {
        console.log('[PWA] Service Worker registration failed:', error);
      }
    );

    // 监听 SW 消息
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data?.type === 'SYNC_COMPLETE') {
        updateSyncState({ lastSyncTime: Date.now() });
      }
    });
  }
}

// 执行同步
export async function syncNow(): Promise<boolean> {
  if (!navigator.onLine) {
    updateSyncState({ status: 'offline' });
    return false;
  }

  const pending = await getPendingOperations();
  if (pending.length === 0) {
    updateSyncState({ pendingCount: 0 });
    return true;
  }

  updateSyncState({ status: 'syncing' });

  try {
    // 逐个同步离线操作
    for (const op of pending) {
      const success = await syncOperation(op);
      if (success) {
        await markOperationSynced(op.id);
      }
    }

    const remaining = await getPendingCount();
    updateSyncState({
      status: 'online',
      pendingCount: remaining,
      lastSyncTime: Date.now(),
      error: null,
    });

    return true;
  } catch (error) {
    updateSyncState({
      status: 'error',
      error: error instanceof Error ? error.message : '同步失败',
    });
    return false;
  }
}

// 同步单个操作
async function syncOperation(op: OfflineOperation): Promise<boolean> {
  try {
    let url = '';
    let method = 'POST';

    switch (op.store) {
      case 'rooms':
        url = '/api/rooms/sync';
        break;
      case 'reservations':
        url = '/api/reservations/sync';
        break;
      case 'guests':
        url = '/api/guests/sync';
        break;
      default:
        return false;
    }

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: op.type,
        data: op.data,
        timestamp: op.timestamp,
      }),
    });

    return response.ok;
  } catch {
    return false;
  }
}

// 缓存服务器数据到本地（用于离线使用）
export async function syncServerDataToLocal(): Promise<void> {
  if (!navigator.onLine) return;

  try {
    // 获取最新数据
    const [roomsRes, reservationsRes] = await Promise.all([
      fetch('/api/rooms').catch(() => null),
      fetch('/api/reservations').catch(() => null),
    ]);

    const data: Record<string, Array<Record<string, unknown>>> = {};

    if (roomsRes?.ok) {
      const roomsData = await roomsRes.json();
      if (roomsData.success && Array.isArray(roomsData.data)) {
        data.rooms = roomsData.data;
      }
    }

    if (reservationsRes?.ok) {
      const resData = await reservationsRes.json();
      if (resData.success && Array.isArray(resData.data)) {
        data.reservations = resData.data;
      }
    }

    if (Object.keys(data).length > 0) {
      await cacheDataFromServer(data);
    }
  } catch {
    // 静默失败，不影响正常使用
  }
}

// 格式化同步状态文本
export function formatSyncStatus(state: SyncState): string {
  switch (state.status) {
    case 'online':
      if (state.pendingCount > 0) {
        return `${state.pendingCount} 条待同步`;
      }
      return state.lastSyncTime
        ? `已同步 ${formatTime(state.lastSyncTime)}`
        : '已连接';
    case 'offline':
      return '离线模式';
    case 'syncing':
      return '同步中...';
    case 'error':
      return state.error || '同步失败';
    default:
      return '';
  }
}

function formatTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
  return new Date(timestamp).toLocaleDateString('zh-CN');
}
