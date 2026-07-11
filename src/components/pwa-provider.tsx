'use client';

import { useEffect, useState, useCallback } from 'react';
import { Wifi, WifiOff, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  initSync,
  subscribeSyncState,
  syncNow,
  syncServerDataToLocal,
  formatSyncStatus,
  type SyncState,
} from '@/lib/offline-sync';

export function PWAProvider() {
  const [syncState, setSyncState] = useState<SyncState>({
    status: 'online',
    lastSyncTime: null,
    pendingCount: 0,
    error: null,
  });
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    initSync();
    // 联网时缓存数据到本地
    syncServerDataToLocal();
    // 定期同步
    const interval = setInterval(() => {
      if (navigator.onLine) {
        syncServerDataToLocal();
      }
    }, 5 * 60 * 1000); // 每5分钟

    const unsubscribe = subscribeSyncState(setSyncState);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);

  // 显示离线/同步提示
  useEffect(() => {
    if (syncState.status === 'offline' && !dismissed) {
      setShowBanner(true);
    } else if (syncState.status === 'online' && syncState.pendingCount > 0 && !dismissed) {
      setShowBanner(true);
    } else if (syncState.status === 'online' && syncState.pendingCount === 0) {
      // 同步完成后延迟隐藏
      const timer = setTimeout(() => setShowBanner(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [syncState, dismissed]);

  const handleSync = useCallback(async () => {
    await syncNow();
  }, []);

  const handleDismiss = useCallback(() => {
    setShowBanner(false);
    setDismissed(true);
  }, []);

  // 不渲染 UI，只提供状态指示器
  return (
    <>
      {/* 网络状态指示器 - 固定在右上角 */}
      <div className="fixed top-3 right-3 z-[9999] flex items-center gap-2">
        {/* 同步状态小圆点 */}
        <div
          className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
            syncState.status === 'online'
              ? syncState.pendingCount > 0
                ? 'bg-amber-400 animate-pulse'
                : 'bg-emerald-400'
              : syncState.status === 'syncing'
              ? 'bg-blue-400 animate-pulse'
              : 'bg-red-400'
          }`}
          title={formatSyncStatus(syncState)}
        />

        {/* 离线提示条 */}
        {showBanner && !dismissed && (
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur-xl border transition-all duration-300 ${
              syncState.status === 'offline'
                ? 'bg-red-500/20 border-red-500/30 text-red-300'
                : syncState.status === 'syncing'
                ? 'bg-blue-500/20 border-blue-500/30 text-blue-300'
                : syncState.pendingCount > 0
                ? 'bg-amber-500/20 border-amber-500/30 text-amber-300'
                : 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300'
            }`}
          >
            {syncState.status === 'offline' ? (
              <>
                <WifiOff size={14} />
                <span>离线模式 · 数据将在联网后同步</span>
                <button
                  onClick={handleDismiss}
                  className="ml-1 opacity-60 hover:opacity-100"
                >
                  ×
                </button>
              </>
            ) : syncState.status === 'syncing' ? (
              <>
                <RefreshCw size={14} className="animate-spin" />
                <span>同步中...</span>
              </>
            ) : syncState.pendingCount > 0 ? (
              <>
                <Wifi size={14} />
                <span>{syncState.pendingCount} 条待同步</span>
                <button
                  onClick={handleSync}
                  className="ml-1 px-1.5 py-0.5 rounded bg-amber-500/30 hover:bg-amber-500/50 text-amber-200"
                >
                  立即同步
                </button>
              </>
            ) : (
              <>
                <CheckCircle2 size={14} />
                <span>已同步</span>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
