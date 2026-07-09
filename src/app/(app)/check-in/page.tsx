'use client';

import { useEffect, useState, useMemo } from 'react';
import { LogIn, LogOut, Search, UserCheck, UserX, Clock, CreditCard, Key } from 'lucide-react';
import { generateRooms, generateReservations, roomStatusMap, type Room, type Reservation } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

type TabType = 'checkin' | 'checkout';

export default function CheckInPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('checkin');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setRooms(generateRooms());
    setReservations(generateReservations());
    setMounted(true);
  }, []);

  // Reservations ready for check-in (confirmed, not yet checked in)
  const pendingCheckIns = useMemo(() => {
    return reservations
      .filter((r) => r.status === 'confirmed')
      .filter((r) => !searchQuery || r.guestName.includes(searchQuery) || r.id.includes(searchQuery) || r.phone.includes(searchQuery));
  }, [reservations, searchQuery]);

  // Rooms with guests that can check out
  const pendingCheckOuts = useMemo(() => {
    return rooms
      .filter((r) => r.status === 'occupied')
      .filter((r) => !searchQuery || r.number.includes(searchQuery) || r.guest?.includes(searchQuery));
  }, [rooms, searchQuery]);

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">入住/退房</h1>
          <p className="text-sm text-muted-foreground mt-1">快速办理宾客入住与退房手续</p>
        </div>
      </div>

      {/* Tab Switch */}
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-card border border-border rounded-lg p-0.5">
          <button
            onClick={() => setActiveTab('checkin')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
              activeTab === 'checkin' ? 'bg-[#D4A853] text-white' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <LogIn className="w-4 h-4" />
            入住办理
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">{pendingCheckIns.length}</span>
          </button>
          <button
            onClick={() => setActiveTab('checkout')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all',
              activeTab === 'checkout' ? 'bg-[#D4A853] text-white' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <LogOut className="w-4 h-4" />
            退房办理
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] bg-white/20">{pendingCheckOuts.length}</span>
          </button>
        </div>
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={activeTab === 'checkin' ? '搜索宾客姓名、订单号、手机号...' : '搜索房间号、宾客姓名...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 focus:border-[#D4A853]/50 transition-all"
          />
        </div>
      </div>

      {/* Check-in Tab */}
      {activeTab === 'checkin' && (
        <div className="space-y-4">
          {pendingCheckIns.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground bg-card rounded-xl border border-border">
              <UserCheck className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm">暂无待入住预订</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pendingCheckIns.map((res) => (
                <div key={res.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-foreground">{res.guestName}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-100 text-blue-700">已确认</span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">订单号：{res.id}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-foreground tabular-nums">¥{res.amount.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">含预付</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-border/50">
                    <InfoItem label="房型" value={res.roomType} />
                    <InfoItem label="房号" value={res.roomNumber || '待分配'} />
                    <InfoItem label="入住" value={res.checkIn} />
                    <InfoItem label="退房" value={res.checkOut} />
                    <InfoItem label="联系电话" value={res.phone} />
                    <InfoItem label="来源" value={res.source === 'direct' ? '直销' : res.source === 'ctrip' ? '携程' : res.source === 'meituan' ? '美团' : res.source === 'booking' ? 'Booking' : '上门'} />
                  </div>

                  {res.notes && (
                    <div className="mt-3 text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
                      备注：{res.notes}
                    </div>
                  )}

                  <div className="flex items-center gap-2 mt-4">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
                      <Key className="w-4 h-4" />
                      办理入住
                    </button>
                    <button className="px-4 py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors">
                      分配房间
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Check-out Tab */}
      {activeTab === 'checkout' && (
        <div className="space-y-4">
          {pendingCheckOuts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground bg-card rounded-xl border border-border">
              <UserX className="w-10 h-10 mb-3 opacity-30" />
              <p className="text-sm">暂无待退房房间</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pendingCheckOuts.map((room) => (
                <div key={room.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-foreground">{room.guest}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-100 text-emerald-700">已入住</span>
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">房间 {room.number} · {room.typeName}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-foreground tabular-nums">¥{room.price.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">/晚</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-border/50">
                    <InfoItem label="入住日期" value={room.checkIn || '-'} />
                    <InfoItem label="预计退房" value={room.checkOut || '-'} />
                    <InfoItem label="入住天数" value={`${Math.max(1, Math.ceil((new Date(room.checkOut || '2024-01-20').getTime() - new Date(room.checkIn || '2024-01-19').getTime()) / 86400000))} 晚`} />
                    <InfoItem label="房费合计" value={`¥${(room.price * Math.max(1, Math.ceil((new Date(room.checkOut || '2024-01-20').getTime() - new Date(room.checkIn || '2024-01-19').getTime()) / 86400000))).toLocaleString()}`} />
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 transition-colors">
                      <CreditCard className="w-4 h-4" />
                      结账退房
                    </button>
                    <button className="px-4 py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors">
                      打印账单
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
      <div className="text-sm font-medium text-foreground mt-0.5">{value}</div>
    </div>
  );
}
