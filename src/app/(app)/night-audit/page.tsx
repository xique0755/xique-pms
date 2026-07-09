'use client';

import { useEffect, useState } from 'react';
import { Moon, CheckCircle2, AlertCircle, Clock, FileText, ChevronRight, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuditItem {
  id: string;
  label: string;
  description: string;
  status: 'completed' | 'warning' | 'pending';
  detail?: string;
}

const auditItems: AuditItem[] = [
  { id: 'a1', label: '房态核对', description: '核对所有房间状态与实际入住情况', status: 'completed', detail: '150间客房全部核对一致' },
  { id: 'a2', label: '营收对账', description: '核对当日所有收入与系统记录', status: 'completed', detail: '总收入 ¥67,450，核对无误' },
  { id: 'a3', label: '预订核实', description: '确认明日预订与未到预订', status: 'completed', detail: '明日预订 12 笔，未到 1 笔已标记' },
  { id: 'a4', label: '押金检查', description: '检查所有在住宾客押金余额', status: 'warning', detail: '3间房间押金不足，需补缴' },
  { id: 'a5', label: 'OTA订单对账', description: '核对OTA渠道订单与平台数据', status: 'completed', detail: '携程 18 笔、美团 12 笔核对一致' },
  { id: 'a6', label: '发票核对', description: '核对当日开票记录', status: 'completed', detail: '当日开票 8 张，金额 ¥12,400' },
  { id: 'a7', label: '系统日志', description: '检查系统操作日志异常', status: 'pending' },
  { id: 'a8', label: '日结封账', description: '执行日结操作，锁定当日数据', status: 'pending' },
];

export default function NightAuditPage() {
  const [mounted, setMounted] = useState(false);
  const [items, setItems] = useState<AuditItem[]>(auditItems);
  const [isAuditing, setIsAuditing] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const completedCount = items.filter((i) => i.status === 'completed').length;
  const warningCount = items.filter((i) => i.status === 'warning').length;
  const pendingCount = items.filter((i) => i.status === 'pending').length;
  const progress = Math.round((completedCount / items.length) * 100);

  const handleRunAudit = (id: string) => {
    setItems((prev) => prev.map((item) =>
      item.id === id ? { ...item, status: 'completed' as const, detail: '检查完成，无异常' } : item
    ));
  };

  const handleFinalize = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setItems((prev) => prev.map((item) => ({ ...item, status: 'completed' as const, detail: item.detail || '已确认' })));
      setIsAuditing(false);
    }, 2000);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">日结/夜审</h1>
          <p className="text-sm text-muted-foreground mt-1">每日营业数据核对与日结封账</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          当前营业日：2024-01-19
        </div>
      </div>

      {/* Progress */}
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Moon className="w-5 h-5 text-[#D4A853]" />
            <span className="text-sm font-semibold text-foreground">夜审进度</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 text-emerald-500"><CheckCircle2 className="w-3.5 h-3.5" /> 完成 {completedCount}</span>
            <span className="flex items-center gap-1 text-amber-500"><AlertCircle className="w-3.5 h-3.5" /> 警告 {warningCount}</span>
            <span className="flex items-center gap-1 text-muted-foreground"><Clock className="w-3.5 h-3.5" /> 待处理 {pendingCount}</span>
          </div>
        </div>
        <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#D4A853] to-[#E8C97A] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs text-muted-foreground mt-2 text-right">{progress}% 完成</div>
      </div>

      {/* Audit Items */}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                item.status === 'completed' ? 'bg-emerald-50' : item.status === 'warning' ? 'bg-amber-50' : 'bg-secondary'
              )}>
                {item.status === 'completed' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : item.status === 'warning' ? (
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                ) : (
                  <Clock className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">{item.label}</span>
                  <span className={cn('px-2 py-0.5 rounded-full text-[10px] font-medium',
                    item.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : item.status === 'warning' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'
                  )}>
                    {item.status === 'completed' ? '已完成' : item.status === 'warning' ? '需关注' : '待处理'}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">{item.description}</div>
                {item.detail && <div className="text-xs text-foreground/70 mt-1">{item.detail}</div>}
              </div>
              {item.status !== 'completed' && (
                <button
                  onClick={() => handleRunAudit(item.id)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#D4A853]/10 text-[#D4A853] hover:bg-[#D4A853]/20 transition-colors"
                >
                  执行
                  <ChevronRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Finalize Button */}
      {pendingCount === 0 && warningCount === 0 && (
        <div className="bg-card rounded-xl border border-[#D4A853]/30 p-5 text-center">
          <Shield className="w-8 h-8 text-[#D4A853] mx-auto mb-2" />
          <p className="text-sm font-semibold text-foreground">所有审核项目已完成</p>
          <p className="text-xs text-muted-foreground mt-1">确认无误后可执行日结封账</p>
          <button
            onClick={handleFinalize}
            disabled={isAuditing}
            className="mt-3 px-6 py-2.5 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors disabled:opacity-50"
          >
            {isAuditing ? '日结中...' : '执行日结封账'}
          </button>
        </div>
      )}
    </div>
  );
}
