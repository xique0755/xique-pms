'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, DoorOpen, BarChart3, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function DataScreenPage() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const kpis = [
    { label: '今日营收', value: '¥128,560', change: '+15.3%', up: true },
    { label: '入住率', value: '82.5%', change: '+3.2%', up: true },
    { label: 'RevPAR', value: '¥512', change: '+8.7%', up: true },
    { label: 'ADR', value: '¥620', change: '-2.1%', up: false },
    { label: '在住房间', value: '148', change: '', up: true },
    { label: '今日到店', value: '36', change: '', up: true },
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
    { name: '其他', value: 3, amount: '¥3,860', color: 'bg-slate-300' },
  ];

  const roomStatusData = [
    { label: '已入住', value: 148, color: 'bg-emerald-500', pct: 82.5 },
    { label: '空闲可售', value: 18, color: 'bg-blue-500', pct: 10 },
    { label: '已预订', value: 8, color: 'bg-violet-500', pct: 4.5 },
    { label: '待清洁', value: 4, color: 'bg-amber-500', pct: 2.2 },
    { label: '维修中', value: 2, color: 'bg-rose-500', pct: 1.1 },
  ];

  const topGuests = [
    { name: '华为技术', nights: 12, amount: '¥54,960' },
    { name: '携程商旅', nights: 8, amount: '¥42,240' },
    { name: '阿里巴巴', nights: 6, amount: '¥31,680' },
    { name: '腾讯科技', nights: 5, amount: '¥26,400' },
    { name: '字节跳动', nights: 4, amount: '¥21,120' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-wide">喜雀AIPMS 运营数据大屏</h1>
          <p className="text-sm text-white/50 mt-0.5">实时经营数据概览</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-mono font-bold tabular-nums">
            {currentTime.toLocaleTimeString('zh-CN', { hour12: false })}
          </p>
          <p className="text-sm text-white/50">
            {currentTime.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
          </p>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-6 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <p className="text-xs text-white/50">{kpi.label}</p>
            <p className="text-2xl font-bold mt-1 tabular-nums">{kpi.value}</p>
            {kpi.change && (
              <p className={`text-xs font-medium mt-1 flex items-center gap-0.5 ${kpi.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                {kpi.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {kpi.change}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-3 gap-4">
        {/* Revenue by Hour */}
        <div className="col-span-2 bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-sm font-semibold text-white/80 mb-4">今日营收趋势（按小时）</h3>
          <div className="flex items-end gap-1 h-40">
            {revenueByHour.map((h) => {
              const height = (h.value / maxRevenue) * 100;
              const currentHour = currentTime.getHours();
              const hourNum = parseInt(h.hour);
              const isPast = hourNum <= currentHour;
              return (
                <div key={h.hour} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full relative" style={{ height: '140px' }}>
                    <div
                      className={`absolute bottom-0 w-full rounded-t-sm transition-all ${isPast ? 'bg-gradient-to-t from-primary/80 to-primary/40' : 'bg-white/10'}`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="text-[9px] text-white/30">{h.hour}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Room Status */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-sm font-semibold text-white/80 mb-4">房态分布</h3>
          <div className="space-y-3">
            {roomStatusData.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                <span className="text-xs text-white/60 w-14">{item.label}</span>
                <div className="flex-1 bg-white/5 rounded-full h-4 overflow-hidden">
                  <div className={`h-full rounded-full ${item.color} transition-all`} style={{ width: `${item.pct}%` }} />
                </div>
                <span className="text-xs font-medium text-white/80 w-8 text-right tabular-nums">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="flex justify-between text-xs">
              <span className="text-white/50">总房间数</span>
              <span className="font-bold">180</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-3 gap-4">
        {/* Channel Distribution */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-sm font-semibold text-white/80 mb-4">渠道营收占比</h3>
          <div className="space-y-2.5">
            {channelData.map((ch) => (
              <div key={ch.name} className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${ch.color}`} />
                <span className="text-xs text-white/60 w-16 truncate">{ch.name}</span>
                <div className="flex-1 bg-white/5 rounded-full h-3 overflow-hidden">
                  <div className={`h-full rounded-full ${ch.color} transition-all`} style={{ width: `${ch.value}%` }} />
                </div>
                <span className="text-xs text-white/50 w-8 text-right">{ch.value}%</span>
                <span className="text-xs font-medium text-white/80 w-16 text-right tabular-nums">{ch.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Corporate Guests */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-sm font-semibold text-white/80 mb-4">TOP 企业客户（本月）</h3>
          <div className="space-y-2">
            {topGuests.map((guest, i) => (
              <div key={guest.name} className="flex items-center gap-3 py-1.5">
                <span className={`h-5 w-5 rounded text-[10px] font-bold flex items-center justify-center ${i < 3 ? 'bg-primary/20 text-primary' : 'bg-white/5 text-white/40'}`}>
                  {i + 1}
                </span>
                <span className="text-xs text-white/70 flex-1">{guest.name}</span>
                <span className="text-xs text-white/50 tabular-nums">{guest.nights}间夜</span>
                <span className="text-xs font-medium text-white/80 tabular-nums">{guest.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10">
          <h3 className="text-sm font-semibold text-white/80 mb-4 flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI 实时洞察
          </h3>
          <div className="space-y-2.5">
            {[
              { type: 'success', text: '今日营收已超额完成目标 128%，表现优异' },
              { type: 'warning', text: '明日预测入住率95%，建议上调豪华房型价格' },
              { type: 'info', text: '携程渠道本周转化率下降3%，建议检查价格竞争力' },
              { type: 'success', text: '直销占比持续上升，本月节省佣金约¥3.6万' },
            ].map((item, i) => (
              <div key={i} className={`p-2.5 rounded-lg text-xs ${item.type === 'success' ? 'bg-emerald-500/10 text-emerald-300' : item.type === 'warning' ? 'bg-amber-500/10 text-amber-300' : 'bg-blue-500/10 text-blue-300'}`}>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
