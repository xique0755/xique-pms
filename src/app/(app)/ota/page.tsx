'use client';

import { useEffect, useState } from 'react';
import { Globe, RefreshCw, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Channel {
  id: string;
  name: string;
  type: string;
  status: 'connected' | 'disconnected' | 'error';
  rooms: number;
  todayOrders: number;
  todayRevenue: number;
  occupancy: number;
  lastSync: string;
  color: string;
}

const channels: Channel[] = [
  { id: 'c1', name: '携程', type: 'OTA', status: 'connected', rooms: 25, todayOrders: 18, todayRevenue: 28600, occupancy: 82, lastSync: '2分钟前', color: '#3B82F6' },
  { id: 'c2', name: '美团', type: 'OTA', status: 'connected', rooms: 15, todayOrders: 12, todayRevenue: 15200, occupancy: 75, lastSync: '5分钟前', color: '#F59E0B' },
  { id: 'c3', name: 'Booking', type: 'OTA', status: 'connected', rooms: 10, todayOrders: 6, todayRevenue: 12400, occupancy: 68, lastSync: '10分钟前', color: '#003580' },
  { id: 'c4', name: '飞猪', type: 'OTA', status: 'error', rooms: 12, todayOrders: 0, todayRevenue: 0, occupancy: 0, lastSync: '2小时前', color: '#FF5722' },
  { id: 'c5', name: '去哪儿', type: 'OTA', status: 'disconnected', rooms: 0, todayOrders: 0, todayRevenue: 0, occupancy: 0, lastSync: '-', color: '#4CAF50' },
  { id: 'c6', name: '酒店官网', type: '直销', status: 'connected', rooms: 20, todayOrders: 8, todayRevenue: 14800, occupancy: 60, lastSync: '实时', color: '#D4A853' },
  { id: 'c7', name: '微信小程序', type: '直销', status: 'connected', rooms: 18, todayOrders: 5, todayRevenue: 8600, occupancy: 45, lastSync: '实时', color: '#07C160' },
];

const priceData = [
  { roomType: '豪华大床房', channel: '携程', price: 888, cost: 133, net: 755 },
  { roomType: '豪华大床房', channel: '美团', price: 858, cost: 129, net: 729 },
  { roomType: '豪华大床房', channel: '直销', price: 988, cost: 0, net: 988 },
  { roomType: '行政套房', channel: '携程', price: 1688, cost: 253, net: 1435 },
  { roomType: '行政套房', channel: 'Booking', price: 1888, cost: 283, net: 1605 },
  { roomType: '行政套房', channel: '直销', price: 1988, cost: 0, net: 1988 },
];

export default function OTAChannelPage() {
  const [mounted, setMounted] = useState(false);
  const [channelList, setChannelList] = useState<Channel[]>(channels);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const totalOrders = channelList.reduce((s, c) => s + c.todayOrders, 0);
  const totalRevenue = channelList.reduce((s, c) => s + c.todayRevenue, 0);
  const connectedCount = channelList.filter((c) => c.status === 'connected').length;
  const errorCount = channelList.filter((c) => c.status === 'error').length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">OTA渠道管理</h1>
          <p className="text-sm text-muted-foreground mt-1">管理各渠道连接状态、房量分配与价格策略</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm">
          <RefreshCw className="w-4 h-4" />
          全量同步
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">已连接渠道</div>
          <div className="text-2xl font-bold text-foreground mt-1 tabular-nums">{connectedCount}/{channelList.length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">今日订单</div>
          <div className="text-2xl font-bold text-foreground mt-1 tabular-nums">{totalOrders}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">今日渠道营收</div>
          <div className="text-2xl font-bold text-[#D4A853] mt-1 tabular-nums">¥{totalRevenue.toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">异常渠道</div>
          <div className={cn('text-2xl font-bold mt-1 tabular-nums', errorCount > 0 ? 'text-red-500' : 'text-emerald-500')}>{errorCount}</div>
        </div>
      </div>

      {/* Channel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {channelList.map((ch) => (
          <div key={ch.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: ch.color }}>
                  {ch.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{ch.name}</div>
                  <div className="text-xs text-muted-foreground">{ch.type}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={cn('w-2 h-2 rounded-full',
                  ch.status === 'connected' ? 'bg-emerald-400' : ch.status === 'error' ? 'bg-red-400' : 'bg-gray-300'
                )} />
                <span className={cn('text-xs',
                  ch.status === 'connected' ? 'text-emerald-600' : ch.status === 'error' ? 'text-red-600' : 'text-muted-foreground'
                )}>
                  {ch.status === 'connected' ? '已连接' : ch.status === 'error' ? '异常' : '未连接'}
                </span>
              </div>
            </div>

            {ch.status === 'connected' ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-secondary/50 rounded-lg p-2.5">
                    <div className="text-[10px] text-muted-foreground">今日订单</div>
                    <div className="text-lg font-bold text-foreground tabular-nums">{ch.todayOrders}</div>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-2.5">
                    <div className="text-[10px] text-muted-foreground">今日营收</div>
                    <div className="text-lg font-bold text-[#D4A853] tabular-nums">¥{(ch.todayRevenue / 1000).toFixed(1)}k</div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-muted-foreground">分配房量</span>
                    <span className="text-foreground font-medium">{ch.rooms} 间</span>
                  </div>
                  <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${ch.occupancy}%`, backgroundColor: ch.color }} />
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">出租率 {ch.occupancy}%</div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
                  <span>最后同步：{ch.lastSync}</span>
                  <button className="flex items-center gap-1 text-[#D4A853] hover:underline">
                    <Settings className="w-3 h-3" />
                    管理
                  </button>
                </div>
              </div>
            ) : ch.status === 'error' ? (
              <div className="flex flex-col items-center py-4 text-center">
                <AlertTriangle className="w-8 h-8 text-red-400 mb-2" />
                <p className="text-xs text-red-600 font-medium">连接异常</p>
                <p className="text-[10px] text-muted-foreground mt-1">最后同步：{ch.lastSync}</p>
                <button className="mt-3 px-4 py-1.5 rounded-lg text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 transition-colors">
                  重新连接
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center py-4 text-center">
                <Globe className="w-8 h-8 text-gray-300 mb-2" />
                <p className="text-xs text-muted-foreground">未连接</p>
                <button className="mt-3 px-4 py-1.5 rounded-lg text-xs font-medium bg-[#D4A853]/10 text-[#D4A853] hover:bg-[#D4A853]/20 transition-colors">
                  立即连接
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Price Comparison */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">渠道价格对比</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/30 border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">房型</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">渠道</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">售价</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">佣金</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">净收入</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">收益对比</th>
            </tr>
          </thead>
          <tbody>
            {priceData.map((p, i) => (
              <tr key={i} className="border-b border-border/50 hover:bg-muted/20">
                <td className="py-3 px-4 text-foreground">{p.roomType}</td>
                <td className="py-3 px-4 text-muted-foreground">{p.channel}</td>
                <td className="py-3 px-4 font-medium text-foreground tabular-nums">¥{p.price}</td>
                <td className="py-3 px-4 text-muted-foreground tabular-nums">{p.cost > 0 ? `¥${p.cost} (${Math.round(p.cost / p.price * 100)}%)` : '无佣金'}</td>
                <td className="py-3 px-4 font-medium text-[#D4A853] tabular-nums">¥{p.net}</td>
                <td className="py-3 px-4">
                  {p.cost === 0 ? (
                    <span className="flex items-center gap-1 text-emerald-500 text-xs"><TrendingUp className="w-3 h-3" /> 最优</span>
                  ) : (
                    <span className="flex items-center gap-1 text-muted-foreground text-xs"><TrendingDown className="w-3 h-3" /> -{Math.round(p.cost / p.price * 100)}%</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
