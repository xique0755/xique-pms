'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Globe, CheckCircle2, RefreshCw, AlertCircle, Settings,
  ArrowRightLeft, TrendingUp, Clock, Wifi, WifiOff
} from 'lucide-react';

interface OTAChannel {
  id: string;
  name: string;
  logo: string;
  status: 'connected' | 'disconnected' | 'error';
  lastSync: string;
  orders: number;
  revenue: number;
  color: string;
}

const mockChannels: OTAChannel[] = [
  { id: '1', name: '携程', logo: 'C', status: 'connected', lastSync: '2 分钟前', orders: 156, revenue: 89600, color: '#2577E3' },
  { id: '2', name: '飞猪', logo: 'F', status: 'connected', lastSync: '5 分钟前', orders: 89, revenue: 45200, color: '#FF5000' },
  { id: '3', name: '美团', logo: 'M', status: 'connected', lastSync: '1 分钟前', orders: 234, revenue: 67800, color: '#FFD100' },
  { id: '4', name: '途家', logo: 'T', status: 'connected', lastSync: '3 分钟前', orders: 67, revenue: 28900, color: '#FF6633' },
  { id: '5', name: '小猪', logo: 'X', status: 'disconnected', lastSync: '2 小时前', orders: 23, revenue: 8900, color: '#FF8866' },
  { id: '6', name: '木鸟', logo: 'N', status: 'error', lastSync: '连接失败', orders: 12, revenue: 4500, color: '#4CAF50' },
  { id: '7', name: 'Booking', logo: 'B', status: 'connected', lastSync: '10 分钟前', orders: 45, revenue: 156000, color: '#003580' },
  { id: '8', name: 'Agoda', logo: 'A', status: 'disconnected', lastSync: '未连接', orders: 0, revenue: 0, color: '#5C2D91' },
  { id: '9', name: '抖音', logo: 'D', status: 'connected', lastSync: '1 分钟前', orders: 78, revenue: 32400, color: '#000000' },
  { id: '10', name: '小红书', logo: 'R', status: 'connected', lastSync: '2 分钟前', orders: 34, revenue: 15600, color: '#FE2C55' },
];

export default function OTAConnectPage() {
  const [channels, setChannels] = useState<OTAChannel[]>(mockChannels);
  const [syncing, setSyncing] = useState<string | null>(null);

  const handleSync = (channelId: string) => {
    setSyncing(channelId);
    setTimeout(() => {
      setChannels(channels.map(c =>
        c.id === channelId
          ? { ...c, status: 'connected' as const, lastSync: '刚刚' }
          : c
      ));
      setSyncing(null);
    }, 1500);
  };

  const handleToggle = (channelId: string) => {
    setChannels(channels.map(c =>
      c.id === channelId
        ? { ...c, status: c.status === 'connected' ? 'disconnected' as const : 'connected' as const }
        : c
    ));
  };

  const connected = channels.filter(c => c.status === 'connected').length;
  const totalOrders = channels.reduce((sum, c) => sum + c.orders, 0);
  const totalRevenue = channels.reduce((sum, c) => sum + c.revenue, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">OTA 渠道直连</h1>
          <p className="text-sm text-[#6B7280] mt-1">订单自动同步、房态实时推送、价格一键同步</p>
        </div>
        <Button variant="outline">
          <Settings className="w-4 h-4 mr-2" /> 渠道配置
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">已连接渠道</div>
              <div className="text-2xl font-bold text-[#10B981]">{connected}/{channels.length}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">总订单数</div>
              <div className="text-2xl font-bold text-[#1A1F2E]">{totalOrders}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
              <span className="text-[#D4A853] font-bold">¥</span>
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">总营收</div>
              <div className="text-2xl font-bold text-[#D4A853]">¥{totalRevenue.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 渠道列表 */}
      <div className="grid md:grid-cols-2 gap-4">
        {channels.map(channel => (
          <Card key={channel.id} className={`transition-all ${
            channel.status === 'connected' ? 'border-[#10B981]/30' :
            channel.status === 'error' ? 'border-[#EF4444]/30' : 'border-gray-200'
          }`}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: channel.color }}
                >
                  {channel.logo}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A1F2E]">{channel.name}</span>
                    {channel.status === 'connected' && (
                      <Badge className="bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20">
                        <Wifi className="w-3 h-3 mr-1" /> 已连接
                      </Badge>
                    )}
                    {channel.status === 'disconnected' && (
                      <Badge variant="outline" className="text-[#6B7280]">未连接</Badge>
                    )}
                    {channel.status === 'error' && (
                      <Badge className="bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20">
                        <AlertCircle className="w-3 h-3 mr-1" /> 异常
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1 flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    最后同步：{channel.lastSync}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">{channel.orders} 单</div>
                  <div className="text-xs text-[#6B7280]">¥{channel.revenue.toLocaleString()}</div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                  onClick={() => handleSync(channel.id)}
                  disabled={syncing === channel.id}
                >
                  {syncing === channel.id ? (
                    <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3 h-3 mr-1" />
                  )}
                  同步
                </Button>
                <Button
                  size="sm"
                  variant={channel.status === 'connected' ? 'outline' : 'default'}
                  className="flex-1"
                  onClick={() => handleToggle(channel.id)}
                >
                  {channel.status === 'connected' ? '断开' : '连接'}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 同步说明 */}
      <Card className="mt-6 bg-gradient-to-r from-[#3B82F6]/5 to-transparent border-[#3B82F6]/20">
        <CardContent className="pt-4">
          <h3 className="font-bold text-[#1A1F2E] mb-2 flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-[#3B82F6]" />
            直连功能说明
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-[#6B7280]">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span><strong className="text-[#1A1F2E]">订单同步：</strong>OTA 订单自动推送到 PMS，无需手动录入</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span><strong className="text-[#1A1F2E]">房态推送：</strong>房态变更实时同步到 OTA，防止超售</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <span><strong className="text-[#1A1F2E]">价格同步：</strong>一键修改价格，自动同步到所有渠道</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
