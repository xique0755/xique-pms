'use client';

import { useEffect, useState } from 'react';
import { Presentation, Plus, Clock, Users, Monitor, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MeetingRoom {
  id: string;
  name: string;
  capacity: number;
  equipment: string[];
  pricePerHour: number;
  status: 'available' | 'occupied' | 'maintenance';
  currentBooking?: {
    guest: string;
    startTime: string;
    endTime: string;
    purpose: string;
  };
}

interface Booking {
  id: string;
  room: string;
  guest: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  attendees: number;
  status: 'confirmed' | 'completed' | 'cancelled';
}

const meetingRooms: MeetingRoom[] = [
  { id: 'MR01', name: '喜雀厅', capacity: 20, equipment: ['投影仪', '白板', '视频会议'], pricePerHour: 500, status: 'occupied', currentBooking: { guest: '华为技术', startTime: '09:00', endTime: '12:00', purpose: '季度总结会' } },
  { id: 'MR02', name: '明月厅', capacity: 10, equipment: ['投影仪', '白板'], pricePerHour: 300, status: 'available' },
  { id: 'MR03', name: '清风厅', capacity: 6, equipment: ['电视屏幕', '白板'], pricePerHour: 200, status: 'available' },
  { id: 'MR04', name: '宴会厅A', capacity: 100, equipment: ['投影仪', '音响', '舞台', '灯光'], pricePerHour: 2000, status: 'occupied', currentBooking: { guest: '某集团', startTime: '14:00', endTime: '18:00', purpose: '年会晚宴' } },
  { id: 'MR05', name: '贵宾厅', capacity: 8, equipment: ['投影仪', '视频会议', '茶水服务'], pricePerHour: 400, status: 'maintenance' },
];

const bookings: Booking[] = [
  { id: 'B001', room: '喜雀厅', guest: '华为技术', date: '2024-01-19', startTime: '09:00', endTime: '12:00', purpose: '季度总结会', attendees: 15, status: 'confirmed' },
  { id: 'B002', room: '明月厅', guest: '张先生', date: '2024-01-19', startTime: '14:00', endTime: '16:00', purpose: '商务洽谈', attendees: 6, status: 'confirmed' },
  { id: 'B003', room: '宴会厅A', guest: '某集团', date: '2024-01-19', startTime: '14:00', endTime: '18:00', purpose: '年会晚宴', attendees: 80, status: 'confirmed' },
  { id: 'B004', room: '清风厅', guest: '李女士', date: '2024-01-20', startTime: '10:00', endTime: '12:00', purpose: '培训会议', attendees: 5, status: 'confirmed' },
  { id: 'B005', room: '喜雀厅', guest: '腾讯科技', date: '2024-01-20', startTime: '14:00', endTime: '17:00', purpose: '产品评审', attendees: 12, status: 'confirmed' },
  { id: 'B006', room: '明月厅', guest: '王总', date: '2024-01-18', startTime: '09:00', endTime: '11:00', purpose: '董事会议', attendees: 8, status: 'completed' },
];

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];

