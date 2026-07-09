'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Calendar, DollarSign, BarChart3, ArrowRight } from 'lucide-react';

interface PriceRule {
  id: string;
  name: string;
  roomType: string;
  basePrice: number;
  currentPrice: number;
  adjustment: number;
  channel: string;
  dateRange: string;
  status: 'active' | 'paused' | 'draft';
  reason: string;
}

const priceRules: PriceRule[] = [
  { id: 'R001', name: '周末溢价', roomType: '豪华大床房', basePrice: 688, currentPrice: 888, adjustment: 29, channel: '全渠道', dateRange: '每周五-周六', status: 'active', reason: '周末需求高峰，历史入住率92%' },
  { id: 'R002', name: '淡季促销', roomType: '标准双床房', basePrice: 488, currentPrice: 358, adjustment: -27, channel: '全渠道', dateRange: '2026-03-01 ~ 03-31', status: 'active', reason: '淡季提升入住率，周边竞品均价380' },
  { id: 'R003', name: '携程专属价', roomType: '行政套房', basePrice: 1288, currentPrice: 1188, adjustment: -8, channel: '携程', dateRange: '长期', status: 'active', reason: '携程独家合作，提升排名权重' },
  { id: 'R004', name: '节假日调价', roomType: '豪华大床房', basePrice: 688, currentPrice: 1288, adjustment: 87, channel: '全渠道', dateRange: '2026-05-01 ~ 05-05', status: 'draft', reason: '五一黄金周，市场需求激增' },
  { id: 'R005', name: '长住优惠', roomType: '标准大床房', basePrice: 528, currentPrice: 398, adjustment: -25, channel: '直销', dateRange: '连续入住≥7天', status: 'active', reason: '吸引长住客人，提升RevPAR' },
  { id: 'R006', name: '最后一分钟', roomType: '豪华双床房', basePrice: 688, currentPrice: 488, adjustment: -29, channel: '直销', dateRange: '当日18:00后', status: 'paused', reason: '当日未售出房间降价促销' },
];

const occupancyForecast = [
  { date: '07-09', occ: 78, avgPrice: 620, revpar: 484 },
  { date: '07-10', occ: 82, avgPrice: 650, revpar: 533 },
  { date: '07-11', occ: 91, avgPrice: 780, revpar: 710 },
  { date: '07-12', occ: 95, avgPrice: 850, revpar: 808 },
  { date: '07-13', occ: 88, avgPrice: 720, revpar: 634 },
  { date: '07-14', occ: 65, avgPrice: 520, revpar: 338 },
  { date: '07-15', occ: 60, avgPrice: 480, revpar: 288 },
];

