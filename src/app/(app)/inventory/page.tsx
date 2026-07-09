'use client';

import { useEffect, useState } from 'react';
import { Package, Search, Plus, AlertTriangle, CheckCircle2, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  lastRestocked: string;
  status: 'normal' | 'low' | 'out';
}

interface StockRecord {
  id: string;
  item: string;
  type: 'in' | 'out';
  quantity: number;
  operator: string;
  time: string;
  reason: string;
}

const inventoryItems: InventoryItem[] = [
  { id: 'I001', name: '浴巾', category: '布草', stock: 320, minStock: 100, unit: '条', lastRestocked: '2024-01-15', status: 'normal' },
  { id: 'I002', name: '毛巾', category: '布草', stock: 450, minStock: 150, unit: '条', lastRestocked: '2024-01-15', status: 'normal' },
  { id: 'I003', name: '床单', category: '布草', stock: 180, minStock: 100, unit: '套', lastRestocked: '2024-01-12', status: 'normal' },
  { id: 'I004', name: '洗发水', category: '洗漱用品', stock: 85, minStock: 100, unit: '瓶', lastRestocked: '2024-01-10', status: 'low' },
  { id: 'I005', name: '沐浴露', category: '洗漱用品', stock: 92, minStock: 100, unit: '瓶', lastRestocked: '2024-01-10', status: 'low' },
  { id: 'I006', name: '牙刷牙膏', category: '洗漱用品', stock: 200, minStock: 80, unit: '套', lastRestocked: '2024-01-14', status: 'normal' },
  { id: 'I007', name: '拖鞋', category: '洗漱用品', stock: 0, minStock: 50, unit: '双', lastRestocked: '2024-01-05', status: 'out' },
  { id: 'I008', name: '矿泉水', category: 'minibar', stock: 240, minStock: 100, unit: '瓶', lastRestocked: '2024-01-18', status: 'normal' },
  { id: 'I009', name: '茶包', category: 'minibar', stock: 150, minStock: 60, unit: '包', lastRestocked: '2024-01-16', status: 'normal' },
  { id: 'I010', name: '咖啡胶囊', category: 'minibar', stock: 35, minStock: 50, unit: '颗', lastRestocked: '2024-01-08', status: 'low' },
  { id: 'I011', name: '垃圾袋', category: '清洁用品', stock: 500, minStock: 200, unit: '个', lastRestocked: '2024-01-17', status: 'normal' },
  { id: 'I012', name: '消毒液', category: '清洁用品', stock: 25, minStock: 20, unit: '瓶', lastRestocked: '2024-01-13', status: 'normal' },
];

const stockRecords: StockRecord[] = [
  { id: 'R001', item: '浴巾', type: 'out', quantity: 30, operator: '王阿姨', time: '09:30', reason: '客房更换' },
  { id: 'R002', item: '洗发水', type: 'out', quantity: 20, operator: '李姐', time: '10:00', reason: '客房补充' },
  { id: 'R003', item: '矿泉水', type: 'in', quantity: 100, operator: '采购-小陈', time: '11:00', reason: '采购入库' },
  { id: 'R004', item: '拖鞋', type: 'out', quantity: 50, operator: '张姐', time: '13:00', reason: '客房补充' },
  { id: 'R005', item: '床单', type: 'out', quantity: 25, operator: '王阿姨', time: '14:00', reason: '客房更换' },
];

export default function InventoryPage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const categories = [...new Set(inventoryItems.map((i) => i.category))];
  const lowStockCount = inventoryItems.filter((i) => i.status === 'low').length;
  const outOfStockCount = inventoryItems.filter((i) => i.status === 'out').length;

  const filtered = inventoryItems.filter((item) => {
    if (categoryFilter && item.category !== categoryFilter) return false;
    if (searchQuery && !item.name.includes(searchQuery) && !item.id.includes(searchQuery)) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">库存管理</h1>
          <p className="text-sm text-muted-foreground mt-1">酒店物资库存监控与出入库管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
          <Plus className="w-4 h-4" />
          入库登记
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-[#D4A853]" />
            <span className="text-xs text-muted-foreground">物资种类</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{inventoryItems.length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-muted-foreground">库存充足</span>
          </div>
          <div className="text-2xl font-bold text-emerald-500 tabular-nums">{inventoryItems.length - lowStockCount - outOfStockCount}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-muted-foreground">库存不足</span>
          </div>
          <div className="text-2xl font-bold text-amber-500 tabular-nums">{lowStockCount}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <span className="text-xs text-muted-foreground">已断货</span>
          </div>
          <div className="text-2xl font-bold text-red-500 tabular-nums">{outOfStockCount}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索物资名称..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(categoryFilter === cat ? null : cat)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                categoryFilter === cat ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/30 border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">编号</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">物资名称</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">分类</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">当前库存</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">最低库存</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">单位</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">最近入库</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">状态</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b border-border/50 hover:bg-muted/20">
                <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{item.id}</td>
                <td className="py-3 px-4 font-medium text-foreground">{item.name}</td>
                <td className="py-3 px-4 text-muted-foreground">{item.category}</td>
                <td className="py-3 px-4 font-medium text-foreground tabular-nums">{item.stock}</td>
                <td className="py-3 px-4 text-muted-foreground tabular-nums">{item.minStock}</td>
                <td className="py-3 px-4 text-muted-foreground">{item.unit}</td>
                <td className="py-3 px-4 text-muted-foreground">{item.lastRestocked}</td>
                <td className="py-3 px-4">
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium',
                    item.status === 'normal' ? 'bg-emerald-100 text-emerald-700' : item.status === 'low' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  )}>
                    {item.status === 'normal' ? '充足' : item.status === 'low' ? '不足' : '断货'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recent Records */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-base font-semibold text-foreground">最近出入库记录</h3>
        </div>
        <div className="divide-y divide-border/50">
          {stockRecords.map((r) => (
            <div key={r.id} className="flex items-center gap-4 px-4 py-3 hover:bg-muted/20 transition-colors">
              <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                r.type === 'in' ? 'bg-emerald-50' : 'bg-amber-50'
              )}>
                {r.type === 'in' ? <ArrowDownRight className="w-4 h-4 text-emerald-500" /> : <ArrowUpRight className="w-4 h-4 text-amber-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{r.item}</div>
                <div className="text-xs text-muted-foreground">{r.reason}</div>
              </div>
              <div className="text-right shrink-0">
                <div className={cn('text-sm font-medium tabular-nums', r.type === 'in' ? 'text-emerald-600' : 'text-amber-600')}>
                  {r.type === 'in' ? '+' : '-'}{r.quantity}
                </div>
                <div className="text-xs text-muted-foreground">{r.operator} · {r.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
