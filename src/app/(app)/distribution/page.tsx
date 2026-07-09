'use client';

import { useState } from 'react';
import { Share2, Users, DollarSign, TrendingUp, Copy, ExternalLink, Plus, Search, CheckCircle2 } from 'lucide-react';

interface Distributor {
  id: string;
  name: string;
  phone: string;
  totalSales: number;
  commission: number;
  pendingCommission: number;
  soldCount: number;
  joinDate: string;
  status: 'active' | 'inactive';
}

interface DistributionProduct {
  id: string;
  name: string;
  type: '预售券' | '套餐' | '代金券';
  originalPrice: number;
  sellPrice: number;
  commissionRate: number;
  soldCount: number;
  totalRevenue: number;
  status: 'active' | 'paused' | 'expired';
}

const distributors: Distributor[] = [
  { id: 'D001', name: '旅行达人小王', phone: '138****1234', totalSales: 28600, commission: 2860, pendingCommission: 580, soldCount: 23, joinDate: '2026-03-15', status: 'active' },
  { id: 'D002', name: '酒店测评师Lisa', phone: '139****5678', totalSales: 45200, commission: 4520, pendingCommission: 1200, soldCount: 38, joinDate: '2026-02-20', status: 'active' },
  { id: 'D003', name: '本地生活号', phone: '136****9012', totalSales: 15800, commission: 1580, pendingCommission: 320, soldCount: 12, joinDate: '2026-04-01', status: 'active' },
  { id: 'D004', name: '旅游博主阿杰', phone: '137****3456', totalSales: 8900, commission: 890, pendingCommission: 0, soldCount: 7, joinDate: '2026-05-10', status: 'inactive' },
];

const products: DistributionProduct[] = [
  { id: 'DP01', name: '豪华大床房1晚+双早', type: '套餐', originalPrice: 888, sellPrice: 688, commissionRate: 10, soldCount: 156, totalRevenue: 107328, status: 'active' },
  { id: 'DP02', name: '周末两天一晚度假套餐', type: '套餐', originalPrice: 1688, sellPrice: 1288, commissionRate: 12, soldCount: 89, totalRevenue: 114632, status: 'active' },
  { id: 'DP03', name: '500元住宿代金券', type: '代金券', originalPrice: 500, sellPrice: 420, commissionRate: 8, soldCount: 234, totalRevenue: 98280, status: 'active' },
  { id: 'DP04', name: '暑期亲子房预售券', type: '预售券', originalPrice: 1288, sellPrice: 888, commissionRate: 15, soldCount: 67, totalRevenue: 59496, status: 'paused' },
];

export default function DistributionPage() {
  const [tab, setTab] = useState<'products' | 'distributors'>('products');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">分销系统</h1>
          <p className="text-sm text-muted-foreground mt-0.5">预售券分销、佣金管理、分销员招募</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-border/50 rounded-lg text-sm font-medium text-foreground hover:bg-muted/50 transition-colors">邀请分销员</button>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1">
            <Plus className="h-4 w-4" /> 新建分销商品
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '分销总收入', value: '¥379,736', change: '+18.5%', icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' },
          { label: '活跃分销员', value: '3', icon: Users, color: 'text-blue-600 bg-blue-50' },
          { label: '待结算佣金', value: '¥2,100', icon: TrendingUp, color: 'text-amber-600 bg-amber-50' },
          { label: '累计售出', value: '546', icon: Share2, color: 'text-violet-600 bg-violet-50' },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border/50">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-semibold text-foreground mt-2 tabular-nums">{item.value}</p>
            {item.change && <p className="text-xs text-emerald-600 font-medium mt-0.5">{item.change}</p>}
          </div>
        ))}
      </div>

      <div className="flex gap-1 bg-muted/50 rounded-lg p-1 w-fit">
        <button onClick={() => setTab('products')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === 'products' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>分销商品</button>
        <button onClick={() => setTab('distributors')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${tab === 'distributors' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>分销员管理</button>
      </div>

      {tab === 'products' && (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">商品名称</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">类型</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">原价</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">售价</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">佣金比例</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">已售</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">分销收入</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">状态</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{p.name}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-700">{p.type}</span></td>
                  <td className="px-4 py-3 text-right text-muted-foreground tabular-nums">¥{p.originalPrice}</td>
                  <td className="px-4 py-3 text-right font-medium text-foreground tabular-nums">¥{p.sellPrice}</td>
                  <td className="px-4 py-3 text-right text-primary font-medium tabular-nums">{p.commissionRate}%</td>
                  <td className="px-4 py-3 text-right text-foreground/70 tabular-nums">{p.soldCount}</td>
                  <td className="px-4 py-3 text-right text-foreground tabular-nums">¥{p.totalRevenue.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${p.status === 'active' ? 'bg-emerald-50 text-emerald-700' : p.status === 'paused' ? 'bg-amber-50 text-amber-700' : 'bg-slate-50 text-slate-600'}`}>
                      {p.status === 'active' ? '分销中' : p.status === 'paused' ? '已暂停' : '已过期'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'distributors' && (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">分销员</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">联系电话</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">累计销售额</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">累计佣金</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">待结算</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">售出数</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">加入时间</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">状态</th>
              </tr>
            </thead>
            <tbody>
              {distributors.map((d) => (
                <tr key={d.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3 font-medium text-foreground">{d.name}</td>
                  <td className="px-4 py-3 text-foreground/70">{d.phone}</td>
                  <td className="px-4 py-3 text-right text-foreground tabular-nums">¥{d.totalSales.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-emerald-600 tabular-nums">¥{d.commission.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-amber-600 tabular-nums">¥{d.pendingCommission.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-foreground/70 tabular-nums">{d.soldCount}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{d.joinDate}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${d.status === 'active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-600'}`}>
                      {d.status === 'active' ? '活跃' : '停用'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
