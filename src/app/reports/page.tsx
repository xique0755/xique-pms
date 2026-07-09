'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, FileText } from 'lucide-react';
import {
  generateRevenueData,
  type DailyRevenue,
} from '@/lib/mock-data';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

type ReportType = 'revenue' | 'occupancy' | 'channel' | 'shift';

const reportTabs: { key: ReportType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'revenue', label: '营收日报', icon: TrendingUp },
  { key: 'occupancy', label: '入住率报表', icon: BarChart3 },
  { key: 'channel', label: '渠道分析', icon: FileText },
  { key: 'shift', label: '交班报表', icon: Calendar },
];

const channelPieData = [
  { name: '直销', value: 28, color: '#D4A853' },
  { name: '携程', value: 32, color: '#3B82F6' },
  { name: '美团', value: 18, color: '#10B981' },
  { name: 'Booking', value: 12, color: '#8B5CF6' },
  { name: '上门散客', value: 10, color: '#F59E0B' },
];

const shiftData = [
  { id: 'S001', shift: '早班', operator: '张明', startTime: '07:00', endTime: '15:00', checkIn: 12, checkOut: 8, revenue: 28600, date: '2024-01-19' },
  { id: 'S002', shift: '中班', operator: '李华', startTime: '15:00', endTime: '23:00', checkIn: 8, checkOut: 5, revenue: 18400, date: '2024-01-19' },
  { id: 'S003', shift: '夜班', operator: '王芳', startTime: '23:00', endTime: '07:00', checkIn: 3, checkOut: 0, revenue: 5200, date: '2024-01-19' },
  { id: 'S004', shift: '早班', operator: '张明', startTime: '07:00', endTime: '15:00', checkIn: 15, checkOut: 10, revenue: 32100, date: '2024-01-18' },
  { id: 'S005', shift: '中班', operator: '赵磊', startTime: '15:00', endTime: '23:00', checkIn: 6, checkOut: 7, revenue: 15800, date: '2024-01-18' },
];

const occupancyData = [
  { date: '1/13', rate: 72, adr: 680 },
  { date: '1/14', rate: 68, adr: 650 },
  { date: '1/15', rate: 75, adr: 720 },
  { date: '1/16', rate: 80, adr: 780 },
  { date: '1/17', rate: 82, adr: 800 },
  { date: '1/18', rate: 78, adr: 760 },
  { date: '1/19', rate: 85, adr: 850 },
];

