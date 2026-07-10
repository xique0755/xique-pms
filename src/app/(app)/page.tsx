'use client';

import { useEffect, useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  BedDouble,
  Users,
  DollarSign,
  CalendarCheck,
  ArrowUpRight,
  Sparkles,
  Clock,
  AlertCircle,
  ArrowRightLeft,
  LogIn,
  LogOut,
  BarChart3,
} from 'lucide-react';
import Link from 'next/link';
import {
  generateRooms,
  generateReservations,
  generateRevenueData,
  sourceMap,
  type Room,
  type Reservation,
  type DailyRevenue,
} from '@/lib/mock-data';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
} from 'recharts';

export default function DashboardPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [revenueData, setRevenueData] = useState<DailyRevenue[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setRooms(generateRooms());
    setReservations(generateReservations());
    setRevenueData(generateRevenueData());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
  const availableRooms = rooms.filter((r) => r.status === 'available').length;
  const cleaningRooms = rooms.filter((r) => r.status === 'cleaning').length;
  const occupancyRate = Math.round((occupiedRooms / totalRooms) * 100);
  const todayRevenue = revenueData[revenueData.length - 1]?.revenue || 0;
  const yesterdayRevenue = revenueData[revenueData.length - 2]?.revenue || 0;
  const revenueChange = yesterdayRevenue > 0 ? ((todayRevenue - yesterdayRevenue) / yesterdayRevenue) * 100 : 0;

  const todayStr = new Date().toISOString().split('T')[0];
  const todayCheckIns = reservations.filter((r) => r.status === 'confirmed' && r.checkIn === todayStr).length;
  const todayCheckOuts = rooms.filter((r) => r.status === 'occupied' && r.checkOut === todayStr).length;

  const recentReservations = reservations.slice(0, 8);

  // Room status distribution
  const statusDistribution = [
    { name: '已入住', value: occupiedRooms, color: '#10B981' },
    { name: '空闲可售', value: availableRooms, color: '#3B82F6' },
    { name: '待清洁', value: cleaningRooms, color: '#F59E0B' },
    { name: '维修中', value: rooms.filter((r) => r.status === 'maintenance').length, color: '#EF4444' },
    { name: '已预订', value: rooms.filter((r) => r.status === 'reserved').length, color: '#8B5CF6' },
  ];

  // Today's schedule events
  const scheduleEvents = [
    ...rooms
      .filter((r) => r.status === 'reserved' && r.checkIn === todayStr)
      .map((r) => ({ type: 'checkin' as const, time: '14:00', room: r.number, guest: r.guest || '待定', typeName: r.typeName })),
    ...rooms
      .filter((r) => r.status === 'occupied' && r.checkOut === todayStr)
      .map((r) => ({ type: 'checkout' as const, time: '12:00', room: r.number, guest: r.guest || '', typeName: r.typeName })),
  ].sort((a, b) => a.time.localeCompare(b.time)).slice(0, 6);

  // Channel revenue mock data
  const channelData = [
    { name: '直销', value: Math.round(todayRevenue * 0.28), color: '#D4A853' },
    { name: '携程', value: Math.round(todayRevenue * 0.32), color: '#3B82F6' },
    { name: '美团', value: Math.round(todayRevenue * 0.18), color: '#10B981' },
    { name: 'Booking', value: Math.round(todayRevenue * 0.12), color: '#8B5CF6' },
    { name: '上门散客', value: Math.round(todayRevenue * 0.1), color: '#F59E0B' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#1A1F2E' }}>运营总览</h1>
          <p className="text-sm mt-1" style={{ color: '#6B7280' }}>实时掌握酒店运营全貌</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/data-screen" className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg transition-colors" style={{ color: '#D4A853', background: 'rgba(212, 168, 83, 0.08)', border: '1px solid rgba(212, 168, 83, 0.15)' }}>
            <BarChart3 className="w-3.5 h-3.5" />
            <span>数据大屏</span>
          </Link>
          <div className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg" style={{ color: '#6B7280', background: '#FFFFFF', border: '1px solid rgba(0, 0, 0, 0.06)', boxShadow: '0 1px 2px rgba(0,0,0,0.03)' }}>
            <Clock className="w-3.5 h-3.5" />
            <span>更新于 {new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="animate-fade-in stagger-1">
          <StatCard
            title="今日入住率"
            value={`${occupancyRate}%`}
            subtitle={`${occupiedRooms}/${totalRooms} 间`}
            icon={BedDouble}
            trend={occupancyRate > 70 ? 'up' : 'down'}
            trendValue={`${Math.abs(occupancyRate - 70)}%`}
            accentColor="#D4A853"
            sparkData={revenueData.map((d) => d.occupancy)}
          />
        </div>
        <div className="animate-fade-in stagger-2">
          <StatCard
            title="今日营收"
            value={`¥${todayRevenue.toLocaleString()}`}
            subtitle="较昨日"
            icon={DollarSign}
            trend={revenueChange >= 0 ? 'up' : 'down'}
            trendValue={`${Math.abs(revenueChange).toFixed(1)}%`}
            accentColor="#10B981"
            sparkData={revenueData.map((d) => d.revenue / 1000)}
          />
        </div>
        <div className="animate-fade-in stagger-3">
          <StatCard
            title="今日入住"
            value={String(todayCheckIns)}
            subtitle={`退房 ${todayCheckOuts} 间`}
            icon={ArrowRightLeft}
            trend="up"
            trendValue="+3"
            accentColor="#3B82F6"
          />
        </div>
        <div className="animate-fade-in stagger-4">
          <StatCard
            title="待处理事项"
            value={String(cleaningRooms + rooms.filter((r) => r.status === 'maintenance').length)}
            subtitle={`${cleaningRooms} 间待清洁`}
            icon={AlertCircle}
            trend="neutral"
            trendValue=""
            accentColor="#F59E0B"
          />
        </div>
      </div>

      {/* Charts Row - Revenue + Occupancy Combined */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-xl p-5" style={{ background: '#FFFFFF', border: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.02)' }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold" style={{ color: '#1A1F2E' }}>营收与入住率趋势</h2>
              <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>近7日数据</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#D4A853] rounded-full" />
                营收(元)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#3B82F6] rounded-full" />
                入住率(%)
              </span>
            </div>
          </div>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4A853" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#D4A853" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={50} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} axisLine={false} tickLine={false} width={35} domain={[50, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                  formatter={(value: number, name: string) => [
                    name === 'revenue' ? `¥${value.toLocaleString()}` : `${value}%`,
                    name === 'revenue' ? '营收' : '入住率',
                  ]}
                />
                <Bar yAxisId="left" dataKey="revenue" fill="url(#revenueGradient)" stroke="#D4A853" strokeWidth={1} radius={[4, 4, 0, 0]} barSize={32} />
                <Line yAxisId="right" type="monotone" dataKey="occupancy" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6', r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Channel Revenue */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="text-base font-semibold text-foreground mb-1">渠道营收分布</h2>
          <p className="text-xs text-muted-foreground mb-4">今日各渠道贡献</p>
          <div className="space-y-3">
            {channelData.map((ch) => (
              <div key={ch.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{ch.name}</span>
                  <span className="font-medium text-foreground tabular-nums">¥{ch.value.toLocaleString()}</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${(ch.value / todayRevenue) * 100}%`, backgroundColor: ch.color }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
              {channelData.map((ch) => (
                <div
                  key={ch.name}
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${(ch.value / todayRevenue) * 100}%`, backgroundColor: ch.color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row - Room Status + Today's Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Room Status Distribution */}
        <div className="bg-card rounded-xl border border-border p-5">
          <h2 className="text-base font-semibold text-foreground mb-4">房态分布</h2>
          <div className="space-y-3">
            {statusDistribution.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-foreground flex-1">{item.name}</span>
                <span className="text-sm font-medium text-foreground tabular-nums">{item.value}</span>
                <span className="text-xs text-muted-foreground tabular-nums w-10 text-right">
                  {Math.round((item.value / totalRooms) * 100)}%
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
              {statusDistribution.map((item) => (
                <div
                  key={item.name}
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(item.value / totalRooms) * 100}%`,
                    backgroundColor: item.color,
                  }}
                />
              ))}
            </div>
          </div>
          <a href="/rooms" className="mt-4 text-xs text-[#D4A853] hover:underline inline-flex items-center gap-1">
            查看房态详情 <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-foreground">今日动态</h2>
              <p className="text-xs text-muted-foreground mt-0.5">入住/退房安排</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5">
                <LogIn className="w-3.5 h-3.5 text-emerald-500" />
                入住 {todayCheckIns}
              </span>
              <span className="flex items-center gap-1.5">
                <LogOut className="w-3.5 h-3.5 text-blue-500" />
                退房 {todayCheckOuts}
              </span>
            </div>
          </div>
          {scheduleEvents.length > 0 ? (
            <div className="space-y-2">
              {scheduleEvents.map((event, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${event.type === 'checkin' ? 'bg-emerald-50' : 'bg-blue-50'}`}>
                    {event.type === 'checkin' ? (
                      <LogIn className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <LogOut className="w-4 h-4 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{event.guest}</span>
                      <span className="text-xs text-muted-foreground">{event.typeName}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">房间 {event.room}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-xs font-medium ${event.type === 'checkin' ? 'text-emerald-600' : 'text-blue-600'}`}>
                      {event.time}
                    </span>
                    <div className="text-[10px] text-muted-foreground">
                      {event.type === 'checkin' ? '预计到达' : '预计退房'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
              <CalendarCheck className="w-8 h-8 mb-2 opacity-30" />
              <p className="text-sm">今日暂无入住/退房安排</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row - Recent Reservations + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">最新预订</h2>
            <a href="/reservations" className="text-xs text-[#D4A853] hover:underline flex items-center gap-1">
              查看全部 <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">订单号</th>
                  <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">宾客</th>
                  <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">房型</th>
                  <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">入住/退房</th>
                  <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">来源</th>
                  <th className="text-left py-2.5 px-2 text-muted-foreground font-medium">状态</th>
                </tr>
              </thead>
              <tbody>
                {recentReservations.map((res) => (
                  <tr key={res.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-2.5 px-2 font-mono text-xs text-muted-foreground">{res.id}</td>
                    <td className="py-2.5 px-2 font-medium text-foreground">{res.guestName}</td>
                    <td className="py-2.5 px-2 text-foreground">{res.roomType}</td>
                    <td className="py-2.5 px-2 text-muted-foreground text-xs">
                      {res.checkIn} ~ {res.checkOut}
                    </td>
                    <td className="py-2.5 px-2 text-muted-foreground">{sourceMap[res.source]}</td>
                    <td className="py-2.5 px-2">
                      <StatusBadge status={res.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions & AI Insights */}
        <div className="space-y-4">
          <div className="bg-card rounded-xl border border-border p-5">
            <h2 className="text-base font-semibold text-foreground mb-3">快捷操作</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '快速入住', icon: LogIn, href: '/rooms' },
                { label: '房态查看', icon: BedDouble, href: '/rooms' },
                { label: '新建预订', icon: CalendarCheck, href: '/reservations' },
                { label: 'AI 分析', icon: Sparkles, href: '/ai-assistant' },
              ].map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg border border-border hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-all duration-200 group"
                >
                  <action.icon className="w-5 h-5 text-muted-foreground group-hover:text-[#D4A853] transition-colors" />
                  <span className="text-xs text-foreground">{action.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl p-5 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #0F1420 0%, #1A1F2E 50%, #1E293B 100%)',
              border: '1px solid rgba(212, 168, 83, 0.2)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
            }}
          >
            {/* Ambient glow */}
            <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212, 168, 83, 0.1) 0%, transparent 70%)' }} />
            <div className="flex items-center gap-2 mb-3 relative z-10">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #D4A853 0%, #E8C87A 100%)', boxShadow: '0 0 12px rgba(212, 168, 83, 0.4)' }}>
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <h2 className="text-sm font-semibold text-white">AI 智能洞察</h2>
            </div>
            <div className="space-y-2.5">
              <p className="text-xs text-white/70 leading-relaxed">
                今日入住率 <span className="text-[#D4A853] font-medium">{occupancyRate}%</span>，
                {occupancyRate > 75 ? '高于' : '低于'}同期平均水平。建议关注携程渠道转化率优化。
              </p>
              <p className="text-xs text-white/70 leading-relaxed">
                预计下午有 <span className="text-[#D4A853] font-medium">{cleaningRooms}</span> 间房完成清洁释放，可接受walk-in客人。
              </p>
              <p className="text-xs text-white/70 leading-relaxed">
                周末预订量较上周增长 <span className="text-[#D4A853] font-medium">12%</span>，建议提前调配人手。
              </p>
              <a href="/ai-assistant" className="text-xs text-[#D4A853] hover:underline mt-2 inline-flex items-center gap-1">
                查看更多洞察 <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  accentColor,
  sparkData,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  accentColor: string;
  sparkData?: number[];
}) {
  return (
    <div
      className="rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: '#FFFFFF',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.02)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.08), 0 8px 32px rgba(0, 0, 0, 0.04)';
        e.currentTarget.style.borderColor = `${accentColor}30`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.02)';
        e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.05)';
      }}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs" style={{ color: '#6B7280' }}>{title}</span>
          <span className="text-2xl font-bold tabular-nums" style={{ color: '#1A1F2E' }}>{value}</span>
          <span className="text-xs" style={{ color: '#9CA3AF' }}>{subtitle}</span>
        </div>
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${accentColor}15 0%, ${accentColor}08 100%)`,
            border: `1px solid ${accentColor}20`,
          }}
        >
          <Icon className="w-5 h-5" style={{ color: accentColor }} />
        </div>
      </div>
      {sparkData && sparkData.length > 0 && (
        <div className="mt-3 h-8">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparkData.map((v, i) => ({ v, i }))}>
              <defs>
                <linearGradient id={`spark-${title}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={accentColor} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke={accentColor} strokeWidth={1.5} fill={`url(#spark-${title})`} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
      {trend !== 'neutral' && sparkData === undefined && (
        <div className="flex items-center gap-1 mt-3">
          {trend === 'up' ? (
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-red-500" />
          )}
          <span className={`text-xs font-medium ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
            {trendValue}
          </span>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusStyles: Record<string, string> = {
    confirmed: 'bg-blue-100 text-blue-700',
    pending: 'bg-amber-100 text-amber-700',
    'checked-in': 'bg-emerald-100 text-emerald-700',
    'checked-out': 'bg-gray-100 text-gray-600',
    cancelled: 'bg-red-100 text-red-700',
  };
  const labels: Record<string, string> = {
    confirmed: '已确认',
    pending: '待确认',
    'checked-in': '已入住',
    'checked-out': '已退房',
    cancelled: '已取消',
  };

  return (
    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusStyles[status] || 'bg-gray-100 text-gray-600'}`}>
      {labels[status] || status}
    </span>
  );
}
