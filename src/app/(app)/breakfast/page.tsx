'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Calendar, ChevronLeft, ChevronRight, Coffee, Users,
  CheckCircle2, Clock, AlertCircle, Filter
} from 'lucide-react';

interface BreakfastOrder {
  id: string;
  guestName: string;
  roomNo: string;
  date: string;
  count: number;
  type: '中式' | '西式' | '自助';
  status: 'pending' | 'served' | 'cancelled';
  time: string;
}

const mockOrders: BreakfastOrder[] = [
  { id: '1', guestName: '王建国', roomNo: '801', date: '2025-07-10', count: 2, type: '自助', status: 'served', time: '07:30' },
  { id: '2', guestName: '李小红', roomNo: '302', date: '2025-07-10', count: 1, type: '中式', status: 'served', time: '08:00' },
  { id: '3', guestName: '张明', roomNo: '505', date: '2025-07-10', count: 3, type: '自助', status: 'pending', time: '08:30' },
  { id: '4', guestName: '陈伟', roomNo: '203', date: '2025-07-10', count: 1, type: '西式', status: 'pending', time: '09:00' },
  { id: '5', guestName: '刘芳', roomNo: '608', date: '2025-07-10', count: 2, type: '中式', status: 'cancelled', time: '08:15' },
  { id: '6', guestName: '赵六', roomNo: '101', date: '2025-07-10', count: 4, type: '自助', status: 'pending', time: '09:30' },
];

export default function BreakfastPage() {
  const [orders, setOrders] = useState<BreakfastOrder[]>(mockOrders);
  const [dateFilter, setDateFilter] = useState('2025-07-10');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = orders.filter(o => {
    const matchDate = o.date === dateFilter;
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchDate && matchStatus;
  });

  const stats = {
    total: filtered.length,
    served: filtered.filter(o => o.status === 'served').length,
    pending: filtered.filter(o => o.status === 'pending').length,
    totalGuests: filtered.reduce((sum, o) => sum + o.count, 0),
  };

  const handleServe = (id: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: 'served' as const } : o));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">早餐管理</h1>
          <p className="text-sm text-[#6B7280] mt-1">含早房型核销、用餐统计、餐厅管理</p>
        </div>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F59E0B]/10 flex items-center justify-center">
              <Coffee className="w-5 h-5 text-[#F59E0B]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">今日订单</div>
              <div className="text-2xl font-bold">{stats.total}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">已用餐</div>
              <div className="text-2xl font-bold text-[#10B981]">{stats.served}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3B82F6]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">待用餐</div>
              <div className="text-2xl font-bold text-[#3B82F6]">{stats.pending}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4A853]/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-[#D4A853]" />
            </div>
            <div>
              <div className="text-sm text-[#6B7280]">用餐人数</div>
              <div className="text-2xl font-bold text-[#D4A853]">{stats.totalGuests}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 筛选 */}
      <Card className="mb-6">
        <CardContent className="pt-4">
          <div className="flex flex-wrap gap-3">
            <input
              type="date"
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm"
            >
              <option value="all">全部状态</option>
              <option value="pending">待用餐</option>
              <option value="served">已用餐</option>
              <option value="cancelled">已取消</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* 订单列表 */}
      <Card>
        <CardContent className="pt-4">
          <div className="space-y-3">
            {filtered.map(order => (
              <div key={order.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  order.status === 'served' ? 'bg-[#10B981]/10' :
                  order.status === 'pending' ? 'bg-[#3B82F6]/10' : 'bg-gray-100'
                }`}>
                  <Coffee className={`w-5 h-5 ${
                    order.status === 'served' ? 'text-[#10B981]' :
                    order.status === 'pending' ? 'text-[#3B82F6]' : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#1A1F2E]">{order.guestName}</span>
                    <Badge variant="outline" className="text-xs">{order.roomNo}房</Badge>
                    <Badge className={
                      order.status === 'served' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      order.status === 'pending' ? 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {order.status === 'served' ? '已用餐' : order.status === 'pending' ? '待用餐' : '已取消'}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1">
                    {order.type}早餐 × {order.count}人 · 预计 {order.time}
                  </div>
                </div>
                {order.status === 'pending' && (
                  <Button size="sm" className="bg-[#10B981] text-white" onClick={() => handleServe(order.id)}>
                    核销
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