export default function ReportsPage() {
  const [mounted, setMounted] = useState(false);
  const [activeReport, setActiveReport] = useState<ReportType>('revenue');
  const [revenueData, setRevenueData] = useState<DailyRevenue[]>([]);

  useEffect(() => {
    setRevenueData(generateRevenueData());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">报表中心</h1>
          <p className="text-sm text-muted-foreground mt-1">全面的经营数据分析与报表</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm">
          <Download className="w-4 h-4" />
          导出报表
        </button>
      </div>

      {/* Report Type Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {reportTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveReport(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeReport === tab.key
                ? 'bg-[#D4A853] text-white'
                : 'bg-card border border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Revenue Report */}
      {activeReport === 'revenue' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SummaryCard label="今日营收" value="¥67,450" change="+8.2%" />
            <SummaryCard label="本周营收" value="¥438,200" change="+5.6%" />
            <SummaryCard label="本月营收" value="¥1,286,000" change="+12.3%" />
            <SummaryCard label="平均房价(ADR)" value="¥780" change="+3.1%" />
          </div>
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="text-base font-semibold text-foreground mb-4">近7日营收趋势</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }} />
                  <Bar dataKey="revenue" fill="#D4A853" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="text-base font-semibold text-foreground">营收明细</h3>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted/30 border-b border-border">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">日期</th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">营收</th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">入住率</th>
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">环比</th>
                </tr>
              </thead>
              <tbody>
                {revenueData.map((d, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-muted/20">
                    <td className="py-3 px-4 text-foreground">{d.date}</td>
                    <td className="py-3 px-4 font-medium text-foreground tabular-nums">¥{d.revenue.toLocaleString()}</td>
                    <td className="py-3 px-4 text-foreground tabular-nums">{d.occupancy}%</td>
                    <td className="py-3 px-4">
                      {i > 0 ? (
                        <span className={d.revenue > revenueData[i - 1].revenue ? 'text-emerald-500' : 'text-red-500'}>
                          {d.revenue > revenueData[i - 1].revenue ? '+' : ''}{((d.revenue - revenueData[i - 1].revenue) / revenueData[i - 1].revenue * 100).toFixed(1)}%
                        </span>
                      ) : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Occupancy Report */}
      {activeReport === 'occupancy' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <SummaryCard label="今日入住率" value="85%" change="+3.2%" />
            <SummaryCard label="本周平均" value="77.1%" change="+2.8%" />
            <SummaryCard label="本月平均" value="74.5%" change="+5.1%" />
            <SummaryCard label="RevPAR" value="¥663" change="+6.7%" />
          </div>
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="text-base font-semibold text-foreground mb-4">入住率趋势</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={occupancyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} />
                  <YAxis yAxisId="left" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} domain={[50, 100]} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '12px' }} />
                  <Line yAxisId="left" type="monotone" dataKey="rate" stroke="#D4A853" strokeWidth={2} name="入住率(%)" dot={{ fill: '#D4A853', r: 4 }} />
                  <Line yAxisId="right" type="monotone" dataKey="adr" stroke="#3B82F6" strokeWidth={2} name="ADR(元)" dot={{ fill: '#3B82F6', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Channel Analysis */}
      {activeReport === 'channel' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card rounded-xl border border-border p-5">
              <h3 className="text-base font-semibold text-foreground mb-4">渠道占比</h3>
              <div className="h-[280px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={channelPieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                      {channelPieData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-5">
              <h3 className="text-base font-semibold text-foreground mb-4">渠道明细</h3>
              <div className="space-y-3">
                {channelPieData.map((ch) => (
                  <div key={ch.name} className="flex items-center justify-between py-2 border-b border-border/50">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: ch.color }} />
                      <span className="text-sm text-foreground">{ch.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-medium text-foreground tabular-nums">{ch.value}%</span>
                      <span className="text-xs text-muted-foreground ml-2">¥{Math.round(67450 * ch.value / 100).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shift Report */}
      {activeReport === 'shift' && (
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="text-base font-semibold text-foreground">交班记录</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/30 border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">班次</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">操作员</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">时间段</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">入住</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">退房</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">营收</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">日期</th>
              </tr>
            </thead>
            <tbody>
              {shiftData.map((s) => (
                <tr key={s.id} className="border-b border-border/50 hover:bg-muted/20">
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      s.shift === '早班' ? 'bg-amber-100 text-amber-700' : s.shift === '中班' ? 'bg-blue-100 text-blue-700' : 'bg-violet-100 text-violet-700'
                    }`}>{s.shift}</span>
                  </td>
                  <td className="py-3 px-4 text-foreground">{s.operator}</td>
                  <td className="py-3 px-4 text-muted-foreground">{s.startTime} - {s.endTime}</td>
                  <td className="py-3 px-4 text-foreground tabular-nums">{s.checkIn}</td>
                  <td className="py-3 px-4 text-foreground tabular-nums">{s.checkOut}</td>
                  <td className="py-3 px-4 font-medium text-foreground tabular-nums">¥{s.revenue.toLocaleString()}</td>
                  <td className="py-3 px-4 text-muted-foreground">{s.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, change }: { label: string; value: string; change: string }) {
  const isPositive = change.startsWith('+');
  return (
    <div className="bg-card rounded-xl border border-border p-4">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-xl font-bold text-foreground mt-1 tabular-nums">{value}</div>
      <div className={`text-xs mt-1 ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>{change} 较上期</div>
    </div>
  );
}
