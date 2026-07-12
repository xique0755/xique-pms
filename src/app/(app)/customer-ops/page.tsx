'use client';

import { useState, useEffect } from 'react';
import {
  Building2, Users, AlertTriangle, CheckCircle2, XCircle, Clock,
  Ticket, TrendingUp, Calendar, Search, Filter, Eye, MessageSquare,
  Zap, Activity, CreditCard, ChevronRight, Phone, Mail, MapPin,
  RefreshCw, Bell, BarChart3, Shield, Wifi, WifiOff, Star,
} from 'lucide-react';

interface Customer {
  id: string;
  hotelName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  city: string;
  roomCount: number;
  package: string;
  packageName: string;
  version: string;
  status: 'active' | 'warning' | 'expired' | 'suspended';
  contractStart: string;
  contractEnd: string;
  monthlyFee: number;
  totalPaid: number;
  creditBalance: number;
  lastActiveAt: string;
  systemStatus: 'online' | 'offline' | 'error';
  lastInspection: string;
  inspectionScore: number;
  serviceGroup: string;
  features: string[];
  usageData: {
    dailyActiveUsers: number;
    monthlyLogins: number;
    aiCallsToday: number;
    aiCallsMonth: number;
    topFeatures: { name: string; count: number }[];
  };
  tickets: { open: number; resolved: number; avgResponseTime: string };
  notes: string[];
}

interface TicketItem {
  id: string;
  customerId: string;
  customerName: string;
  type: 'bug' | 'feature' | 'consult' | 'complaint';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'processing' | 'resolved' | 'closed';
  assignee: string;
  createdAt: string;
  updatedAt: string;
  messages: { from: string; role: 'customer' | 'support' | 'system'; content: string; time: string }[];
}

interface InspectionItem {
  id: string;
  customerId: string;
  customerName: string;
  time: string;
  score: number;
  status: 'healthy' | 'warning' | 'error';
  items: { name: string; status: 'pass' | 'warn' | 'fail'; detail: string }[];
}

interface ExpiryReminder {
  customerId: string;
  customerName: string;
  contractEnd: string;
  daysRemaining: number;
  status: 'normal' | 'approaching' | 'urgent' | 'expired';
  reminderCount: number;
  lastReminder: string;
}

interface Stats {
  total: number;
  active: number;
  warning: number;
  expired: number;
  suspended: number;
  openTickets: number;
  resolvedTickets: number;
  totalRevenue: number;
  monthlyRevenue: number;
  healthyInspections: number;
  warningInspections: number;
  errorInspections: number;
  expiringSoon: number;
}

