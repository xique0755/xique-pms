'use client';

import { useState } from 'react';
import { Building2, Phone, Mail, CreditCard, TrendingUp, FileText, Plus, Search, MoreHorizontal } from 'lucide-react';

interface CorporateClient {
  id: string;
  name: string;
  type: '协议单位' | '旅行社' | '中介' | '企业';
  contact: string;
  phone: string;
  email: string;
  contractPrice: number;
  balance: number;
  totalNights: number;
  level: '铂金' | '金牌' | '银牌' | '铜牌';
  status: 'active' | 'expired' | 'pending';
  contractEnd: string;
}

const corporateClients: CorporateClient[] = [
  { id: 'C001', name: '华为技术有限公司', type: '协议单位', contact: '王经理', phone: '13800138001', email: 'wang@huawei.com', contractPrice: 458, balance: -12500, totalNights: 234, level: '铂金', status: 'active', contractEnd: '2027-06-30' },
  { id: 'C002', name: '中国国际旅行社', type: '旅行社', contact: '李导', phone: '13900139002', email: 'li@cits.com', contractPrice: 388, balance: 0, totalNights: 156, level: '金牌', status: 'active', contractEnd: '2026-12-31' },
  { id: 'C003', name: '携程商旅', type: '中介', contact: '赵专员', phone: '13700137003', email: 'zhao@ctrip.com', contractPrice: 528, balance: 8600, totalNights: 312, level: '铂金', status: 'active', contractEnd: '2027-03-31' },
  { id: 'C004', name: '腾讯科技', type: '企业', contact: '陈行政', phone: '13600136004', email: 'chen@tencent.com', contractPrice: 498, balance: -5200, totalNights: 178, level: '金牌', status: 'active', contractEnd: '2026-09-30' },
  { id: 'C005', name: '阿里巴巴集团', type: '协议单位', contact: '刘经理', phone: '13500135005', email: 'liu@alibaba.com', contractPrice: 468, balance: -23800, totalNights: 289, level: '铂金', status: 'active', contractEnd: '2027-12-31' },
  { id: 'C006', name: '深圳某科技公司', type: '企业', contact: '周助理', phone: '13400134006', email: 'zhou@tech.com', contractPrice: 358, balance: 2100, totalNights: 45, level: '银牌', status: 'expired', contractEnd: '2026-06-30' },
];

export default function CorporatePage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filtered = corporateClients.filter((c) => {
    const matchSearch = c.name.includes(search) || c.contact.includes(search);
    const matchType = typeFilter === 'all' || c.type === typeFilter;
    return matchSearch && matchType;
  });

  const levelColors: Record<string, string> = {
    '铂金': 'bg-violet-100 text-violet-700',
    '金牌': 'bg-amber-100 text-amber-700',
    '银牌': 'bg-slate-100 text-slate-600',
    '铜牌': 'bg-orange-100 text-orange-700',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">企业客户</h1>
          <p className="text-sm text-muted-foreground mt-0.5">协议单位、旅行社、中介等B2B客户管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> 新增企业客户
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '活跃企业客户', value: '5', icon: Building2, color: 'text-blue-600 bg-blue-50' },
          { label: '本月间夜数', value: '1,169', icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'AR挂账总额', value: '¥41,500', icon: CreditCard, color: 'text-amber-600 bg-amber-50' },
          { label: '即将到期合同', value: '1', icon: FileText, color: 'text-rose-600 bg-rose-50' },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border/50">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-semibold text-foreground mt-2 tabular-nums">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索企业名称、联系人..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-card border border-border/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex gap-1 bg-muted/50 rounded-lg p-1">
          {['all', '协议单位', '旅行社', '中介', '企业'].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${typeFilter === type ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
            >
              {type === 'all' ? '全部' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Client List */}
      <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">企业名称</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">类型</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">联系人</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">等级</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">协议价</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">AR余额</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">累计间夜</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">合同到期</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">状态</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((client) => (
                <tr key={client.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors cursor-pointer">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="font-medium text-foreground">{client.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground/70">{client.type}</td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-foreground/80">{client.contact}</p>
                      <p className="text-xs text-muted-foreground">{client.phone}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${levelColors[client.level]}`}>
                      {client.level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-foreground">¥{client.contractPrice}</td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    <span className={client.balance < 0 ? 'text-rose-600 font-medium' : client.balance > 0 ? 'text-emerald-600' : 'text-muted-foreground'}>
                      {client.balance < 0 ? '-' : client.balance > 0 ? '+' : ''}{client.balance !== 0 ? `¥${Math.abs(client.balance).toLocaleString()}` : '-'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-foreground/70">{client.totalNights}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{client.contractEnd}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${client.status === 'active' ? 'bg-emerald-50 text-emerald-700' : client.status === 'expired' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'}`}>
                      {client.status === 'active' ? '合作中' : client.status === 'expired' ? '已到期' : '待审核'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
