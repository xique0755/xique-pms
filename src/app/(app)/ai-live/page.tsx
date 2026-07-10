'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Radio, Play, Users, Eye, DollarSign, Calendar,
  TrendingUp, Video, Mic, Camera, Sparkles, Clock
} from 'lucide-react';

export default function AILivePage() {
  const stats = {
    totalLive: 23,
    totalViews: 15680,
    totalBookings: 89,
    totalRevenue: 45600,
  };

  const liveHistory = [
    { id: '1', title: '暑期特惠·豪华海景房直播', date: '2025-07-08', duration: '2小时15分', views: 3456, bookings: 23, revenue: 12800, status: 'ended' },
    { id: '2', title: '亲子度假套餐专场', date: '2025-07-05', duration: '1小时48分', views: 2134, bookings: 15, revenue: 8900, status: 'ended' },
    { id: '3', title: '周末美食探店直播', date: '2025-07-01', duration: '1小时30分', views: 1890, bookings: 12, revenue: 5600, status: 'ended' },
    { id: '4', title: '酒店设施巡礼·VR体验', date: '2025-06-28', duration: '2小时', views: 4200, bookings: 39, revenue: 18300, status: 'ended' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">AI 直播 / 数字人</h1>
          <p className="text-sm text-[#6B7280] mt-1">AI 数字人 7x24 小时直播带房，自动讲解酒店设施与房型</p>
        </div>
        <Button className="bg-gradient-to-r from-[#EF4444] to-[#F97316] text-white">
          <Radio className="w-4 h-4 mr-2" /> 开始直播
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#EF4444]/10 flex items-center justify-center">
              <Video className="w-5 h-5 text-[#EF4444]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">直播场次</div>
              <div className="text-2xl font-bold">{stats.totalLive}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 flex items-center justify-center">
              <Eye className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">总观看</div>
              <div className="text-2xl font-bold text-[#3B82F6]">{stats.totalViews.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">直播预订</div>
              <div className="text-2xl font-bold text-[#10B981]">{stats.totalBookings}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">直播收入</div>
              <div className="text-2xl font-bold text-[#D4A853]">¥{stats.totalRevenue.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI 数字人配置 */}
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#8B5CF6]" />
            AI 数字人配置
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Camera className="w-4 h-4 text-[#3B82F6]" />
                <span className="font-medium">数字人形象</span>
              </div>
              <p className="text-sm text-[#6B7280] mb-3">选择或定制 AI 数字人主播形象</p>
              <Button size="sm" variant="outline" className="w-full">选择形象</Button>
            </div>
            <div className="p-4 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Mic className="w-4 h-4 text-[#10B981]" />
                <span className="font-medium">语音配置</span>
              </div>
              <p className="text-sm text-[#6B7280] mb-3">选择语音风格、语速、音色</p>
              <Button size="sm" variant="outline" className="w-full">配置语音</Button>
            </div>
            <div className="p-4 rounded-xl border border-gray-100">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                <span className="font-medium">话术脚本</span>
              </div>
              <p className="text-sm text-[#6B7280] mb-3">AI 自动生成直播话术和互动脚本</p>
              <Button size="sm" variant="outline" className="w-full">编辑脚本</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 直播历史 */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">直播历史</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {liveHistory.map(live => (
              <div key={live.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-colors">
                <div className="w-10 h-10 rounded-full bg-[#EF4444]/10 flex items-center justify-center">
                  <Play className="w-5 h-5 text-[#EF4444]" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-[#1A1F2E]">{live.title}</div>
                  <div className="text-sm text-[#6B7280] mt-1 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{live.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{live.duration}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <div className="text-[#6B7280]">观看</div>
                    <div className="font-bold">{live.views.toLocaleString()}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#6B7280]">预订</div>
                    <div className="font-bold text-[#10B981]">{live.bookings}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[#6B7280]">收入</div>
                    <div className="font-bold text-[#D4A853]">¥{live.revenue.toLocaleString()}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
