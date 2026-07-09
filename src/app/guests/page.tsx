'use client';

import { useEffect, useState } from 'react';
import { Users, Search, Phone, Star, Calendar } from 'lucide-react';

interface Guest {
  id: string;
  name: string;
  phone: string;
  vipLevel: number;
  totalStays: number;
  lastCheckIn: string;
  totalSpent: number;
  preference: string;
}

const mockGuests: Guest[] = [
  { id: 'g-001', name: '张伟', phone: '138****1234', vipLevel: 3, totalStays: 28, lastCheckIn: '2024-01-15', totalSpent: 38600, preference: '高楼层、安静房间' },
  { id: 'g-002', name: '李娜', phone: '159****5678', vipLevel: 2, totalStays: 15, lastCheckIn: '2024-01-12', totalSpent: 21800, preference: '大床房、额外枕头' },
  { id: 'g-003', name: '王芳', phone: '136****9012', vipLevel: 4, totalStays: 42, lastCheckIn: '2024-01-18', totalSpent: 68900, preference: '江景房、延迟退房' },
  { id: 'g-004', name: '刘洋', phone: '188****3456', vipLevel: 1, totalStays: 5, lastCheckIn: '2024-01-10', totalSpent: 4880, preference: '' },
  { id: 'g-005', name: '陈静', phone: '177****7890', vipLevel: 3, totalStays: 22, lastCheckIn: '2024-01-16', totalSpent: 32400, preference: '双床房、无烟楼层' },
  { id: 'g-006', name: '杨帆', phone: '135****2345', vipLevel: 2, totalStays: 12, lastCheckIn: '2024-01-14', totalSpent: 16700, preference: '高楼层' },
  { id: 'g-007', name: '赵磊', phone: '150****6789', vipLevel: 5, totalStays: 56, lastCheckIn: '2024-01-19', totalSpent: 125000, preference: '行政套房、接机服务' },
  { id: 'g-008', name: '黄丽', phone: '186****0123', vipLevel: 1, totalStays: 3, lastCheckIn: '2024-01-08', totalSpent: 2960, preference: '' },
];

export default function GuestsPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredGuests = mockGuests.filter((g) =>
    searchQuery ? g.name.includes(searchQuery) || g.phone.includes(searchQuery) : true
  );

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">宾客中心</h1>
          <p className="text-sm text-muted-foreground mt-1">管理宾客信息与会员档案</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="搜索宾客姓名或手机号..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 focus:border-[#D4A853]/50 transition-all"
        />
      </div>

      {/* Guest Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredGuests.map((guest) => (
          <div key={guest.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A853] to-[#B8860B] flex items-center justify-center text-white font-bold text-sm">
                  {guest.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{guest.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Phone className="w-3 h-3" /> {guest.phone}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: guest.vipLevel }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#D4A853] text-[#D4A853]" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 py-3 border-y border-border/50">
              <div className="text-center">
                <div className="text-lg font-bold text-foreground tabular-nums">{guest.totalStays}</div>
                <div className="text-[10px] text-muted-foreground">入住次数</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground tabular-nums">¥{(guest.totalSpent / 1000).toFixed(1)}k</div>
                <div className="text-[10px] text-muted-foreground">累计消费</div>
              </div>
              <div className="text-center">
                <div className="text-xs font-medium text-foreground mt-1">{guest.lastCheckIn}</div>
                <div className="text-[10px] text-muted-foreground">最近入住</div>
              </div>
            </div>
            {guest.preference && (
              <div className="mt-3 text-xs text-muted-foreground">
                <span className="text-[#D4A853] font-medium">偏好：</span>{guest.preference}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
