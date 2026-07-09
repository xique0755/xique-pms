'use client';

import { useState, useEffect } from 'react';
import { Crown, Star, Gift, TrendingUp, Search, Filter, Plus, ChevronRight, Award, Calendar, ShoppingBag, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Member {
  id: string;
  name: string;
  phone: string;
  tier: 'platinum' | 'gold' | 'silver' | 'normal';
  tierLabel: string;
  points: number;
  totalSpent: number;
  stayCount: number;
  joinDate: string;
  lastVisit: string;
  birthday: string;
  avatar: string;
}

const members: Member[] = [
  { id: 'M001', name: '张明远', phone: '138****6789', tier: 'platinum', tierLabel: '铂金会员', points: 28500, totalSpent: 156800, stayCount: 42, joinDate: '2021-03-15', lastVisit: '2024-01-18', birthday: '03-15', avatar: '张' },
  { id: 'M002', name: '李雪琴', phone: '139****2345', tier: 'platinum', tierLabel: '铂金会员', points: 32100, totalSpent: 189600, stayCount: 56, joinDate: '2020-11-08', lastVisit: '2024-01-20', birthday: '07-22', avatar: '李' },
  { id: 'M003', name: '王建国', phone: '136****7890', tier: 'gold', tierLabel: '金卡会员', points: 15800, totalSpent: 86400, stayCount: 24, joinDate: '2022-05-20', lastVisit: '2024-01-15', birthday: '11-03', avatar: '王' },
  { id: 'M004', name: '陈美琳', phone: '137****4567', tier: 'gold', tierLabel: '金卡会员', points: 12600, totalSpent: 72000, stayCount: 18, joinDate: '2022-08-12', lastVisit: '2024-01-19', birthday: '05-18', avatar: '陈' },
  { id: 'M005', name: '赵文博', phone: '135****1234', tier: 'silver', tierLabel: '银卡会员', points: 6800, totalSpent: 38400, stayCount: 12, joinDate: '2023-02-28', lastVisit: '2024-01-10', birthday: '09-25', avatar: '赵' },
  { id: 'M006', name: '刘思雨', phone: '158****5678', tier: 'silver', tierLabel: '银卡会员', points: 5200, totalSpent: 28800, stayCount: 8, joinDate: '2023-06-15', lastVisit: '2024-01-08', birthday: '12-12', avatar: '刘' },
  { id: 'M007', name: '孙浩然', phone: '159****9012', tier: 'normal', tierLabel: '普通会员', points: 1800, totalSpent: 9600, stayCount: 3, joinDate: '2023-10-01', lastVisit: '2023-12-25', birthday: '04-08', avatar: '孙' },
  { id: 'M008', name: '周婉婷', phone: '186****3456', tier: 'normal', tierLabel: '普通会员', points: 900, totalSpent: 4800, stayCount: 2, joinDate: '2023-11-20', lastVisit: '2023-12-15', birthday: '08-30', avatar: '周' },
];

const tierConfig = {
  platinum: { color: 'bg-gradient-to-r from-amber-600 to-amber-400', textColor: 'text-amber-600', badge: '👑', nextTier: null, discount: '8.5折', benefits: ['延迟退房至16:00', '免费升级套房', '行政酒廊', '双倍积分', '生日礼遇'] },
  gold: { color: 'bg-gradient-to-r from-yellow-500 to-yellow-300', textColor: 'text-yellow-600', badge: '🥇', nextTier: '铂金', discount: '9折', benefits: ['延迟退房至14:00', '免费早餐', '1.5倍积分', '生日礼遇'] },
  silver: { color: 'bg-gradient-to-r from-gray-400 to-gray-300', textColor: 'text-gray-500', badge: '🥈', nextTier: '金卡', discount: '9.5折', benefits: ['免费早餐', '积分累计', '生日礼遇'] },
  normal: { color: 'bg-gradient-to-r from-blue-400 to-blue-300', textColor: 'text-blue-500', badge: '🎖️', nextTier: '银卡', discount: '无', benefits: ['积分累计'] },
};

const tierThresholds = [
  { tier: 'platinum', label: '铂金会员', min: 25000, icon: '👑' },
  { tier: 'gold', label: '金卡会员', min: 10000, icon: '🥇' },
  { tier: 'silver', label: '银卡会员', min: 3000, icon: '🥈' },
  { tier: 'normal', label: '普通会员', min: 0, icon: '🎖️' },
];

export default function MemberCenterPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const filtered = members.filter((m) => {
    const matchTier = !selectedTier || m.tier === selectedTier;
    const matchSearch = !searchQuery || m.name.includes(searchQuery) || m.phone.includes(searchQuery);
    return matchTier && matchSearch;
  });

  const tierCounts = {
    platinum: members.filter((m) => m.tier === 'platinum').length,
    gold: members.filter((m) => m.tier === 'gold').length,
    silver: members.filter((m) => m.tier === 'silver').length,
    normal: members.filter((m) => m.tier === 'normal').length,
  };

  const totalPoints = members.reduce((s, m) => s + m.points, 0);
  const totalMembers = members.length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Crown className="w-6 h-6 text-amber-500" />
            会员中心
          </h1>
          <p className="text-sm text-muted-foreground mt-1">会员管理、积分体系、等级权益</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
          <Plus className="w-4 h-4" />
          新增会员
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-muted-foreground">总会员数</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalMembers}</div>
          <div className="text-xs text-emerald-500 mt-1">本月新增 +12</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-muted-foreground">累计积分</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalPoints.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground mt-1">可兑换价值 ¥{Math.floor(totalPoints / 100).toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-muted-foreground">会员消费占比</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">68.5%</div>
          <div className="text-xs text-emerald-500 mt-1">较上月 +3.2%</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-purple-500" />
            <span className="text-xs text-muted-foreground">复购率</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">82.3%</div>
          <div className="text-xs text-emerald-500 mt-1">会员复购率高于非会员</div>
        </div>
      </div>

      {/* Tier Distribution */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h3 className="text-sm font-medium text-foreground mb-4">会员等级分布</h3>
        <div className="flex items-center gap-6">
          {tierThresholds.map((t) => {
            const count = tierCounts[t.tier as keyof typeof tierCounts];
            const pct = Math.round((count / totalMembers) * 100);
            const config = tierConfig[t.tier as keyof typeof tierConfig];
            return (
              <div key={t.tier} className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">{t.icon} {t.label}</span>
                  <span className="text-sm font-semibold text-foreground tabular-nums">{count}人 ({pct}%)</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div className={cn('h-full rounded-full', config.color)} style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {t.tier === 'platinum' ? '累计消费≥5万 或 入住≥20晚' :
                   t.tier === 'gold' ? '累计消费≥2万 或 入住≥10晚' :
                   t.tier === 'silver' ? '累计消费≥5千 或 入住≥5晚' : '注册即为普通会员'}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索会员姓名或手机号..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedTier(null)}
            className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-colors', !selectedTier ? 'bg-[#D4A853] text-white' : 'bg-secondary text-muted-foreground hover:bg-secondary/80')}
          >
            全部
          </button>
          {tierThresholds.map((t) => (
            <button
              key={t.tier}
              onClick={() => setSelectedTier(selectedTier === t.tier ? null : t.tier)}
              className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-colors', selectedTier === t.tier ? 'bg-[#D4A853] text-white' : 'bg-secondary text-muted-foreground hover:bg-secondary/80')}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Member List */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary/30">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">会员</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">等级</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">积分</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">累计消费</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">入住次数</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">最近到访</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {filtered.map((member) => {
              const config = tierConfig[member.tier];
              return (
                <tr key={member.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium', config.color)}>
                        {member.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{member.name}</p>
                        <p className="text-xs text-muted-foreground">{member.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium', config.textColor, 'bg-secondary/50')}>
                      {config.badge} {member.tierLabel}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm font-medium text-foreground tabular-nums">{member.points.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-sm text-foreground tabular-nums">¥{member.totalSpent.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-sm text-foreground tabular-nums">{member.stayCount}次</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{member.lastVisit}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setSelectedMember(member)}
                      className="text-xs text-[#D4A853] hover:underline"
                    >
                      详情
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Member Detail Panel */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-end" onClick={() => setSelectedMember(null)}>
          <div className="w-96 h-full bg-card border-l border-border p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">会员详情</h3>
              <button onClick={() => setSelectedMember(null)} className="text-muted-foreground hover:text-foreground text-xl">&times;</button>
            </div>
            {(() => {
              const config = tierConfig[selectedMember.tier];
              return (
                <div className="space-y-6">
                  {/* Member Card */}
                  <div className={cn('rounded-xl p-5 text-white', config.color)}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">
                        {selectedMember.avatar}
                      </div>
                      <div>
                        <p className="text-lg font-bold">{selectedMember.name}</p>
                        <p className="text-sm opacity-80">{selectedMember.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs opacity-70">可用积分</p>
                        <p className="text-2xl font-bold tabular-nums">{selectedMember.points.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs opacity-70">{selectedMember.tierLabel}</p>
                        <p className="text-lg">{config.badge}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-secondary/30 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">累计消费</p>
                      <p className="text-lg font-semibold text-foreground tabular-nums">¥{selectedMember.totalSpent.toLocaleString()}</p>
                    </div>
                    <div className="bg-secondary/30 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">入住次数</p>
                      <p className="text-lg font-semibold text-foreground tabular-nums">{selectedMember.stayCount}次</p>
                    </div>
                    <div className="bg-secondary/30 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">入会时间</p>
                      <p className="text-sm font-medium text-foreground">{selectedMember.joinDate}</p>
                    </div>
                    <div className="bg-secondary/30 rounded-lg p-3">
                      <p className="text-xs text-muted-foreground">生日</p>
                      <p className="text-sm font-medium text-foreground">{selectedMember.birthday}</p>
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-medium text-foreground mb-3">当前权益</h4>
                    <div className="space-y-2">
                      {config.benefits.map((b) => (
                        <div key={b} className="flex items-center gap-2 text-sm text-foreground">
                          <Gift className="w-3.5 h-3.5 text-[#D4A853]" />
                          {b}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Next Tier */}
                  {config.nextTier && (
                    <div className="bg-secondary/30 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">升级至{config.nextTier}</h4>
                      <p className="text-xs text-muted-foreground">
                        {selectedMember.tier === 'normal' ? '累计消费满5千或入住5晚' :
                         selectedMember.tier === 'silver' ? '累计消费满2万或入住10晚' :
                         '累计消费满5万或入住20晚'}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-2">
                    <button className="w-full py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
                      调整积分
                    </button>
                    <button className="w-full py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                      发送优惠券
                    </button>
                    <button className="w-full py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors">
                      查看消费记录
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
