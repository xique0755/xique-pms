'use client';

import { useState } from 'react';
import { Ticket, Plus, Search, Calendar, MapPin, Users, DollarSign, Edit, Tag } from 'lucide-react';

interface TicketProduct {
  id: string;
  name: string;
  type: '景区门票' | '温泉票' | '演出票' | '体验活动';
  price: number;
  memberPrice: number;
  stock: number;
  soldCount: number;
  venue: string;
  validDate: string;
  status: 'active' | 'sold_out' | 'expired';
}

const ticketProducts: TicketProduct[] = [
  { id: 'TK01', name: '西湖游船票（成人）', type: '景区门票', price: 120, memberPrice: 96, stock: 200, soldCount: 156, venue: '西湖景区', validDate: '2026-07-01 ~ 10-31', status: 'active' },
  { id: 'TK02', name: '温泉入场券', type: '温泉票', price: 298, memberPrice: 238, stock: 50, soldCount: 89, venue: '酒店温泉中心', validDate: '长期有效', status: 'active' },
  { id: 'TK03', name: '印象西湖演出票', type: '演出票', price: 380, memberPrice: 320, stock: 0, soldCount: 234, venue: '岳庙前水面', validDate: '2026-05-01 ~ 10-31', status: 'sold_out' },
  { id: 'TK04', name: '亲子农耕体验', type: '体验活动', price: 168, memberPrice: 128, stock: 30, soldCount: 45, venue: '酒店后花园农场', validDate: '每周末', status: 'active' },
  { id: 'TK05', name: 'SPA水疗套餐', type: '体验活动', price: 588, memberPrice: 468, stock: 20, soldCount: 78, venue: '酒店SPA中心', validDate: '长期有效', status: 'active' },
  { id: 'TK06', name: '灵隐寺门票', type: '景区门票', price: 75, memberPrice: 60, stock: 500, soldCount: 312, venue: '灵隐寺', validDate: '2026-07-01 ~ 12-31', status: 'active' },
];

export default function TicketsPage() {
  const [search, setSearch] = useState('');

  const filtered = ticketProducts.filter((t) => t.name.includes(search) || t.type.includes(search));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">门票娱乐</h1>
          <p className="text-sm text-muted-foreground mt-0.5">景区门票、温泉票、体验活动在线售卖</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> 新增商品
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '在售商品', value: '5', icon: Ticket },
          { label: '累计售出', value: '914', icon: Tag },
          { label: '本月收入', value: '¥86,520', icon: DollarSign },
          { label: '关联会员', value: '328', icon: Users },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border/50">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-semibold text-foreground mt-2 tabular-nums">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input type="text" placeholder="搜索商品名称..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 bg-card border border-border/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {filtered.map((product) => (
          <div key={product.id} className="bg-card rounded-xl border border-border/50 p-4 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-violet-50 text-violet-700">{product.type}</span>
                <h3 className="text-sm font-semibold text-foreground mt-2">{product.name}</h3>
              </div>
              <button className="p-1 rounded hover:bg-muted/50 text-muted-foreground">
                <Edit className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
              <p className="flex items-center gap-1.5"><MapPin className="h-3 w-3" />{product.venue}</p>
              <p className="flex items-center gap-1.5"><Calendar className="h-3 w-3" />{product.validDate}</p>
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div>
                <span className="text-lg font-semibold text-foreground tabular-nums">¥{product.price}</span>
                <span className="text-xs text-muted-foreground ml-1">会员 ¥{product.memberPrice}</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-foreground/70">已售 {product.soldCount}</p>
                <p className={`text-xs ${product.stock === 0 ? 'text-rose-600 font-medium' : 'text-muted-foreground'}`}>
                  库存 {product.stock === 0 ? '已售罄' : product.stock}
                </p>
              </div>
            </div>
            <div className="mt-3">
              <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${product.status === 'active' ? 'bg-emerald-50 text-emerald-700' : product.status === 'sold_out' ? 'bg-rose-50 text-rose-700' : 'bg-slate-50 text-slate-600'}`}>
                {product.status === 'active' ? '在售' : product.status === 'sold_out' ? '已售罄' : '已过期'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