const STATUS_CONFIG = {
  active: { label: '正常', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  warning: { label: '预警', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
  expired: { label: '已过期', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20' },
  suspended: { label: '已停用', color: 'text-gray-400', bg: 'bg-gray-500/10', border: 'border-gray-500/20' },
};

const SYSTEM_STATUS = {
  online: { label: '在线', icon: Wifi, color: 'text-emerald-400' },
  offline: { label: '离线', icon: WifiOff, color: 'text-gray-400' },
  error: { label: '异常', icon: AlertTriangle, color: 'text-red-400' },
};

const TICKET_TYPE = {
  bug: { label: '故障', color: 'text-red-400', bg: 'bg-red-500/10' },
  feature: { label: '需求', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  consult: { label: '咨询', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  complaint: { label: '投诉', color: 'text-amber-400', bg: 'bg-amber-500/10' },
};

const TICKET_STATUS = {
  open: { label: '待处理', color: 'text-amber-400', bg: 'bg-amber-500/10' },
  processing: { label: '处理中', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  resolved: { label: '已解决', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  closed: { label: '已关闭', color: 'text-gray-400', bg: 'bg-gray-500/10' },
};

const PRIORITY = {
  low: { label: '低', color: 'text-gray-400' },
  medium: { label: '中', color: 'text-blue-400' },
  high: { label: '高', color: 'text-amber-400' },
  urgent: { label: '紧急', color: 'text-red-400' },
};

export default function CustomerOpsPage() {
  const [tab, setTab] = useState<'overview' | 'customers' | 'tickets' | 'inspection' | 'expiry'>('overview');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [inspections, setInspections] = useState<InspectionItem[]>([]);
  const [reminders, setReminders] = useState<ExpiryReminder[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<TicketItem | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [custRes, tickRes, inspRes, remRes, statsRes] = await Promise.all([
      fetch('/api/customer-ops'),
      fetch('/api/customer-ops?action=tickets'),
      fetch('/api/customer-ops?action=inspections'),
      fetch('/api/customer-ops?action=reminders'),
      fetch('/api/customer-ops?action=stats'),
    ]);
    const [custData, tickData, inspData, remData, statsData] = await Promise.all([
      custRes.json(), tickRes.json(), inspRes.json(), remRes.json(), statsRes.json(),
    ]);
    if (custData.success) setCustomers(custData.data);
    if (tickData.success) setTickets(tickData.data);
    if (inspData.success) setInspections(inspData.data);
    if (remData.success) setReminders(remData.data);
    if (statsData.success) setStats(statsData.data);
  };

  const filteredCustomers = customers.filter(c => {
    const matchSearch = !search || c.hotelName.includes(search) || c.contactName.includes(search) || c.id.includes(search);
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const tabs = [
    { key: 'overview', label: '总览', icon: BarChart3 },
    { key: 'customers', label: '客户列表', icon: Building2 },
    { key: 'tickets', label: '服务工单', icon: Ticket },
    { key: 'inspection', label: '自动巡检', icon: Activity },
    { key: 'expiry', label: '到期管理', icon: Calendar },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">客户运维中心</h1>
          <p className="text-sm text-gray-400 mt-1">自动化客户跟踪 · 智能巡检 · 到期提醒</p>
        </div>
        <button onClick={fetchData} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-gray-300 hover:bg-white/10 transition-colors">
          <RefreshCw size={16} /> 刷新数据
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as typeof tab)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex-1 justify-center ${
              tab === t.key ? 'bg-gradient-to-r from-blue-500/20 to-amber-500/20 text-white border border-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <t.icon size={16} /> {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && stats && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard icon={Building2} label="客户总数" value={stats.total} sub={`${stats.active} 正常`} color="text-blue-400" />
            <StatCard icon={AlertTriangle} label="预警客户" value={stats.warning + stats.expired} sub={`${stats.expiringSoon} 即将到期`} color="text-amber-400" />
            <StatCard icon={Ticket} label="待处理工单" value={stats.openTickets} sub={`${stats.resolvedTickets} 已解决`} color="text-red-400" />
            <StatCard icon={CreditCard} label="月收入" value={`¥${stats.monthlyRevenue.toLocaleString()}`} sub={`累计 ¥${stats.totalRevenue.toLocaleString()}`} color="text-emerald-400" />
          </div>

          {/* Inspection Overview */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Activity size={20} className="text-blue-400" /> 巡检状态
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
                <CheckCircle2 size={32} className="text-emerald-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stats.healthyInspections}</div>
                <div className="text-sm text-gray-400">健康</div>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-center">
                <AlertTriangle size={32} className="text-amber-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stats.warningInspections}</div>
                <div className="text-sm text-gray-400">告警</div>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                <XCircle size={32} className="text-red-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stats.errorInspections}</div>
                <div className="text-sm text-gray-400">异常</div>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Bell size={20} className="text-amber-400" /> 最新告警
            </h3>
            <div className="space-y-3">
              {inspections.filter(i => i.status !== 'healthy').map(insp => (
                <div key={insp.id} className={`flex items-center justify-between p-4 rounded-xl border ${
                  insp.status === 'error' ? 'bg-red-500/5 border-red-500/20' : 'bg-amber-500/5 border-amber-500/20'
                }`}>
                  <div className="flex items-center gap-3">
                    {insp.status === 'error' ? <XCircle size={20} className="text-red-400" /> : <AlertTriangle size={20} className="text-amber-400" />}
                    <div>
                      <div className="text-white font-medium">{insp.customerName}</div>
                      <div className="text-sm text-gray-400">
                        {insp.items.filter(i => i.status === 'fail').map(i => i.detail).join('；')}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{insp.time}</span>
                </div>
              ))}
              {reminders.filter(r => r.status === 'urgent' || r.status === 'expired').map(r => (
                <div key={r.customerId} className={`flex items-center justify-between p-4 rounded-xl border ${
                  r.status === 'expired' ? 'bg-red-500/5 border-red-500/20' : 'bg-amber-500/5 border-amber-500/20'
                }`}>
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className={r.status === 'expired' ? 'text-red-400' : 'text-amber-400'} />
                    <div>
                      <div className="text-white font-medium">{r.customerName}</div>
                      <div className="text-sm text-gray-400">
                        {r.status === 'expired' ? `合同已过期 ${Math.abs(r.daysRemaining)} 天` : `合同将在 ${r.daysRemaining} 天后到期`}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">已提醒 {r.reminderCount} 次</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Customers Tab */}
      {tab === 'customers' && (
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="搜索酒店名称、联系人、编号..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500/50"
              />
            </div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none"
            >
              <option value="all">全部状态</option>
              <option value="active">正常</option>
              <option value="warning">预警</option>
              <option value="expired">已过期</option>
            </select>
          </div>

          {/* Customer List */}
          <div className="space-y-3">
            {filteredCustomers.map(c => {
              const statusCfg = STATUS_CONFIG[c.status];
              const sysStatus = SYSTEM_STATUS[c.systemStatus];
              const SysIcon = sysStatus.icon;
              return (
                <div key={c.id} className="glass-card rounded-2xl p-5 hover:bg-white/[0.03] transition-colors cursor-pointer" onClick={() => setSelectedCustomer(c)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-amber-500/20 rounded-xl flex items-center justify-center border border-white/10">
                        <Building2 size={24} className="text-blue-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold">{c.hotelName}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs ${statusCfg.bg} ${statusCfg.color} border ${statusCfg.border}`}>
                            {statusCfg.label}
                          </span>
                          <span className={`flex items-center gap-1 text-xs ${sysStatus.color}`}>
                            <SysIcon size={12} /> {sysStatus.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-400">
                          <span className="flex items-center gap-1"><MapPin size={12} /> {c.city}</span>
                          <span className="flex items-center gap-1"><Users size={12} /> {c.roomCount}间</span>
                          <span className="flex items-center gap-1"><Star size={12} /> {c.packageName}</span>
                          <span>v{c.version}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-sm text-gray-400">巡检评分</div>
                        <div className={`text-lg font-bold ${c.inspectionScore >= 90 ? 'text-emerald-400' : c.inspectionScore >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
                          {c.inspectionScore || '-'}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">算力余额</div>
                        <div className="text-lg font-bold text-white">{c.creditBalance.toLocaleString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">待处理工单</div>
                        <div className={`text-lg font-bold ${c.tickets.open > 0 ? 'text-amber-400' : 'text-gray-500'}`}>{c.tickets.open}</div>
                      </div>
                      <ChevronRight size={20} className="text-gray-500" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tickets Tab */}
      {tab === 'tickets' && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-amber-400">{tickets.filter(t => t.status === 'open').length}</div>
              <div className="text-sm text-gray-400">待处理</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">{tickets.filter(t => t.status === 'processing').length}</div>
              <div className="text-sm text-gray-400">处理中</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-emerald-400">{tickets.filter(t => t.status === 'resolved').length}</div>
              <div className="text-sm text-gray-400">已解决</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-gray-400">{tickets.filter(t => t.status === 'closed').length}</div>
              <div className="text-sm text-gray-400">已关闭</div>
            </div>
          </div>

          <div className="space-y-3">
            {tickets.map(t => {
              const typeCfg = TICKET_TYPE[t.type];
              const statusCfg = TICKET_STATUS[t.status];
              const prioCfg = PRIORITY[t.priority];
              return (
                <div key={t.id} className="glass-card rounded-2xl p-5 hover:bg-white/[0.03] transition-colors cursor-pointer" onClick={() => setSelectedTicket(t)}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${typeCfg.bg} ${typeCfg.color}`}>{typeCfg.label}</span>
                      <span className="text-white font-medium">{t.title}</span>
                      <span className="text-sm text-gray-500">— {t.customerName}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs ${prioCfg.color}`}>{prioCfg.label}</span>
                      <span className={`px-2 py-1 rounded-lg text-xs ${statusCfg.bg} ${statusCfg.color}`}>{statusCfg.label}</span>
                      <span className="text-xs text-gray-500">{t.assignee}</span>
                      <ChevronRight size={16} className="text-gray-500" />
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-400 line-clamp-1">{t.description}</div>
                  <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                    <span>创建于 {t.createdAt}</span>
                    <span>{t.messages.length} 条消息</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Inspection Tab */}
      {tab === 'inspection' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                <Activity size={20} className="text-emerald-400" />
              </div>
              <div>
                <div className="text-white font-medium">自动巡检</div>
                <div className="text-sm text-gray-400">每天 06:00 / 12:00 / 18:00 自动执行</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-emerald-400">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              巡检运行中
            </div>
          </div>

          {inspections.map(insp => (
            <div key={insp.id} className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Building2 size={20} className="text-blue-400" />
                  <span className="text-white font-medium">{insp.customerName}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    insp.status === 'healthy' ? 'bg-emerald-500/10 text-emerald-400' :
                    insp.status === 'warning' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-red-500/10 text-red-400'
                  }`}>
                    {insp.status === 'healthy' ? '健康' : insp.status === 'warning' ? '告警' : '异常'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-2xl font-bold ${insp.score >= 90 ? 'text-emerald-400' : insp.score >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
                    {insp.score || '-'}
                  </span>
                  <span className="text-sm text-gray-500">分</span>
                  <span className="text-xs text-gray-500">{insp.time}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {insp.items.map((item, idx) => (
                  <div key={idx} className={`flex items-center gap-2 p-2.5 rounded-lg ${
                    item.status === 'pass' ? 'bg-emerald-500/5' : item.status === 'warn' ? 'bg-amber-500/5' : 'bg-red-500/5'
                  }`}>
                    {item.status === 'pass' ? <CheckCircle2 size={14} className="text-emerald-400 shrink-0" /> :
                     item.status === 'warn' ? <AlertTriangle size={14} className="text-amber-400 shrink-0" /> :
                     <XCircle size={14} className="text-red-400 shrink-0" />}
                    <div className="min-w-0">
                      <div className="text-xs text-white">{item.name}</div>
                      <div className="text-xs text-gray-500 truncate">{item.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Expiry Tab */}
      {tab === 'expiry' && (
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-emerald-400">{reminders.filter(r => r.status === 'normal').length}</div>
              <div className="text-sm text-gray-400">正常</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-amber-400">{reminders.filter(r => r.status === 'approaching').length}</div>
              <div className="text-sm text-gray-400">即将到期</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-red-400">{reminders.filter(r => r.status === 'urgent').length}</div>
              <div className="text-sm text-gray-400">紧急</div>
            </div>
            <div className="glass-card rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-gray-400">{reminders.filter(r => r.status === 'expired').length}</div>
              <div className="text-sm text-gray-400">已过期</div>
            </div>
          </div>

          <div className="space-y-3">
            {reminders.map(r => (
              <div key={r.customerId} className={`glass-card rounded-2xl p-5 border ${
                r.status === 'expired' ? 'border-red-500/20' :
                r.status === 'urgent' ? 'border-amber-500/20' :
                r.status === 'approaching' ? 'border-yellow-500/20' :
                'border-white/5'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Calendar size={20} className={
                      r.status === 'expired' ? 'text-red-400' :
                      r.status === 'urgent' ? 'text-amber-400' :
                      r.status === 'approaching' ? 'text-yellow-400' :
                      'text-gray-400'
                    } />
                    <div>
                      <span className="text-white font-medium">{r.customerName}</span>
                      <span className="ml-2 text-sm text-gray-400">到期日：{r.contractEnd}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className={`text-lg font-bold ${
                        r.status === 'expired' ? 'text-red-400' :
                        r.status === 'urgent' ? 'text-amber-400' :
                        r.status === 'approaching' ? 'text-yellow-400' :
                        'text-emerald-400'
                      }`}>
                        {r.daysRemaining < 0 ? `已过期 ${Math.abs(r.daysRemaining)} 天` : `剩余 ${r.daysRemaining} 天`}
                      </div>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                      已提醒 {r.reminderCount} 次
                    </div>
                    {(r.status === 'approaching' || r.status === 'urgent') && (
                      <button className="px-3 py-1.5 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30 transition-colors">
                        发送提醒
                      </button>
                    )}
                    {r.status === 'expired' && (
                      <button className="px-3 py-1.5 bg-amber-500/20 text-amber-400 rounded-lg text-sm hover:bg-amber-500/30 transition-colors">
                        联系续费
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedCustomer(null)}>
          <div className="bg-[#111827] border border-white/10 rounded-2xl w-full max-w-3xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Building2 size={24} className="text-blue-400" />
                  <h2 className="text-xl font-bold text-white">{selectedCustomer.hotelName}</h2>
                  <span className={`px-2 py-0.5 rounded-full text-xs ${STATUS_CONFIG[selectedCustomer.status].bg} ${STATUS_CONFIG[selectedCustomer.status].color}`}>
                    {STATUS_CONFIG[selectedCustomer.status].label}
                  </span>
                </div>
                <button onClick={() => setSelectedCustomer(null)} className="text-gray-400 hover:text-white">✕</button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-sm"><Users size={14} className="text-gray-500" /><span className="text-gray-400">联系人：</span><span className="text-white">{selectedCustomer.contactName}</span></div>
                <div className="flex items-center gap-2 text-sm"><Phone size={14} className="text-gray-500" /><span className="text-gray-400">电话：</span><span className="text-white">{selectedCustomer.contactPhone}</span></div>
                <div className="flex items-center gap-2 text-sm"><Mail size={14} className="text-gray-500" /><span className="text-gray-400">邮箱：</span><span className="text-white">{selectedCustomer.contactEmail}</span></div>
                <div className="flex items-center gap-2 text-sm"><MapPin size={14} className="text-gray-500" /><span className="text-gray-400">城市：</span><span className="text-white">{selectedCustomer.city}</span></div>
              </div>

              {/* Contract */}
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-3">合同信息</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div><span className="text-gray-400">套餐：</span><span className="text-white">{selectedCustomer.packageName}</span></div>
                  <div><span className="text-gray-400">月费：</span><span className="text-white">¥{selectedCustomer.monthlyFee}</span></div>
                  <div><span className="text-gray-400">累计付费：</span><span className="text-white">¥{selectedCustomer.totalPaid.toLocaleString()}</span></div>
                  <div><span className="text-gray-400">开始日期：</span><span className="text-white">{selectedCustomer.contractStart}</span></div>
                  <div><span className="text-gray-400">到期日期：</span><span className="text-white">{selectedCustomer.contractEnd}</span></div>
                  <div><span className="text-gray-400">版本：</span><span className="text-white">v{selectedCustomer.version}</span></div>
                </div>
              </div>

              {/* Usage */}
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-3">使用数据</h4>
                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div className="text-center"><div className="text-xl font-bold text-white">{selectedCustomer.usageData.dailyActiveUsers}</div><div className="text-xs text-gray-400">今日活跃</div></div>
                  <div className="text-center"><div className="text-xl font-bold text-white">{selectedCustomer.usageData.monthlyLogins}</div><div className="text-xs text-gray-400">月登录</div></div>
                  <div className="text-center"><div className="text-xl font-bold text-white">{selectedCustomer.usageData.aiCallsToday}</div><div className="text-xs text-gray-400">AI调用/今日</div></div>
                  <div className="text-center"><div className="text-xl font-bold text-white">{selectedCustomer.usageData.aiCallsMonth}</div><div className="text-xs text-gray-400">AI调用/月</div></div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs text-gray-400">功能使用排行</div>
                  {selectedCustomer.usageData.topFeatures.map((f, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-sm text-white">{f.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-blue-500 to-amber-500 rounded-full" style={{ width: `${(f.count / selectedCustomer.usageData.topFeatures[0].count) * 100}%` }} />
                        </div>
                        <span className="text-xs text-gray-400 w-12 text-right">{f.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="bg-white/5 rounded-xl p-4">
                <h4 className="text-white font-medium mb-3">服务记录</h4>
                <div className="space-y-2">
                  {selectedCustomer.notes.map((note, i) => (
                    <div key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <ChevronRight size={14} className="text-gray-500 mt-0.5 shrink-0" />
                      {note}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedTicket(null)}>
          <div className="bg-[#111827] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Ticket size={20} className="text-blue-400" />
                  <h2 className="text-lg font-bold text-white">{selectedTicket.title}</h2>
                  <span className={`px-2 py-0.5 rounded-lg text-xs ${TICKET_STATUS[selectedTicket.status].bg} ${TICKET_STATUS[selectedTicket.status].color}`}>
                    {TICKET_STATUS[selectedTicket.status].label}
                  </span>
                </div>
                <button onClick={() => setSelectedTicket(null)} className="text-gray-400 hover:text-white">✕</button>
              </div>
              <div className="mt-2 text-sm text-gray-400">{selectedTicket.customerName} · {selectedTicket.assignee} · {selectedTicket.createdAt}</div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {selectedTicket.messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'support' ? 'justify-end' : msg.role === 'system' ? 'justify-center' : 'justify-start'}`}>
                    {msg.role === 'system' ? (
                      <div className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full">{msg.content}</div>
                    ) : (
                      <div className={`max-w-[80%] ${msg.role === 'support' ? 'bg-blue-500/20 border border-blue-500/20' : 'bg-white/5 border border-white/10'} rounded-2xl p-4`}>
                        <div className="text-xs text-gray-400 mb-1">{msg.from} · {msg.time}</div>
                        <div className="text-sm text-white">{msg.content}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color }: { icon: React.ComponentType<{ size?: number; className?: string }>; label: string; value: string | number; sub: string; color: string }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-400">{label}</span>
        <Icon size={20} className={color} />
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{sub}</div>
    </div>
  );
}
