'use client';

import { useEffect, useState, useMemo } from 'react';
import { BedDouble, Filter, Search, RefreshCw } from 'lucide-react';
import { generateRooms, roomStatusMap, type Room, type RoomStatus } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const floorList = [3, 5, 6, 8, 10, 12, 15, 16, 18, 20];

export default function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [mounted, setMounted] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<RoomStatus | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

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

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">房态管理</h1>
          <p className="text-sm text-muted-foreground mt-1">实时查看与管理所有房间状态</p>
        </div>
        <button
          onClick={() => setRooms(generateRooms())}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm"
        >
          <RefreshCw className="w-4 h-4" />
          刷新
        </button>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {(Object.keys(roomStatusMap) as RoomStatus[]).map((status) => {
          const info = roomStatusMap[status];
          const isActive = selectedStatus === status;
          return (
            <button
              key={status}
              onClick={() => setSelectedStatus(isActive ? null : status)}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl border transition-all duration-200',
                isActive ? 'border-[#D4A853] bg-[#D4A853]/5 shadow-sm' : 'border-border bg-card hover:border-border/80'
              )}
            >
              <div className={cn('w-3 h-3 rounded-full', `bg-${status === 'occupied' ? 'emerald' : status === 'available' ? 'blue' : status === 'cleaning' ? 'amber' : status === 'maintenance' ? 'red' : 'violet'}-500`)} />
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

      {/* Room Grid by Floor */}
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
                  <button className="w-full py-2.5 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
                    办理入住
                  </button>
                )}
                {selectedRoom.status === 'cleaning' && (
                  <button className="w-full py-2.5 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors">
                    标记清洁完成
                  </button>
                )}
                {selectedRoom.status === 'occupied' && (
                  <button className="w-full py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors">
                    办理退房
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
