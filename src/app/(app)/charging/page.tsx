'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Zap, Plus, Settings, Activity, DollarSign,
  CheckCircle2, Clock, AlertCircle, Battery, BatteryCharging
} from 'lucide-react';

interface ChargingStation {
  id: string;
  name: string;
  location: string;
  ports: number;
  available: number;
  charging: number;
  fault: number;
  todayRevenue: number;
  todayKwh: number;
  status: 'online' | 'offline' | 'partial';
}

const mockStations: ChargingStation[] = [
  { id: '1', name: '地下车库A区', location: 'B1层 A01-A08', ports: 8, available: 3, charging: 4, fault: 1, todayRevenue: 156.8, todayKwh: 128.5, status: 'partial' },
  { id: '2', name: '地下车库B区', location: 'B1层 B01-B06', ports: 6, available: 4, charging: 2, fault: 0, todayRevenue: 89.2, todayKwh: 72.3, status: 'online' },
  { id: '3', name: '地面停车场', location: '1层 C01-C04', ports: 4, available: 0, charging: 4, fault: 0, todayRevenue: 234.5, todayKwh: 198.7, status: 'online' },
  { id: '4', name: 'VIP充电区', location: 'B2层 V01-V02', ports: 2, available: 2, charging: 0, fault: 0, todayRevenue: 0, todayKwh: 0, status: 'online' },
];

export default function ChargingPage() {
  const [stations] = useState<ChargingStation[]>(mockStations);

  const totalPorts = stations.reduce((sum, s) => sum + s.ports, 0);
  const totalAvailable = stations.reduce((sum, s) => sum + s.available, 0);
  const totalCharging = stations.reduce((sum, s) => sum + s.charging, 0);
  const totalRevenue = stations.reduce((sum, s) => sum + s.todayRevenue, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">智能充电桩</h1>
          <p className="text-sm text-[#6B7280] mt-1">充电桩状态监控、计费管理、能耗统计</p>
        </div>
        <Button className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white">
          <Plus className="w-4 h-4 mr-2" /> 添加充电站
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">总桩位</div>
              <div className="text-2xl font-bold">{totalPorts}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <Battery className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">空闲</div>
              <div className="text-2xl font-bold text-[#10B981]">{totalAvailable}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F59E0B]/10 flex items-center justify-center">
              <BatteryCharging className="w-5 h-5 text-[#F59E0B]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">充电中</div>
              <div className="text-2xl font-bold text-[#F59E0B]">{totalCharging}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">今日收入</div>
              <div className="text-2xl font-bold text-[#D4A853]">¥{totalRevenue.toFixed(1)}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 充电站列表 */}
      <div className="space-y-4">
        {stations.map(station => (
          <Card key={station.id}>
            <CardContent className="pt-4">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  station.status === 'online' ? 'bg-[#10B981]/10' :
                  station.status === 'partial' ? 'bg-[#F59E0B]/10' : 'bg-gray-100'
                }`}>
                  <Zap className={`w-6 h-6 ${
                    station.status === 'online' ? 'text-[#10B981]' :
                    station.status === 'partial' ? 'text-[#F59E0B]' : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-[#1A1F2E] text-lg">{station.name}</span>
                    <Badge className={
                      station.status === 'online' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      station.status === 'partial' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {station.status === 'online' ? '全部在线' : station.status === 'partial' ? '部分故障' : '离线'}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#6B7280]">{station.location}</div>
                  <div className="flex items-center gap-6 mt-3">
                    <div className="flex gap-1">
                      {Array.from({ length: station.ports }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold ${
                            i < station.charging ? 'bg-[#10B981] text-white' :
                            i < station.charging + station.available ? 'bg-[#3B82F6]/20 text-[#3B82F6]' :
                            'bg-[#EF4444]/20 text-[#EF4444]'
                          }`}
                        >
                          {i < station.charging ? '充' : i < station.charging + station.available ? '空' : '故障'}
                        </div>
                      ))}
                    </div>
                    <div className="text-sm">
                      <span className="text-[#10B981]">充电 {station.charging}</span>
                      <span className="text-[#6B7280] mx-1">/</span>
                      <span className="text-[#3B82F6]">空闲 {station.available}</span>
                      {station.fault > 0 && <><span className="text-[#6B7280] mx-1">/</span><span className="text-[#EF4444]">故障 {station.fault}</span></>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-[#6B7280]">
                    <span>今日用电 {station.todayKwh} kWh</span>
                    <span>今日收入 ¥{station.todayRevenue}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline"><Activity className="w-3 h-3 mr-1" />监控</Button>
                  <Button size="sm" variant="outline"><Settings className="w-3 h-3 mr-1" />设置</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