export default function RevenuePage() {
  const [activeTab, setActiveTab] = useState<'rules' | 'forecast' | 'history'>('rules');

  const statusMap = {
    active: { label: '生效中', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    paused: { label: '已暂停', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    draft: { label: '草稿', color: 'bg-slate-50 text-slate-600 border-slate-200' },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">收益管理</h1>
          <p className="text-sm text-muted-foreground mt-0.5">动态定价策略，优化收益表现</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          新建定价策略
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '今日 RevPAR', value: '¥484', change: '+12.3%', up: true, sub: '昨日 ¥431' },
          { label: '平均房价 ADR', value: '¥620', change: '+5.8%', up: true, sub: '昨日 ¥586' },
          { label: '预测7日入住率', value: '79.9%', change: '-2.1%', up: false, sub: '上周同期 81.6%' },
          { label: '活跃策略数', value: '4', change: '', up: true, sub: '暂停1 / 草稿1' },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-card rounded-xl p-4 border border-border/50">
            <p className="text-xs text-muted-foreground">{kpi.label}</p>
            <div className="flex items-end gap-2 mt-1.5">
              <span className="text-2xl font-semibold text-foreground tabular-nums">{kpi.value}</span>
              {kpi.change && (
                <span className={`text-xs font-medium mb-1 ${kpi.up ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {kpi.up ? <TrendingUp className="inline h-3 w-3 mr-0.5" /> : <TrendingDown className="inline h-3 w-3 mr-0.5" />}
                  {kpi.change}
                </span>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground mt-1">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 rounded-lg p-1 w-fit">
        {[
          { key: 'rules' as const, label: '定价策略' },
          { key: 'forecast' as const, label: '收益预测' },
          { key: 'history' as const, label: '改价记录' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'rules' && (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">策略名称</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">房型</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">基础价</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">调整后</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">调整幅度</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">渠道</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">适用时段</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">状态</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">策略依据</th>
                </tr>
              </thead>
              <tbody>
                {priceRules.map((rule) => (
                  <tr key={rule.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{rule.name}</td>
                    <td className="px-4 py-3 text-foreground/80">{rule.roomType}</td>
                    <td className="px-4 py-3 text-right text-foreground/60 tabular-nums">¥{rule.basePrice}</td>
                    <td className="px-4 py-3 text-right font-medium text-foreground tabular-nums">¥{rule.currentPrice}</td>
                    <td className="px-4 py-3 text-right">
                      <span className={`inline-flex items-center text-xs font-medium ${rule.adjustment > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {rule.adjustment > 0 ? '+' : ''}{rule.adjustment}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-foreground/70">{rule.channel}</td>
                    <td className="px-4 py-3 text-foreground/70 text-xs">{rule.dateRange}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium border ${statusMap[rule.status].color}`}>
                        {statusMap[rule.status].label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground max-w-[200px] truncate">{rule.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'forecast' && (
        <div className="space-y-4">
          <div className="bg-card rounded-xl border border-border/50 p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">未来7日收益预测</h3>
            <div className="space-y-3">
              {occupancyForecast.map((day) => (
                <div key={day.date} className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground w-12 shrink-0">{day.date}</span>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 bg-muted/50 rounded-full h-6 relative overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${day.occ >= 90 ? 'bg-emerald-500' : day.occ >= 70 ? 'bg-blue-500' : 'bg-amber-500'}`}
                        style={{ width: `${day.occ}%` }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-medium text-foreground/80">
                        {day.occ}%
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground w-16 text-right tabular-nums">ADR ¥{day.avgPrice}</span>
                  <span className="text-xs font-medium text-foreground w-20 text-right tabular-nums">RevPAR ¥{day.revpar}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border/50 p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">AI 定价建议</h3>
            <div className="space-y-2">
              {[
                { type: 'warning', text: '07-12（周六）预测入住率95%，建议上调豪华房型价格15-20%' },
                { type: 'info', text: '07-14~15入住率偏低(60-65%)，建议推出限时直销特惠' },
                { type: 'success', text: '当前周末溢价策略效果良好，上周同期RevPAR提升18%' },
              ].map((item, i) => (
                <div key={i} className={`flex items-start gap-2 p-3 rounded-lg text-sm ${item.type === 'warning' ? 'bg-amber-50 text-amber-800' : item.type === 'info' ? 'bg-blue-50 text-blue-800' : 'bg-emerald-50 text-emerald-800'}`}>
                  {item.type === 'warning' ? <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" /> : item.type === 'info' ? <BarChart3 className="h-4 w-4 mt-0.5 shrink-0" /> : <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />}
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">时间</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">房型</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">渠道</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">原价</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">新价</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">操作人</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">原因</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { time: '07-09 09:30', room: '豪华大床房', channel: '全渠道', old: 688, new: 888, user: '张经理', reason: '周末溢价策略生效' },
                  { time: '07-08 16:20', room: '标准双床房', channel: '携程', old: 488, new: 428, user: '李前台', reason: '竞品降价跟进' },
                  { time: '07-08 10:00', room: '行政套房', channel: '直销', old: 1288, new: 1088, user: '张经理', reason: '会员专属优惠' },
                  { time: '07-07 14:15', room: '豪华双床房', channel: '美团', old: 658, new: 588, user: '系统自动', reason: '最后一分钟策略' },
                  { time: '07-07 08:45', room: '标准大床房', channel: '全渠道', old: 528, new: 598, user: '张经理', reason: '周边展会需求上涨' },
                ].map((item, i) => (
                  <tr key={i} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground text-xs">{item.time}</td>
                    <td className="px-4 py-3 text-foreground">{item.room}</td>
                    <td className="px-4 py-3 text-foreground/70">{item.channel}</td>
                    <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">¥{item.old}</td>
                    <td className="px-4 py-3 text-right font-medium text-foreground tabular-nums">¥{item.new}</td>
                    <td className="px-4 py-3 text-foreground/70">{item.user}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{item.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
