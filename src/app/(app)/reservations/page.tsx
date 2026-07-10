'use client';

import { useEffect, useState, useMemo } from 'react';
import { Search, Plus, Filter, ChevronDown, Calendar, X } from 'lucide-react';
import {
  generateReservations,
  reservationStatusMap,
  sourceMap,
  type Reservation,
} from '@/lib/mock-data';
import { cn } from '@/lib/utils';

const roomTypes = ['豪华大床房', '行政套房', '标准双床房', '家庭房', '总统套房', '商务大床房'];

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [sourceFilter, setSourceFilter] = useState<string | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newForm, setNewForm] = useState({
    guestName: '',
    phone: '',
    roomType: '',
    roomNumber: '',
    checkIn: '',
    checkOut: '',
    source: 'direct' as Reservation['source'],
    notes: '',
  });

  useEffect(() => {
    setReservations(generateReservations());
    setMounted(true);
  }, []);

  const filteredReservations = useMemo(() => {
    return reservations.filter((res) => {
      if (statusFilter && res.status !== statusFilter) return false;
      if (sourceFilter && res.source !== sourceFilter) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          res.guestName.toLowerCase().includes(q) ||
          res.id.toLowerCase().includes(q) ||
          res.phone.includes(q) ||
          res.roomNumber?.includes(q)
        );
      }
      return true;
    });
  }, [reservations, statusFilter, sourceFilter, searchQuery]);

  const handleCheckIn = (res: Reservation) => {
    setReservations(prev => prev.map(r => r.id === res.id ? { ...r, status: 'checked-in' as const } : r));
  };

  const handleCheckOut = (res: Reservation) => {
    setReservations(prev => prev.map(r => r.id === res.id ? { ...r, status: 'checked-out' as const } : r));
  };

  const handleCancel = (res: Reservation) => {
    setReservations(prev => prev.map(r => r.id === res.id ? { ...r, status: 'cancelled' as const } : r));
  };

  const handleCreateReservation = () => {
    if (!newForm.guestName || !newForm.phone || !newForm.checkIn || !newForm.checkOut) return;
    const newRes: Reservation = {
      id: `R${Date.now().toString(36).toUpperCase()}`,
      guestName: newForm.guestName,
      phone: newForm.phone,
      roomType: newForm.roomType || '豪华大床房',
      roomNumber: newForm.roomNumber || undefined,
      checkIn: newForm.checkIn,
      checkOut: newForm.checkOut,
      source: newForm.source,
      status: 'confirmed',
      amount: Math.floor(Math.random() * 3000 + 800),
      createdAt: new Date().toISOString(),
      notes: newForm.notes || undefined,
    };
    setReservations(prev => [newRes, ...prev]);
    setShowNewForm(false);
    setNewForm({ guestName: '', phone: '', roomType: '', roomNumber: '', checkIn: '', checkOut: '', source: 'direct', notes: '' });
  };

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">预订管理</h1>
          <p className="text-sm text-muted-foreground mt-1">管理所有预订与入住记录</p>
        </div>
        <button
          onClick={() => setShowNewForm(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          新建预订
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索宾客姓名、订单号、手机号..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 focus:border-[#D4A853]/50 transition-all"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <div className="flex items-center gap-1.5">
            {(['confirmed', 'pending', 'checked-in', 'checked-out', 'cancelled'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(statusFilter === s ? null : s)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                  statusFilter === s
                    ? 'bg-[#D4A853] text-white'
                    : 'bg-card border border-border text-muted-foreground hover:text-foreground'
                )}
              >
                {reservationStatusMap[s].label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {(['direct', 'ctrip', 'meituan', 'booking', 'walk-in'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSourceFilter(sourceFilter === s ? null : s)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                sourceFilter === s
                  ? 'bg-[#D4A853] text-white'
                  : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {sourceMap[s]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">订单号</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">宾客姓名</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">联系电话</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">房型</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">房号</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">入住/退房</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">来源</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">金额</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">状态</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredReservations.map((res) => (
                <tr key={res.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{res.id}</td>
                  <td className="py-3 px-4 font-medium text-foreground">{res.guestName}</td>
                  <td className="py-3 px-4 text-muted-foreground tabular-nums">{res.phone}</td>
                  <td className="py-3 px-4 text-foreground">{res.roomType}</td>
                  <td className="py-3 px-4 text-foreground">{res.roomNumber || '-'}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">
                    <div>{res.checkIn}</div>
                    <div>{res.checkOut}</div>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{sourceMap[res.source]}</td>
                  <td className="py-3 px-4 text-foreground font-medium tabular-nums">¥{res.amount.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${reservationStatusMap[res.status]?.color || ''}`}>
                      {reservationStatusMap[res.status]?.label || res.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      {res.status === 'confirmed' && (
                        <>
                          <button
                            onClick={() => handleCheckIn(res)}
                            className="px-2 py-1 rounded text-xs text-[#D4A853] hover:bg-[#D4A853]/10 transition-colors"
                          >
                            入住
                          </button>
                          <button
                            onClick={() => handleCancel(res)}
                            className="px-2 py-1 rounded text-xs text-red-500 hover:bg-red-50 transition-colors"
                          >
                            取消
                          </button>
                        </>
                      )}
                      {res.status === 'checked-in' && (
                        <button
                          onClick={() => handleCheckOut(res)}
                          className="px-2 py-1 rounded text-xs text-emerald-600 hover:bg-emerald-50 transition-colors"
                        >
                          退房
                        </button>
                      )}
                      {res.status === 'pending' && (
                        <button
                          onClick={() => setReservations(prev => prev.map(r => r.id === res.id ? { ...r, status: 'confirmed' as const } : r))}
                          className="px-2 py-1 rounded text-xs text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          确认
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredReservations.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Calendar className="w-10 h-10 mb-3 opacity-30" />
            <p className="text-sm">暂无匹配的预订记录</p>
          </div>
        )}
      </div>

      {/* New Reservation Modal */}
      {showNewForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setShowNewForm(false)} />
          <div className="relative bg-card rounded-2xl border border-border shadow-2xl w-full max-w-lg p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">新建预订</h2>
              <button onClick={() => setShowNewForm(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">宾客姓名 *</label>
                <input
                  type="text"
                  placeholder="请输入姓名"
                  value={newForm.guestName}
                  onChange={(e) => setNewForm(prev => ({ ...prev, guestName: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">联系电话 *</label>
                <input
                  type="tel"
                  placeholder="请输入手机号"
                  value={newForm.phone}
                  onChange={(e) => setNewForm(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">房型选择</label>
                <select
                  value={newForm.roomType}
                  onChange={(e) => setNewForm(prev => ({ ...prev, roomType: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                >
                  <option value="">请选择房型</option>
                  {roomTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">订单来源</label>
                <select
                  value={newForm.source}
                  onChange={(e) => setNewForm(prev => ({ ...prev, source: e.target.value as Reservation['source'] }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                >
                  {Object.entries(sourceMap).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">入住日期 *</label>
                <input
                  type="date"
                  value={newForm.checkIn}
                  onChange={(e) => setNewForm(prev => ({ ...prev, checkIn: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">退房日期 *</label>
                <input
                  type="date"
                  value={newForm.checkOut}
                  onChange={(e) => setNewForm(prev => ({ ...prev, checkOut: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                />
              </div>
              <div className="col-span-2 space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">备注</label>
                <input
                  type="text"
                  placeholder="选填"
                  value={newForm.notes}
                  onChange={(e) => setNewForm(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowNewForm(false)}
                className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleCreateReservation}
                disabled={!newForm.guestName || !newForm.phone || !newForm.checkIn || !newForm.checkOut}
                className="px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                确认预订
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
