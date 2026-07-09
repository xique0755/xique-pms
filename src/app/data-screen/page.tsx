'use client';

import { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Maximize2, Minimize2, Wifi, Shield, Clock } from 'lucide-react';
import Link from 'next/link';

export default function DataScreenPage() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [liveRevenue, setLiveRevenue] = useState(128560);
  const [liveOccupancy, setLiveOccupancy] = useState(82.5);
  const [liveGuests, setLiveGuests] = useState(148);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveRevenue((prev) => prev + Math.floor(Math.random() * 200 - 50));
      setLiveOccupancy((prev) => {
        const delta = (Math.random() - 0.45) * 0.3;
        return Math.min(100, Math.max(60, prev + delta));
      });
      setLiveGuests((prev) => {
        const delta = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        return Math.max(100, Math.min(175, prev + delta));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  const kpis = [
    { label: '今日营收', value: `¥${liveRevenue.toLocaleString()}`, change: '+15.3%', up: true, accent: 'from-amber-500/20 to-amber-500/5' },
    { label: '入住率', value: `${liveOccupancy.toFixed(1)}%`, change: '+3.2%', up: true, accent: 'from-emerald-500/20 to-emerald-500/5' },
    { label: 'RevPAR', value: '¥512', change: '+8.7%', up: true, accent: 'from-blue-500/20 to-blue-500/5' },
    { label: 'ADR', value: '¥620', change: '-2.1%', up: false, accent: 'from-violet-500/20 to-violet-500/5' },
    { label: '在住房间', value: `${liveGuests}`, change: '', up: true, accent: 'from-cyan-500/20 to-cyan-500/5' },
    { label: '今日到店', value: '36', change: '+5', up: true, accent: 'from-rose-500/20 to-rose-500/5' },
  ];

  const revenueByHour = [
    { hour: '06', value: 2 }, { hour: '07', value: 5 }, { hour: '08', value: 12 },
    { hour: '09', value: 28 }, { hour: '10', value: 35 }, { hour: '11', value: 42 },
    { hour: '12', value: 38 }, { hour: '13', value: 25 }, { hour: '14', value: 48 },
    { hour: '15', value: 55 }, { hour: '16', value: 62 }, { hour: '17', value: 78 },
    { hour: '18', value: 85 }, { hour: '19', value: 72 }, { hour: '20', value: 58 },
    { hour: '21', value: 45 }, { hour: '22', value: 30 }, { hour: '23', value: 15 },
  ];

  const maxRevenue = Math.max(...revenueByHour.map((h) => h.value));

  const channelData = [
    { name: '直销小程序', value: 35, amount: '¥45,000', color: 'bg-emerald-500' },
    { name: '携程', value: 25, amount: '¥32,140', color: 'bg-blue-500' },
    { name: '美团', value: 18, amount: '¥23,140', color: 'bg-amber-500' },
    { name: '企业协议', value: 12, amount: '¥15,430', color: 'bg-violet-500' },
    { name: '散客', value: 7, amount: '¥8,990', color: 'bg-slate-400' },
    { name: '其他', value: 3, amount: '¥3,860', color: 'bg-slate-500' },
  ];

  const roomStatusData = [
    { label: '已入住', value: 148, color: '#10b981', pct: 82.2 },
    { label: '空闲可售', value: 18, color: '#3b82f6', pct: 10.0 },
    { label: '已预订', value: 8, color: '#8b5cf6', pct: 4.4 },
    { label: '待清洁', value: 4, color: '#f59e0b', pct: 2.2 },
    { label: '维修中', value: 2, color: '#ef4444', pct: 1.1 },
  ];

  const topGuests = [
    { name: '华为技术', nights: 12, amount: '¥54,960' },
    { name: '携程商旅', nights: 8, amount: '¥42,240' },
    { name: '阿里巴巴', nights: 6, amount: '¥31,680' },
    { name: '腾讯科技', nights: 5, amount: '¥26,400' },
    { name: '字节跳动', nights: 4, amount: '¥21,120' },
  ];

  const weekRevenue = [
    { day: '周一', value: 98 }, { day: '周二', value: 85 }, { day: '周三', value: 92 },
    { day: '周四', value: 105 }, { day: '周五', value: 118 }, { day: '周六', value: 128 },
    { day: '周日', value: 95 },
  ];
  const maxWeekRevenue = Math.max(...weekRevenue.map((d) => d.value));

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#060a14] text-white relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col p-4 lg:p-5 gap-4">
        {/* Header */}
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-amber-600 flex items-center justify-center text-sm font-bold">
                喜
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-wide bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
                  喜雀AIPMS 运营数据大屏
                </h1>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-emerald-400 font-medium">LIVE</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-4 text-[10px] text-white/40">
              <span className="flex items-center gap-1"><Wifi className="h-3 w-3" /> 已连接</span>
              <span className="flex items-center gap-1"><Shield className="h-3 w-3" /> 安全</span>
            </div>
            <div className="text-right">
              <p className="text-xl font-mono font-bold tabular-nums tracking-wider">
                {currentTime.toLocaleTimeString('zh-CN', { hour12: false })}
              </p>
              <p className="text-[10px] text-white/40">
                {currentTime.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' })}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={toggleFullscreen}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                title={isFullscreen ? '退出全屏' : '全屏模式'}
              >
                {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
              <Link
                href="/"
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                title="返回系统"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 shrink-0">
          {kpis.map((kpi) => (
            <div key={kpi.label} className={`relative overflow-hidden rounded-xl p-3.5 bg-gradient-to-br ${kpi.accent} border border-white/[0.06] backdrop-blur-sm`}>
              <div className="absolute top-0 right-0 w-16 h-16 bg-white/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
              <p className="text-[10px] text-white/40 uppercase tracking-wider">{kpi.label}</p>
              <p className="text-xl lg:text-2xl font-bold mt-1 tabular-nums tracking-tight">{kpi.value}</p>
              {kpi.change && (
                <p className={`text-[10px] font-medium mt-0.5 flex items-center gap-0.5 ${kpi.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {kpi.up ? <ArrowUpRight className="h-2.5 w-2.5" /> : <ArrowDownRight className="h-2.5 w-2.5" />}
                  {kpi.change} vs 昨日
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Main Content - 2 rows */}
        <div className="flex-1 grid grid-rows-2 gap-3 min-h-0">
          {/* Top Row */}
          <div className="grid grid-cols-12 gap-3 min-h-0">
            {/* Revenue Chart */}
            <div className="col-span-5 bg-white/[0.03] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06] flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-white/70">今日营收趋势</h3>
                <span className="text-[10px] text-white/30 flex items-center gap-1"><Clock className="h-3 w-3" /> 按小时</span>
              </div>
              <div className="flex-1 flex items-end gap-[3px] min-h-0">
                {revenueByHour.map((h) => {
                  const height = (h.value / maxRevenue) * 100;
                  const currentHour = currentTime.getHours();
                  const hourNum = parseInt(h.hour);
                  const isCurrent = hourNum === currentHour;
                  const isPast = hourNum < currentHour;
                  return (
                    <div key={h.hour} className="flex-1 flex flex-col items-center gap-0.5">
                      <div className="w-full relative flex-1">
                        <div
                          className={`absolute bottom-0 w-full rounded-t transition-all duration-500 ${
                            isCurrent
                              ? 'bg-gradient-to-t from-primary to-primary/60 shadow-[0_0_8px_rgba(212,168,83,0.3)]'
                              : isPast
                              ? 'bg-gradient-to-t from-primary/60 to-primary/20'
                              : 'bg-white/[0.06]'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className={`text-[8px] ${isCurrent ? 'text-primary font-bold' : 'text-white/20'}`}>{h.hour}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Room Status Donut */}
            <div className="col-span-3 bg-white/[0.03] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06] flex flex-col">
              <h3 className="text-xs font-semibold text-white/70 mb-3">房态总览</h3>
              <div className="flex-1 flex items-center justify-center">
                <div className="relative">
                  {/* SVG Donut */}
                  <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
                    {(() => {
                      const total = roomStatusData.reduce((s, d) => s + d.value, 0);
                      let offset = 0;
                      return roomStatusData.map((item) => {
                        const pct = item.value / total;
                        const circumference = 2 * Math.PI * 48;
                        const dashLen = pct * circumference;
                        const dashOffset = -offset * circumference;
                        offset += pct;
                        return (
                          <circle
                            key={item.label}
                            cx="60" cy="60" r="48"
                            fill="none"
                            stroke={item.color}
                            strokeWidth="12"
                            strokeDasharray={`${dashLen} ${circumference - dashLen}`}
                            strokeDashoffset={dashOffset}
                            className="transition-all duration-700"
                          />
                        );
                      });
                    })()}
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold tabular-nums">180</span>
                    <span className="text-[9px] text-white/40">总房间</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1 mt-2">
                {roomStatusData.map((item) => (
                  <div key={item.label} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[10px] text-white/50 truncate">{item.label}</span>
                    <span className="text-[10px] font-medium text-white/70 ml-auto tabular-nums">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Week Revenue */}
            <div className="col-span-4 bg-white/[0.03] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06] flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-white/70">本周营收对比</h3>
                <span className="text-[10px] text-emerald-400 flex items-center gap-0.5"><TrendingUp className="h-3 w-3" /> +12.3%</span>
              </div>
              <div className="flex-1 flex items-end gap-2 min-h-0">
                {weekRevenue.map((d, i) => {
                  const height = (d.value / maxWeekRevenue) * 100;
                  const isToday = i === new Date().getDay() - 1;
                  return (
                    <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[9px] text-white/50 tabular-nums">{d.value}k</span>
                      <div className="w-full relative" style={{ height: '80%' }}>
                        <div
                          className={`absolute bottom-0 w-full rounded-t transition-all duration-500 ${
                            isToday
                              ? 'bg-gradient-to-t from-primary to-primary/50'
                              : 'bg-gradient-to-t from-blue-500/40 to-blue-500/10'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className={`text-[9px] ${isToday ? 'text-primary font-bold' : 'text-white/30'}`}>{d.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-12 gap-3 min-h-0">
            {/* Channel Distribution */}
            <div className="col-span-4 bg-white/[0.03] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06] flex flex-col">
              <h3 className="text-xs font-semibold text-white/70 mb-3">渠道营收占比</h3>
              <div className="flex-1 space-y-2 flex flex-col justify-center">
                {channelData.map((ch) => (
                  <div key={ch.name} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${ch.color} shrink-0`} />
                    <span className="text-[10px] text-white/50 w-14 truncate">{ch.name}</span>
                    <div className="flex-1 bg-white/[0.04] rounded-full h-2.5 overflow-hidden">
                      <div className={`h-full rounded-full ${ch.color} transition-all duration-700`} style={{ width: `${ch.value}%` }} />
                    </div>
                    <span className="text-[10px] text-white/30 w-6 text-right">{ch.value}%</span>
                    <span className="text-[10px] font-medium text-white/60 w-14 text-right tabular-nums">{ch.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Corporate Guests */}
            <div className="col-span-4 bg-white/[0.03] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06] flex flex-col">
              <h3 className="text-xs font-semibold text-white/70 mb-3">TOP 企业客户（本月）</h3>
              <div className="flex-1 space-y-1.5 flex flex-col justify-center">
                {topGuests.map((guest, i) => (
                  <div key={guest.name} className="flex items-center gap-2 py-1">
                    <span className={`h-5 w-5 rounded text-[10px] font-bold flex items-center justify-center shrink-0 ${
                      i === 0 ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white' :
                      i === 1 ? 'bg-gradient-to-br from-slate-300 to-slate-400 text-white' :
                      i === 2 ? 'bg-gradient-to-br from-amber-700 to-amber-800 text-white' :
                      'bg-white/5 text-white/30'
                    }`}>
                      {i + 1}
                    </span>
                    <span className="text-[11px] text-white/60 flex-1 truncate">{guest.name}</span>
                    <span className="text-[10px] text-white/30 tabular-nums">{guest.nights}间夜</span>
                    <span className="text-[10px] font-medium text-white/70 tabular-nums">{guest.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights */}
            <div className="col-span-4 bg-white/[0.03] backdrop-blur-sm rounded-xl p-4 border border-white/[0.06] flex flex-col">
              <h3 className="text-xs font-semibold text-white/70 mb-3 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                AI 实时洞察
              </h3>
              <div className="flex-1 space-y-2 flex flex-col justify-center">
                {[
                  { type: 'success', text: '今日营收已超额完成目标 128%，表现优异', icon: '🎯' },
                  { type: 'warning', text: '明日预测入住率95%，建议上调豪华房型价格', icon: '📈' },
                  { type: 'info', text: '携程渠道本周转化率下降3%，建议检查价格竞争力', icon: '💡' },
                  { type: 'success', text: '直销占比持续上升，本月节省佣金约¥3.6万', icon: '💰' },
                ].map((item, i) => (
                  <div key={i} className={`p-2.5 rounded-lg text-[11px] flex items-start gap-2 ${
                    item.type === 'success' ? 'bg-emerald-500/[0.08] text-emerald-300/90 border border-emerald-500/10' :
                    item.type === 'warning' ? 'bg-amber-500/[0.08] text-amber-300/90 border border-amber-500/10' :
                    'bg-blue-500/[0.08] text-blue-300/90 border border-blue-500/10'
                  }`}>
                    <span className="shrink-0">{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between shrink-0 text-[9px] text-white/20 px-1">
          <span>喜雀AIPMS v2.0 | 数据每3秒自动刷新</span>
          <span>Powered by AI</span>
        </div>
      </div>
    </div>
  );
}