export default function MeetingRoomPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const todayBookings = bookings.filter((b) => b.date === '2024-01-19' && b.status !== 'cancelled');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">会议室管理</h1>
          <p className="text-sm text-muted-foreground mt-1">会议室状态监控与预约管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
          <Plus className="w-4 h-4" />
          新建预约
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">会议室总数</div>
          <div className="text-2xl font-bold text-foreground mt-1 tabular-nums">{meetingRooms.length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">当前可用</div>
          <div className="text-2xl font-bold text-emerald-500 mt-1 tabular-nums">{meetingRooms.filter((r) => r.status === 'available').length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">使用中</div>
          <div className="text-2xl font-bold text-blue-500 mt-1 tabular-nums">{meetingRooms.filter((r) => r.status === 'occupied').length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="text-xs text-muted-foreground">今日预约</div>
          <div className="text-2xl font-bold text-foreground mt-1 tabular-nums">{todayBookings.length}</div>
        </div>
      </div>

      {/* Room Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meetingRooms.map((room) => (
          <div key={room.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Presentation className="w-4 h-4 text-[#D4A853]" />
                  <span className="text-sm font-bold text-foreground">{room.name}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">容纳 {room.capacity} 人 · ¥{room.pricePerHour}/时</div>
              </div>
              <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium',
                room.status === 'available' ? 'bg-emerald-100 text-emerald-700' : room.status === 'occupied' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
              )}>
                {room.status === 'available' ? '可用' : room.status === 'occupied' ? '使用中' : '维护中'}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {room.equipment.map((eq) => (
                <span key={eq} className="px-2 py-0.5 rounded-md bg-secondary text-xs text-muted-foreground">{eq}</span>
              ))}
            </div>

            {room.currentBooking ? (
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-blue-700 mb-1">
                  <Clock className="w-3 h-3" />
                  {room.currentBooking.startTime} - {room.currentBooking.endTime}
                </div>
                <div className="text-xs text-blue-600">{room.currentBooking.guest} · {room.currentBooking.purpose}</div>
              </div>
            ) : room.status === 'available' ? (
              <button className="w-full py-2 rounded-lg border border-dashed border-[#D4A853]/30 text-xs text-[#D4A853] hover:bg-[#D4A853]/5 transition-colors">
                立即预约
              </button>
            ) : (
              <div className="bg-red-50 rounded-lg p-3 text-xs text-red-600">设备维护中，暂停预约</div>
            )}
          </div>
        ))}
      </div>

      {/* Timeline View */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">今日时间轴</h3>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="flex border-b border-border">
              <div className="w-28 shrink-0 py-2 px-3 text-xs font-medium text-muted-foreground">会议室</div>
              <div className="flex-1 flex">
                {timeSlots.map((t) => (
                  <div key={t} className="flex-1 py-2 px-1 text-[10px] text-muted-foreground text-center border-l border-border/50">{t}</div>
                ))}
              </div>
            </div>
            {/* Rows */}
            {meetingRooms.map((room) => (
              <div key={room.id} className="flex border-b border-border/50 hover:bg-muted/20">
                <div className="w-28 shrink-0 py-3 px-3 text-xs font-medium text-foreground">{room.name}</div>
                <div className="flex-1 relative h-10">
                  {todayBookings
                    .filter((b) => b.room === room.name)
                    .map((b) => {
                      const startIdx = timeSlots.indexOf(b.startTime);
                      const endIdx = timeSlots.indexOf(b.endTime);
                      if (startIdx < 0 || endIdx < 0) return null;
                      const left = (startIdx / timeSlots.length) * 100;
                      const width = ((endIdx - startIdx) / timeSlots.length) * 100;
                      return (
                        <div
                          key={b.id}
                          className="absolute top-1.5 h-7 rounded-md bg-[#D4A853]/20 border border-[#D4A853]/30 flex items-center px-2 overflow-hidden"
                          style={{ left: `${left}%`, width: `${width}%` }}
                        >
                          <span className="text-[10px] text-[#D4A853] font-medium truncate">{b.guest}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking List */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">预约记录</h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-lg bg-secondary border-none text-xs focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
            />
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/30 border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">会议室</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">预约人</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">日期</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">时间</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">用途</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">人数</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">状态</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id} className="border-b border-border/50 hover:bg-muted/20">
                <td className="py-3 px-4 font-medium text-foreground">{b.room}</td>
                <td className="py-3 px-4 text-foreground">{b.guest}</td>
                <td className="py-3 px-4 text-muted-foreground">{b.date}</td>
                <td className="py-3 px-4 text-muted-foreground">{b.startTime}-{b.endTime}</td>
                <td className="py-3 px-4 text-muted-foreground">{b.purpose}</td>
                <td className="py-3 px-4 text-foreground tabular-nums">{b.attendees}</td>
                <td className="py-3 px-4">
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium',
                    b.status === 'confirmed' ? 'bg-blue-100 text-blue-700' : b.status === 'completed' ? 'bg-gray-100 text-gray-600' : 'bg-red-100 text-red-700'
                  )}>
                    {b.status === 'confirmed' ? '已确认' : b.status === 'completed' ? '已完成' : '已取消'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
