'use client';

import { useState } from 'react';
import { UtensilsCrossed, Plus, Clock, CheckCircle2, XCircle, Coffee, Wine, Soup, Search } from 'lucide-react';

interface TableItem {
  id: string;
  number: string;
  seats: number;
  status: 'available' | 'occupied' | 'reserved' | 'cleaning';
  area: string;
  currentOrder?: string;
  guestCount?: number;
  startTime?: string;
}

interface OrderItem {
  id: string;
  table: string;
  items: string[];
  total: number;
  status: 'pending' | 'preparing' | 'served' | 'completed';
  time: string;
  guest: string;
  chargeToRoom?: string;
}

const tables: TableItem[] = [
  { id: 'T01', number: 'A1', seats: 2, status: 'available', area: '大堂吧' },
  { id: 'T02', number: 'A2', seats: 2, status: 'occupied', area: '大堂吧', currentOrder: 'ORD-001', guestCount: 2, startTime: '14:30' },
  { id: 'T03', number: 'A3', seats: 4, status: 'reserved', area: '大堂吧' },
  { id: 'T04', number: 'B1', seats: 4, status: 'occupied', area: '餐厅', currentOrder: 'ORD-002', guestCount: 3, startTime: '12:15' },
  { id: 'T05', number: 'B2', seats: 4, status: 'available', area: '餐厅' },
  { id: 'T06', number: 'B3', seats: 6, status: 'occupied', area: '餐厅', currentOrder: 'ORD-003', guestCount: 5, startTime: '12:45' },
  { id: 'T07', number: 'B4', seats: 4, status: 'cleaning', area: '餐厅' },
  { id: 'T08', number: 'C1', seats: 8, status: 'reserved', area: '包间' },
  { id: 'T09', number: 'C2', seats: 10, status: 'available', area: '包间' },
  { id: 'T10', number: 'C3', seats: 12, status: 'occupied', area: '包间', currentOrder: 'ORD-004', guestCount: 8, startTime: '11:30' },
  { id: 'T11', number: 'D1', seats: 2, status: 'available', area: '行政酒廊' },
  { id: 'T12', number: 'D2', seats: 4, status: 'occupied', area: '行政酒廊', currentOrder: 'ORD-005', guestCount: 2, startTime: '15:00' },
];

const orders: OrderItem[] = [
  { id: 'ORD-001', table: 'A2', items: ['拿铁咖啡 x2', '提拉米苏 x1'], total: 128, status: 'served', time: '14:30', guest: '散客', chargeToRoom: '1208 豪华大床房' },
  { id: 'ORD-002', table: 'B1', items: ['宫保鸡丁 x1', '清炒时蔬 x1', '米饭 x3', '例汤 x1'], total: 186, status: 'preparing', time: '12:15', guest: '王先生' },
  { id: 'ORD-003', table: 'B3', items: ['红烧肉 x1', '蒸鲈鱼 x1', '蒜蓉西兰花 x1', '米饭 x5', '啤酒 x3'], total: 458, status: 'served', time: '12:45', guest: '李经理', chargeToRoom: 'AR-华为技术' },
  { id: 'ORD-004', table: 'C3', items: ['商务套餐 x8', '红酒 x2', '果盘 x1'], total: 1680, status: 'completed', time: '11:30', guest: '陈总', chargeToRoom: 'AR-腾讯科技' },
  { id: 'ORD-005', table: 'D2', items: ['美式咖啡 x1', '伯爵茶 x1', '芝士蛋糕 x1'], total: 98, status: 'pending', time: '15:00', guest: '305 行政套房客人' },
];

export default function FoodBeveragePage() {
  const [view, setView] = useState<'tables' | 'orders'>('tables');

  const tableStatusColors = {
    available: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    occupied: 'bg-blue-50 border-blue-200 text-blue-700',
    reserved: 'bg-violet-50 border-violet-200 text-violet-700',
    cleaning: 'bg-amber-50 border-amber-200 text-amber-700',
  };

  const tableStatusLabels = {
    available: '空闲',
    occupied: '用餐中',
    reserved: '已预订',
    cleaning: '清理中',
  };

  const orderStatusColors = {
    pending: 'bg-amber-50 text-amber-700',
    preparing: 'bg-blue-50 text-blue-700',
    served: 'bg-emerald-50 text-emerald-700',
    completed: 'bg-slate-50 text-slate-600',
  };

  const orderStatusLabels = {
    pending: '待处理',
    preparing: '制作中',
    served: '已上菜',
    completed: '已完成',
  };

  const stats = {
    total: tables.length,
    available: tables.filter((t) => t.status === 'available').length,
    occupied: tables.filter((t) => t.status === 'occupied').length,
    reserved: tables.filter((t) => t.status === 'reserved').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">餐饮管理</h1>
          <p className="text-sm text-muted-foreground mt-0.5">桌态管理、点餐收银、挂账到房</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> 新建点单
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-xs text-muted-foreground">总桌位</p>
          <p className="text-2xl font-semibold text-foreground mt-1 tabular-nums">{stats.total}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-xs text-muted-foreground">空闲</p>
          <p className="text-2xl font-semibold text-emerald-600 mt-1 tabular-nums">{stats.available}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-xs text-muted-foreground">用餐中</p>
          <p className="text-2xl font-semibold text-blue-600 mt-1 tabular-nums">{stats.occupied}</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-xs text-muted-foreground">今日营收</p>
          <p className="text-2xl font-semibold text-foreground mt-1 tabular-nums">¥2,550</p>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex gap-1 bg-muted/50 rounded-lg p-1 w-fit">
        <button onClick={() => setView('tables')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${view === 'tables' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>
          桌态总览
        </button>
        <button onClick={() => setView('orders')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${view === 'orders' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>
          订单列表
        </button>
      </div>

      {view === 'tables' && (
        <div className="space-y-4">
          {['大堂吧', '餐厅', '包间', '行政酒廊'].map((area) => (
            <div key={area}>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">{area}</h3>
              <div className="grid grid-cols-6 gap-3">
                {tables.filter((t) => t.area === area).map((table) => (
                  <div
                    key={table.id}
                    className={`rounded-xl border p-3 cursor-pointer transition-all hover:shadow-sm ${tableStatusColors[table.status]}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm">{table.number}</span>
                      <span className="text-[10px]">{table.seats}人桌</span>
                    </div>
                    <p className="text-xs mt-1 opacity-80">{tableStatusLabels[table.status]}</p>
                    {table.guestCount && (
                      <p className="text-[10px] mt-0.5 opacity-60">{table.guestCount}人 · {table.startTime}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'orders' && (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">订单号</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">桌号</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">菜品</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">客人</th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">金额</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">状态</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">时间</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">挂账</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{order.id}</td>
                    <td className="px-4 py-3 text-foreground/80">{order.table}</td>
                    <td className="px-4 py-3 text-foreground/70 text-xs max-w-[200px]">{order.items.join('、')}</td>
                    <td className="px-4 py-3 text-foreground/80">{order.guest}</td>
                    <td className="px-4 py-3 text-right font-medium text-foreground tabular-nums">¥{order.total}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${orderStatusColors[order.status]}`}>
                        {orderStatusLabels[order.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{order.time}</td>
                    <td className="px-4 py-3 text-xs text-foreground/70">{order.chargeToRoom || '-'}</td>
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
