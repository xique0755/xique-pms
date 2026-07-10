'use client';

import { useEffect, useState, useMemo } from 'react';
import { BedDouble, Filter, Search, RefreshCw, LayoutGrid, CalendarDays } from 'lucide-react';
import { generateRooms, roomStatusMap, type Room, type RoomStatus } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const floorList = [3, 5, 6, 8, 10, 12, 15, 16, 18, 20];

type ViewMode = 'grid' | 'timeline';

// Generate timeline data for rooms
function generateTimelineData(rooms: Room[]) {
  const today = new Date();
  const days = 7;
  const timeline: Record<string, Array<{ start: number; end: number; guest: string; type: string; status: string }>> = {};

  rooms.forEach((room) => {
    timeline[room.id] = [];
    if (room.status === 'occupied' && room.checkIn && room.checkOut) {
      const checkIn = new Date(room.checkIn);
      const checkOut = new Date(room.checkOut);
      const startDay = Math.max(0, Math.floor((checkIn.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
      const endDay = Math.min(days, Math.ceil((checkOut.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
      if (startDay < days && endDay > 0) {
        timeline[room.id].push({
          start: Math.max(0, startDay),
          end: Math.min(days, endDay),
          guest: room.guest || '',
          type: room.typeName,
          status: 'occupied',
        });
      }
    } else if (room.status === 'reserved' && room.checkIn && room.checkOut) {
      const checkIn = new Date(room.checkIn);
      const checkOut = new Date(room.checkOut);
      const startDay = Math.max(0, Math.floor((checkIn.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
      const endDay = Math.min(days, Math.ceil((checkOut.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
      if (startDay < days && endDay > 0) {
        timeline[room.id].push({
          start: Math.max(0, startDay),
          end: Math.min(days, endDay),
          guest: room.guest || '',
          type: room.typeName,
          status: 'reserved',
        });
      }
    }
  });

  return { timeline, days, today };
}

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [mounted, setMounted] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<RoomStatus | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');

  useEffect(() => {
    setRooms(generateRooms());
    setMounted(true);
  }, []);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      if (selectedFloor && room.floor !== selectedFloor) return false;
      if (selectedStatus && room.status !== selectedStatus) return false;
      if (searchQuery && !room.number.includes(searchQuery) && !room.guest?.includes(searchQuery)) return false;
      return true;
    });
  }, [rooms, selectedFloor, selectedStatus, searchQuery]);

  const groupedByFloor = useMemo(() => {
    const groups: Record<number, Room[]> = {};
    filteredRooms.forEach((room) => {
      if (!groups[room.floor]) groups[room.floor] = [];
      groups[room.floor].push(room);
    });
    return groups;
  }, [filteredRooms]);

  const statusCounts = useMemo(() => {
    const counts: Record<RoomStatus, number> = {
      occupied: 0,
      available: 0,
      cleaning: 0,
      maintenance: 0,
      reserved: 0,
    };
    rooms.forEach((r) => counts[r.status]++);
    return counts;
  }, [rooms]);

  const timelineData = useMemo(() => generateTimelineData(rooms), [rooms]);

  if (!mounted) return null;

  const statusColors: Record<string, string> = {
    occupied: 'bg-emerald-400',
    reserved: 'bg-violet-400',
    available: 'bg-blue-100',
    cleaning: 'bg-amber-100',
    maintenance: 'bg-red-100',
  };

  // Generate date labels for timeline
  const dateLabels = Array.from({ length: timelineData.days }, (_, i) => {
    const d = new Date(timelineData.today);
    d.setDate(d.getDate() + i);
    return {
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      isToday: i === 0,
    };
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">房态管理</h1>
          <p className="text-sm text-muted-foreground mt-1">实时查看与管理所有房间状态</p>
        </div>
        <div className="flex items-center gap-2">
          {/* View Toggle */}
          <div className="flex items-center bg-card border border-border rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                viewMode === 'grid' ? 'bg-[#D4A853] text-white' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              房态图
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all',
                viewMode === 'timeline' ? 'bg-[#D4A853] text-white' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              时间轴
            </button>
          </div>
          <button
            onClick={() => setRooms(generateRooms())}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm"
          >
            <RefreshCw className="w-4 h-4" />
            刷新
          </button>
        </div>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(Object.keys(roomStatusMap) as RoomStatus[]).map((status) => {
          const info = roomStatusMap[status];
          const isActive = selectedStatus === status;
          const dotColor = status === 'occupied' ? '#10B981' : status === 'available' ? '#3B82F6' : status === 'cleaning' ? '#F59E0B' : status === 'maintenance' ? '#EF4444' : '#8B5CF6';
          return (
            <button
              key={status}
              onClick={() => setSelectedStatus(isActive ? null : status)}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl border transition-all duration-200',
                isActive ? 'border-[#D4A853] bg-[#D4A853]/5 shadow-sm' : 'border-border bg-card hover:border-border/80'
              )}
            >
              <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: dotColor }} />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">{info.label}</div>
                <div className="text-lg font-bold text-foreground tabular-nums">{statusCounts[status]}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索房间号或宾客姓名..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 focus:border-[#D4A853]/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <Filter className="w-4 h-4 text-muted-foreground mr-1" />
          <button
            onClick={() => setSelectedFloor(null)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              !selectedFloor ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
            )}
          >
            全部楼层
          </button>
          {floorList.map((floor) => (
            <button
              key={floor}
              onClick={() => setSelectedFloor(selectedFloor === floor ? null : floor)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                selectedFloor === floor ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {floor}F
            </button>
          ))}
        </div>
      </div>

      {/* Timeline View */}
      {viewMode === 'timeline' && (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Timeline Header */}
              <div className="flex border-b border-border bg-muted/30 sticky top-0">
                <div className="w-24 shrink-0 px-3 py-2.5 border-r border-border text-xs font-medium text-muted-foreground">房间</div>
                <div className="flex-1 flex">
                  {dateLabels.map((d, i) => (
                    <div
                      key={i}
                      className={cn(
                        'flex-1 px-2 py-2.5 text-center text-xs border-r border-border/50',
                        d.isToday ? 'bg-[#D4A853]/10 font-semibold text-[#D4A853]' : 'text-muted-foreground'
                      )}
                    >
                      {d.label}
                      {d.isToday && <span className="ml-1">(今天)</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline Rows */}
              {Object.entries(groupedByFloor)
                .sort(([a], [b]) => Number(a) - Number(b))
                .map(([floor, floorRooms]) => (
                  <div key={floor}>
                    <div className="bg-muted/20 px-3 py-1.5 border-b border-border">
                      <span className="text-xs font-semibold text-foreground">{floor}F</span>
                    </div>
                    {floorRooms.map((room) => {
                      const events = timelineData.timeline[room.id] || [];
                      const statusInfo = roomStatusMap[room.status];
                      return (
                        <div key={room.id} className="flex border-b border-border/50 hover:bg-muted/10 transition-colors">
                          <button
                            onClick={() => setSelectedRoom(room)}
                            className="w-24 shrink-0 px-3 py-2.5 border-r border-border text-left hover:bg-secondary/50 transition-colors"
                          >
                            <div className="text-sm font-bold text-foreground tabular-nums">{room.number}</div>
                            <div className="text-[10px] text-muted-foreground truncate">{room.typeName}</div>
                          </button>
                          <div className="flex-1 relative py-1.5 px-0.5">
                            {/* Day grid lines */}
                            <div className="absolute inset-0 flex">
                              {dateLabels.map((_, i) => (
                                <div key={i} className="flex-1 border-r border-border/20" />
                              ))}
                            </div>
                            {/* Events */}
                            {events.map((event, idx) => {
                              const left = (event.start / timelineData.days) * 100;
                              const width = ((event.end - event.start) / timelineData.days) * 100;
                              return (
                                <div
                                  key={idx}
                                  className={cn(
                                    'absolute top-1.5 bottom-1.5 rounded-md px-1.5 flex items-center overflow-hidden cursor-pointer transition-opacity hover:opacity-80',
                                    statusColors[event.status] || 'bg-gray-200'
                                  )}
                                  style={{ left: `${left}%`, width: `${width}%` }}
                                  title={`${event.guest} - ${event.type}`}
                                >
                                  <span className="text-[10px] font-medium text-white/90 truncate">{event.guest}</span>
                                </div>
                              );
                            })}
                            {/* Empty state indicator */}
                            {events.length === 0 && room.status === 'available' && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-[10px] text-blue-400">可售</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="space-y-6">
          {Object.entries(groupedByFloor)
            .sort(([a], [b]) => Number(a) - Number(b))
            .map(([floor, floorRooms]) => (
              <div key={floor}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-semibold text-foreground">{floor}F</span>
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-xs text-muted-foreground">{floorRooms.length} 间</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3">
                  {floorRooms.map((room) => {
                    const statusInfo = roomStatusMap[room.status];
                    return (
                      <button
                        key={room.id}
                        onClick={() => setSelectedRoom(room)}
                        className={cn(
                          'relative p-3 rounded-xl border text-left transition-all duration-200 hover:shadow-md hover:-translate-y-0.5',
                          statusInfo.bg,
                          selectedRoom?.id === room.id && 'ring-2 ring-[#D4A853]'
                        )}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-base font-bold text-foreground tabular-nums">{room.number}</span>
                          <BedDouble className="w-3.5 h-3.5 text-muted-foreground/50" />
                        </div>
                        <div className="text-[11px] text-muted-foreground truncate">{room.typeName}</div>
                        <div className="flex items-center justify-between mt-2">
                          <span className={cn('text-[10px] font-medium', statusInfo.color)}>{statusInfo.label}</span>
                          <span className="text-[10px] text-muted-foreground tabular-nums">¥{room.price}</span>
                        </div>
                        {room.guest && (
                          <div className="text-[10px] text-muted-foreground mt-1 truncate">{room.guest}</div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Room Detail Panel */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSelectedRoom(null)} />
          <div className="relative w-full max-w-sm h-full bg-card border-l border-border shadow-xl overflow-y-auto">
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-foreground">房间 {selectedRoom.number}</h2>
                <button onClick={() => setSelectedRoom(null)} className="text-sm text-muted-foreground hover:text-foreground">
                  关闭
                </button>
              </div>

              <div className="space-y-3">
                <DetailRow label="房型" value={selectedRoom.typeName} />
                <DetailRow label="楼层" value={`${selectedRoom.floor}F`} />
                <DetailRow label="房价" value={`¥${selectedRoom.price}/晚`} />
                <DetailRow label="状态" value={roomStatusMap[selectedRoom.status].label} />
                {selectedRoom.guest && <DetailRow label="宾客" value={selectedRoom.guest} />}
                {selectedRoom.checkIn && <DetailRow label="入住时间" value={selectedRoom.checkIn} />}
                {selectedRoom.checkOut && <DetailRow label="退房时间" value={selectedRoom.checkOut} />}
              </div>

              <div className="pt-4 space-y-2">
                {selectedRoom.status === 'available' && (
                  <button
                    onClick={() => {
                      setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, status: 'occupied' as RoomStatus, guest: '散客', checkIn: new Date().toISOString().split('T')[0], checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0] } : r));
                      setSelectedRoom(prev => prev ? { ...prev, status: 'occupied' as RoomStatus, guest: '散客', checkIn: new Date().toISOString().split('T')[0], checkOut: new Date(Date.now() + 86400000).toISOString().split('T')[0] } : null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors"
                  >
                    办理入住
                  </button>
                )}
                {selectedRoom.status === 'reserved' && (
                  <button
                    onClick={() => {
                      setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, status: 'occupied' as RoomStatus } : r));
                      setSelectedRoom(prev => prev ? { ...prev, status: 'occupied' as RoomStatus } : null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-violet-500 text-white text-sm font-medium hover:bg-violet-600 transition-colors"
                  >
                    确认入住
                  </button>
                )}
                {selectedRoom.status === 'cleaning' && (
                  <button
                    onClick={() => {
                      setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, status: 'available' as RoomStatus, guest: undefined, checkIn: undefined, checkOut: undefined } : r));
                      setSelectedRoom(prev => prev ? { ...prev, status: 'available' as RoomStatus, guest: undefined, checkIn: undefined, checkOut: undefined } : null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    标记清洁完成
                  </button>
                )}
                {selectedRoom.status === 'occupied' && (
                  <button
                    onClick={() => {
                      setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, status: 'cleaning' as RoomStatus, guest: undefined, checkIn: undefined, checkOut: undefined } : r));
                      setSelectedRoom(prev => prev ? { ...prev, status: 'cleaning' as RoomStatus, guest: undefined, checkIn: undefined, checkOut: undefined } : null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors"
                  >
                    办理退房
                  </button>
                )}
                {selectedRoom.status === 'maintenance' && (
                  <button
                    onClick={() => {
                      setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, status: 'available' as RoomStatus } : r));
                      setSelectedRoom(prev => prev ? { ...prev, status: 'available' as RoomStatus } : null);
                    }}
                    className="w-full py-2.5 rounded-lg bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    维修完成，恢复可售
                  </button>
                )}
                {(selectedRoom.status === 'available' || selectedRoom.status === 'cleaning') && (
                  <button
                    onClick={() => {
                      setRooms(prev => prev.map(r => r.id === selectedRoom.id ? { ...r, status: 'maintenance' as RoomStatus } : r));
                      setSelectedRoom(prev => prev ? { ...prev, status: 'maintenance' as RoomStatus } : null);
                    }}
                    className="w-full py-2.5 rounded-lg border border-red-200 text-red-500 text-sm font-medium hover:bg-red-50 transition-colors"
                  >
                    报修
                  </button>
                )}
                <button className="w-full py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors">
                  查看详情
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}
