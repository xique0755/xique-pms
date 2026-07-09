'use client';

import { useEffect, useState } from 'react';
import { Wallet, CreditCard, Receipt, ArrowUpRight, ArrowDownLeft, Search, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'refund';
  category: string;
  amount: number;
  roomNumber?: string;
  guestName?: string;
  method: 'cash' | 'card' | 'wechat' | 'alipay';
  operator: string;
  time: string;
  status: 'completed' | 'pending';
}

const mockTransactions: Transaction[] = [
  { id: 'T001', type: 'income', category: '房费', amount: 1576, roomNumber: '801', guestName: '张伟', method: 'wechat', operator: '张明', time: '09:15', status: 'completed' },
  { id: 'T002', type: 'income', category: '押金', amount: 500, roomNumber: '1003', guestName: '李娜', method: 'card', operator: '张明', time: '10:20', status: 'completed' },
  { id: 'T003', type: 'expense', category: '退款', amount: 488, roomNumber: '505', guestName: '王芳', method: 'wechat', operator: '李华', time: '11:30', status: 'completed' },
  { id: 'T004', type: 'income', category: ' minibar', amount: 120, roomNumber: '1501', guestName: '赵磊', method: 'cash', operator: '李华', time: '12:45', status: 'completed' },
  { id: 'T005', type: 'income', category: '房费', amount: 3376, roomNumber: '1502', guestName: '陈静', method: 'alipay', operator: '王芳', time: '14:00', status: 'completed' },
  { id: 'T006', type: 'income', category: '押金', amount: 1000, roomNumber: '2001', guestName: '杨帆', method: 'card', operator: '王芳', time: '14:30', status: 'pending' },
  { id: 'T007', type: 'income', category: '会议室', amount: 2800, guestName: '某公司', method: 'card', operator: '张明', time: '15:00', status: 'completed' },
  { id: 'T008', type: 'expense', category: '赔偿', amount: 200, roomNumber: '603', guestName: '刘洋', method: 'cash', operator: '李华', time: '16:20', status: 'completed' },
];

const methodLabels: Record<string, string> = { cash: '现金', card: '银行卡', wechat: '微信', alipay: '支付宝' };
const typeLabels: Record<string, string> = { income: '收入', expense: '支出', refund: '退款' };

export default function FinancePage() {
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string | null>(null);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const totalIncome = mockTransactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = mockTransactions.filter((t) => t.type !== 'income').reduce((s, t) => s + t.amount, 0);
  const pendingAmount = mockTransactions.filter((t) => t.status === 'pending').reduce((s, t) => s + t.amount, 0);

  const filtered = mockTransactions.filter((t) => {
    if (typeFilter && t.type !== typeFilter) return false;
    if (searchQuery && !t.guestName?.includes(searchQuery) && !t.roomNumber?.includes(searchQuery) && !t.id.includes(searchQuery)) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">财务收银</h1>
          <p className="text-sm text-muted-foreground mt-1">收款、退款、押金管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
          <Plus className="w-4 h-4" />
          新增收款
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <ArrowDownLeft className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-muted-foreground">今日收入</span>
          </div>
          <div className="text-2xl font-bold text-emerald-600 tabular-nums">¥{totalIncome.toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <ArrowUpRight className="w-4 h-4 text-red-500" />
            <span className="text-xs text-muted-foreground">今日支出</span>
          </div>
          <div className="text-2xl font-bold text-red-600 tabular-nums">¥{totalExpense.toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Wallet className="w-4 h-4 text-[#D4A853]" />
            <span className="text-xs text-muted-foreground">净收入</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">¥{(totalIncome - totalExpense).toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Receipt className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-muted-foreground">待确认</span>
          </div>
          <div className="text-2xl font-bold text-amber-600 tabular-nums">¥{pendingAmount.toLocaleString()}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索宾客、房间号、流水号..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-card border border-border text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {(['income', 'expense', 'refund'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(typeFilter === t ? null : t)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                typeFilter === t ? 'bg-[#D4A853] text-white' : 'bg-card border border-border text-muted-foreground hover:text-foreground'
              )}
            >
              {typeLabels[t]}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/30 border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">流水号</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">类型</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">类别</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">金额</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">房间</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">宾客</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">支付方式</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">操作员</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">时间</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">状态</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{t.id}</td>
                <td className="py-3 px-4">
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium',
                    t.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                  )}>{typeLabels[t.type]}</span>
                </td>
                <td className="py-3 px-4 text-foreground">{t.category}</td>
                <td className={cn('py-3 px-4 font-medium tabular-nums', t.type === 'income' ? 'text-emerald-600' : 'text-red-600')}>
                  {t.type === 'income' ? '+' : '-'}¥{t.amount.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-foreground">{t.roomNumber || '-'}</td>
                <td className="py-3 px-4 text-foreground">{t.guestName || '-'}</td>
                <td className="py-3 px-4 text-muted-foreground">{methodLabels[t.method]}</td>
                <td className="py-3 px-4 text-muted-foreground">{t.operator}</td>
                <td className="py-3 px-4 text-muted-foreground">{t.time}</td>
                <td className="py-3 px-4">
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium',
                    t.status === 'completed' ? 'bg-gray-100 text-gray-600' : 'bg-amber-100 text-amber-700'
                  )}>{t.status === 'completed' ? '已完成' : '待确认'}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
