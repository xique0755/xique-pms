'use client';

import { useEffect, useState } from 'react';
import { Megaphone, Plus, Users, Gift, Tag, Calendar, TrendingUp, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Campaign {
  id: string;
  name: string;
  type: 'discount' | 'package' | 'member' | 'seasonal';
  typeLabel: string;
  status: 'active' | 'upcoming' | 'ended';
  startDate: string;
  endDate: string;
  discount: string;
  participants: number;
  revenue: number;
  description: string;
}

const campaigns: Campaign[] = [
  { id: 'M001', name: '春节特惠', type: 'seasonal', typeLabel: '季节促销', status: 'active', startDate: '2024-01-15', endDate: '2024-02-25', discount: '8折', participants: 128, revenue: 186000, description: '春节期间全场房型8折优惠，含双早' },
  { id: 'M002', name: '会员日专享', type: 'member', typeLabel: '会员活动', status: 'active', startDate: '2024-01-01', endDate: '2024-12-31', discount: '9折+积分双倍', participants: 356, revenue: 420000, description: '每月18日会员日，全场9折+双倍积分' },
  { id: 'M003', name: '周末套餐', type: 'package', typeLabel: '套餐', status: 'active', startDate: '2024-01-01', endDate: '2024-03-31', discount: '¥1288起', participants: 85, revenue: 109000, description: '周末住宿+双人晚餐+SPA体验套餐' },
  { id: 'M004', name: '新客首单优惠', type: 'discount', typeLabel: '折扣', status: 'active', startDate: '2024-01-01', endDate: '2024-06-30', discount: '减100', participants: 62, revenue: 48000, description: '新注册用户首单立减100元' },
  { id: 'M005', name: '双十一大促', type: 'seasonal', typeLabel: '季节促销', status: 'ended', startDate: '2023-11-01', endDate: '2023-11-12', discount: '7折', participants: 210, revenue: 285000, description: '双十一全场7折限时抢购' },
  { id: 'M006', name: '情人节浪漫套餐', type: 'package', typeLabel: '套餐', status: 'upcoming', startDate: '2024-02-10', endDate: '2024-02-15', discount: '¥1888', participants: 0, revenue: 0, description: '豪华江景房+烛光晚餐+玫瑰花布置' },
];

const memberTiers = [
  { tier: '铂金会员', count: 28, color: '#D4A853', benefit: '8.5折 + 延迟退房至16:00' },
  { tier: '金卡会员', count: 85, color: '#FFD700', benefit: '9折 + 延迟退房至14:00' },
  { tier: '银卡会员', count: 156, color: '#C0C0C0', benefit: '9.5折 + 免费早餐' },
  { tier: '普通会员', count: 420, color: '#3B82F6', benefit: '积分累计 + 生日礼遇' },
];

export default function MarketingPage() {
  const [mounted, setMounted] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const filtered = campaigns.filter((c) => !statusFilter || c.status === statusFilter);
  const activeCount = campaigns.filter((c) => c.status === 'active').length;
  const totalRevenue = campaigns.reduce((s, c) => s + c.revenue, 0);
  const totalParticipants = campaigns.reduce((s, c) => s + c.participants, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">营销管理</h1>
          <p className="text-sm text-muted-foreground mt-1">促销活动、会员体系与营销策略</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
          <Plus className="w-4 h-4" />
          新建活动
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Megaphone className="w-4 h-4 text-[#D4A853]" />
            <span className="text-xs text-muted-foreground">进行中活动</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{activeCount}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-muted-foreground">参与人次</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalParticipants}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-muted-foreground">活动总营收</span>
          </div>
          <div className="text-2xl font-bold text-[#D4A853] tabular-nums">¥{(totalRevenue / 10000).toFixed(1)}万</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-4 h-4 text-violet-500" />
            <span className="text-xs text-muted-foreground">会员总数</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{memberTiers.reduce((s, m) => s + m.count, 0)}</div>
        </div>
      </div>

      {/* Member Tiers */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h3 className="text-base font-semibold text-foreground mb-4">会员体系</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {memberTiers.map((m) => (
            <div key={m.tier} className="bg-secondary/50 rounded-lg p-4 text-center">
              <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ backgroundColor: `${m.color}20` }}>
                <Users className="w-5 h-5" style={{ color: m.color }} />
              </div>
              <div className="text-sm font-semibold text-foreground">{m.tier}</div>
              <div className="text-lg font-bold text-foreground mt-1 tabular-nums">{m.count}</div>
              <div className="text-[10px] text-muted-foreground mt-1">{m.benefit}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Campaign Filters */}
      <div className="flex items-center gap-2">
        {(['active', 'upcoming', 'ended'] as const).map((s) => {
          const labels: Record<string, string> = { active: '进行中', upcoming: '待开始', ended: '已结束' };
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(statusFilter === s ? null : s)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                statusFilter === s ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {labels[s]}
            </button>
          );
        })}
      </div>

      {/* Campaign Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <div key={c.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">{c.name}</span>
                  <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium',
                    c.status === 'active' ? 'bg-emerald-100 text-emerald-700' : c.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                  )}>
                    {c.status === 'active' ? '进行中' : c.status === 'upcoming' ? '待开始' : '已结束'}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{c.description}</div>
              </div>
              <span className="px-2 py-1 rounded-lg bg-[#D4A853]/10 text-[#D4A853] text-xs font-medium shrink-0">{c.discount}</span>
            </div>

            <div className="grid grid-cols-3 gap-3 py-3 border-y border-border/50">
              <div>
                <div className="text-[10px] text-muted-foreground">参与人次</div>
                <div className="text-sm font-bold text-foreground tabular-nums">{c.participants}</div>
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">活动营收</div>
                <div className="text-sm font-bold text-[#D4A853] tabular-nums">¥{c.revenue.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">类型</div>
                <div className="text-sm font-medium text-foreground">{c.typeLabel}</div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {c.startDate} ~ {c.endDate}
              </div>
              {c.status === 'active' && (
                <button className="text-[#D4A853] hover:underline font-medium">编辑活动</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
