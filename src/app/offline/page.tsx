'use client';

import { WifiOff, RefreshCw, Home, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function OfflinePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0A0E1A] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* 离线图标 */}
        <div className="relative mx-auto w-24 h-24 mb-8">
          <div className="absolute inset-0 bg-red-500/20 rounded-full animate-pulse" />
          <div className="absolute inset-2 bg-[#111827] rounded-full flex items-center justify-center">
            <WifiOff size={40} className="text-red-400" />
          </div>
        </div>

        {/* 标题 */}
        <h1 className="text-2xl font-bold text-white mb-3">
          当前处于离线状态
        </h1>
        <p className="text-[#94A3B8] text-sm mb-8 leading-relaxed">
          网络连接已断开，部分功能可离线使用。
          <br />
          房态查看、入住登记等操作已缓存到本地，
          <br />
          联网后将自动同步数据。
        </p>

        {/* 可用功能提示 */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-8 text-left">
          <h3 className="text-sm font-medium text-white mb-3">离线可用功能</h3>
          <div className="space-y-2">
            {[
              { name: '房态查看', available: true, note: '查看本地缓存的房态数据' },
              { name: '入住/退房', available: true, note: '离线操作，联网后同步' },
              { name: '宾客查询', available: true, note: '查看已缓存的宾客信息' },
              { name: '收银记账', available: true, note: '离线记账，联网后同步' },
              { name: 'AI 助手', available: false, note: '需要联网调用 AI 模型' },
              { name: 'OTA 同步', available: false, note: '需要联网同步订单' },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    item.available ? 'bg-emerald-400' : 'bg-gray-500'
                  }`}
                />
                <span className={`text-xs ${item.available ? 'text-white' : 'text-gray-500'}`}>
                  {item.name}
                </span>
                <span className="text-xs text-gray-600 ml-auto">{item.note}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-3">
          <button
            onClick={() => router.back()}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={16} />
            返回
          </button>
          <button
            onClick={() => {
              if (navigator.onLine) {
                router.push('/');
              } else {
                window.location.reload();
              }
            }}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-amber-600 text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <RefreshCw size={16} />
            重新连接
          </button>
        </div>

        {/* 底部提示 */}
        <p className="mt-8 text-xs text-gray-600">
          喜雀 AIPMS · 离线模式
        </p>
      </div>
    </div>
  );
}
