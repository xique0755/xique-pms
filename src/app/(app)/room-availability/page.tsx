'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar, ChevronLeft, ChevronRight, Home, Users,
  DollarSign, Filter, Download
} from 'lucide-react';

type RoomStatus = 'vacant' | 'occupied' | 'reserved' | 'cleaning' | 'maintenance';

interface RoomData {
  no: string;
  floor: number;
  type: string;
  status: RoomStatus;
  price: number;
  guest?: string;
  checkIn?: string;
  checkOut?: string;
}

const statusColors: Record<RoomStatus, string> = {
  vacant: 'bg-[#3B82F6]/10 border-[#3B82F6]/30 text-[#3B82F6]',
  occupied: 'bg-[#10B981]/10 border-[#10B981]/30 text-[#10B981]',
  reserved: 'bg-[#8B5CF6]/10 border-[#8B5CF6]/30 text-[#8B5CF6]',
  cleaning: 'bg-[#F59E0B]/10 border-[#F59E0B]/30 text-[#F59E0B]',
  maintenance: 'bg-[#EF4444]/10 border-[#EF4444]/30 text-[#EF4444]',
};

const statusLabels: Record<RoomStatus, string> = {
  vacant: '空', occupied: '住', reserved: '订', cleaning: '扫', maintenance: '修',
};

const mockRooms: RoomData[] = [];
for (let floor = 2; floor <= 8; floor++) {
  for (let room = 1; room <= 8; room++) {
    const statuses: RoomStatus[] = ['vacant', 'occupied', 'reserved', 'cleaning', 'maintenance'];
    const types = ['大床房', '双床房', '套房', '豪华大床'];
    const status = statuses[Math.floor(Math.random() * 5)];
    mockRooms.push({
      no: `${floor}0${room}`,
      floor,
      type: types[Math.floor(Math.random() * 4)],
      status,
      price: 288 + Math.floor(Math.random() * 400),
      guest: status === 'occupied' ? `客人${floor}${room}` : undefined,
      checkIn: status === 'occupied' ? '07-08' : undefined,
      checkOut: status === 'occupied' ? '07-11' : undefined,
    });
  }
}

export default function RoomAvailabilityPage() {
  const [rooms] = useState<RoomData[]>(mockRooms);
  const [selectedDate, setSelectedDate] = useState('2025-07-10');
  const [floorFilter, setFloorFilter] = useState('all');

  const filtered = rooms.filter(r => floorFilter === 'all' || r.floor === Number(floorFilter));
  const floors = [...new Set(rooms.map(r => r.floor))].sort();

  const stats = {
    total: filtered.length,
    vacant: filtered.filter(r => r.status === 'vacant').length,
    occupied: filtered.filter(r => r.status === 'occupied').length,
    reserved: filtered.filter(r => r.status === 'reserved').length,
    cleaning: filtered.filter(r => r.status === 'cleaning').length,
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">房情表</h1>
          <p className="text-sm text-[#6B7280] mt-1">按日期查看全酒店房态总览，支持导出</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><Download className="w-4 h-4 mr-2" />导出</Button>
        </div>
      </div>

      {/* 日期选择 */}
      <Card className="mb-4">
        <CardContent className="pt-4">
          <div className="flex items-center gap-4">
            <input
              type="date"
              value={selectedDate}
              onChange={e => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
            <select
              value={floorFilter}
              onChange={e => setFloorFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
            >
              <option value="all">全部楼层</option>
              {floors.map(f => <option key={f} value={f}>{f}楼</option>)}
            </select>
            <div className="flex gap-3 ml-auto text-xs">
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#3B82F6] rounded" />空</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#10B981] rounded" />住</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#8B5CF6] rounded" />订</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#F59E0B] rounded" />扫</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 bg-[#EF4444] rounded" />修</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 统计 */}
      <div className="grid grid-cols-5 gap-3 mb-4">
        <Card><CardContent className="pt-3 text-center"><div className="text-xs text-[#6B7280]">总房间</div><div className="text-xl font-bold">{stats.total}</div></CardContent></Card>
        <Card><CardContent className="pt-3 text-center"><div className="text-xs text-[#6B7280]">空房</div><div className="text-xl font-bold text-[#3B82F6]">{stats.vacant}</div></CardContent></Card>
        <Card><CardContent className="pt-3 text-center"><div className="text-xs text-[#6B7280]">已住</div><div className="text-xl font-bold text-[#10B981]">{stats.occupied}</div></CardContent></Card>
        <Card><CardContent className="pt-3 text-center"><div className="text-xs text-[#6B7280]">已订</div><div className="text-xl font-bold text-[#8B5CF6]">{stats.reserved}</div></CardContent></Card>
        <Card><CardContent className="pt-3 text-center"><div className="text-xs text-[#6B7280]">清洁中</div><div className="text-xl font-bold text-[#F59E0B]">{stats.cleaning}</div></CardContent></Card>
      </div>

      {/* 房态网格 */}
      {floors.filter(f => floorFilter === 'all' || f === Number(floorFilter)).map(floor => (
        <Card key={floor} className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-[#6B7280]">{floor}F</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-8 md:grid-cols-14 gap-2">
              {filtered.filter(r => r.floor === floor).map(room => (
                <div
                  key={room.no}
                  className={`p-2 rounded-lg border text-center cursor-pointer hover:shadow-sm transition-all ${statusColors[room.status]}`}
                  title={`${room.no} ${room.type} ¥${room.price}${room.guest ? ` ${room.guest}` : ''}`}
                >
                  <div className="font-bold text-sm">{room.no}</div>
                  <div className="text-[10px] mt-0.5">{statusLabels[room.status]}</div>
                  <div className="text-[10px]">¥{room.price}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
