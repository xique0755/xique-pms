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
} from 'lucide-react';
import {
  generateRooms,
  generateReservations,
  generateRevenueData,
  roomStatusMap,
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
  BarChart,
  Bar,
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

  const todayCheckIns = reservations.filter((r) => r.status === 'confirmed' && r.checkIn === new Date().toISOString().split('T')[0]).length;
  const todayCheckOuts = reservations.filter((r) => r.status === 'checked-in').length;

  const recentReservations = reservations.slice(0, 8);

  // Room status distribution for chart
  const statusDistribution = [
    { name: '已入住', value: occupiedRooms, color: '#10B981' },
    { name: '空闲可售', value: availableRooms, color: '#3B82F6' },
    { name: '待清洁', value: cleaningRooms, color: '#F59E0B' },
    { name: '维修中', value: rooms.filter((r) => r.status === 'maintenance').length, color: '#EF4444' },
    { name: '已预订', value: rooms.filter((r) => r.status === 'reserved').length, color: '#8B5CF6' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">运营总览</h1>
          <p className="text-sm text-muted-foreground mt-1">实时掌握酒店运营全貌</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>最后更新：{new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="今日入住率"
          value={`${occupancyRate}%`}
          subtitle={`${occupiedRooms}/${totalRooms} 间`}
          icon={BedDouble}
          trend={occupancyRate > 70 ? 'up' : 'down'}
          trendValue={`${Math.abs(occupancyRate - 70)}%`}
          accentColor="#D4A853"
        />
        <StatCard
          title="今日营收"
          value={`¥${todayRevenue.toLocaleString()}`}
          subtitle="较昨日"
          icon={DollarSign}
          trend={revenueChange >= 0 ? 'up' : 'down'}
          trendValue={`${Math.abs(revenueChange).toFixed(1)}%`}
          accentColor="#10B981"
        />
        <StatCard
          title="今日入住"
          value={String(todayCheckIns)}
          subtitle="间客房"
          icon={CalendarCheck}
          trend="up"
          trendValue="+3"
          accentColor="#3B82F6"
        />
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Trend */}
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-foreground">近7日营收趋势</h2>
            <span className="text-xs text-muted-foreground">单位：元</span>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4A853" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#D4A853" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#D4A853"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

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
            <div className="flex h-2 rounded-full overflow-hidden gap-0.5">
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
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent Reservations */}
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
                { label: '快速入住', icon: CalendarCheck, href: '/rooms' },
                { label: '房态查看', icon: BedDouble, href: '/rooms' },
                { label: '新建预订', icon: Users, href: '/reservations' },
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

          <div className="bg-gradient-to-br from-[#1A1F2E] to-[#2A2F3E] rounded-xl border border-[#D4A853]/20 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#D4A853]" />
              <h2 className="text-sm font-semibold text-white">AI 智能洞察</h2>
            </div>
            <div className="space-y-2.5">
              <p className="text-xs text-white/70 leading-relaxed">
                今日入住率 <span className="text-[#D4A853] font-medium">{occupancyRate}%</span>，
                {occupancyRate > 75 ? '高于' : '低于'}同期平均水平。
              </p>
              <p className="text-xs text-white/70 leading-relaxed">
                建议关注 <span className="text-[#D4A853] font-medium">{cleaningRooms}</span> 间待清洁房间，预计午后可全部就绪。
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
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  accentColor: string;
}) {
  return (
    <div className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">{title}</span>
          <span className="text-2xl font-bold text-foreground tabular-nums">{value}</span>
          <span className="text-xs text-muted-foreground">{subtitle}</span>
        </div>
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${accentColor}15` }}>
          <Icon className="w-5 h-5" style={{ color: accentColor }} />
        </div>
      </div>
      {trend !== 'neutral' && (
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
