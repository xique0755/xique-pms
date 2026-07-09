'use client';

import { useState } from 'react';
import { FileCheck, AlertTriangle, CheckCircle2, XCircle, RefreshCw, Download, Filter, TrendingUp, TrendingDown, Minus, Clock, DollarSign, FileText, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data
const reconciliationSummary = {
  totalOrders: 156,
  matchedOrders: 148,
  unmatchedOrders: 5,
  amountDiscrepancy: 3,
  totalAmount: 89450,
  matchedAmount: 88120,
  discrepancyAmount: 1330,
  lastSync: '2026-07-09 14:30:00',
  status: 'completed' as const,
};

const channelStats = [
  { channel: '携程', color: 'bg-blue-500', orders: 45, matched: 44, discrepancy: 1, amount: 28900, discrepancyAmount: 280 },
  { channel: '美团', color: 'bg-yellow-500', orders: 38, matched: 38, discrepancy: 0, amount: 22800, discrepancyAmount: 0 },
  { channel: 'Booking', color: 'bg-indigo-500', orders: 28, matched: 26, discrepancy: 2, amount: 19600, discrepancyAmount: 560 },
  { channel: '飞猪', color: 'bg-orange-500', orders: 22, matched: 22, discrepancy: 0, amount: 11000, discrepancyAmount: 0 },
  { channel: '直销小程序', color: 'bg-amber-500', orders: 15, matched: 15, discrepancy: 0, amount: 5250, discrepancyAmount: 0 },
  { channel: '线下散客', color: 'bg-slate-500', orders: 8, matched: 3, discrepancy: 2, amount: 1900, discrepancyAmount: 490 },
];

const discrepancyOrders = [
  { id: 'D001', type: 'amount_mismatch', channel: '携程', platformOrderId: 'CT-20260709-001', localOrderId: 'ORD-20260709-045', guestName: '王明', roomType: '豪华大床房', platformAmount: 680, localAmount: 580, difference: 100, status: 'pending', date: '2026-07-09' },
  { id: 'D002', type: 'missing_local', channel: 'Booking', platformOrderId: 'BK-887234', localOrderId: '-', guestName: 'John Smith', roomType: '行政套房', platformAmount: 1280, localAmount: 0, difference: 1280, status: 'pending', date: '2026-07-09' },
  { id: 'D003', type: 'amount_mismatch', channel: 'Booking', platformOrderId: 'BK-887256', localOrderId: 'ORD-20260709-078', guestName: 'Emma Wilson', roomType: '双床房', platformAmount: 560, localAmount: 480, difference: 80, status: 'pending', date: '2026-07-09' },
  { id: 'D004', type: 'missing_platform', channel: '线下散客', platformOrderId: '-', localOrderId: 'ORD-20260709-089', guestName: '李华', roomType: '标准双床房', platformAmount: 0, localAmount: 380, difference: -380, status: 'pending', date: '2026-07-09' },
  { id: 'D005', type: 'amount_mismatch', channel: '携程', platformOrderId: 'CT-20260709-023', localOrderId: 'ORD-20260709-034', guestName: '张芳', roomType: '豪华双床房', platformAmount: 720, localAmount: 630, difference: 90, status: 'resolved', date: '2026-07-08' },
];

const reconciliationHistory = [
  { date: '2026-07-08', totalOrders: 142, matched: 140, discrepancy: 2, amount: 82300, status: 'completed' },
  { date: '2026-07-07', totalOrders: 138, matched: 138, discrepancy: 0, amount: 79500, status: 'completed' },
  { date: '2026-07-06', totalOrders: 155, matched: 152, discrepancy: 3, amount: 91200, status: 'completed' },
  { date: '2026-07-05', totalOrders: 148, matched: 146, discrepancy: 2, amount: 86700, status: 'completed' },
  { date: '2026-07-04', totalOrders: 162, matched: 160, discrepancy: 2, amount: 95400, status: 'completed' },
];

export default function ReconciliationPage() {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'discrepancies' | 'history'>('overview');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'amount_mismatch': return '金额不符';
      case 'missing_local': return '本地缺失';
      case 'missing_platform': return '平台缺失';
      case 'duplicate': return '重复订单';
      default: return type;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'amount_mismatch': return <DollarSign className="h-4 w-4" />;
      case 'missing_local': return <AlertTriangle className="h-4 w-4" />;
      case 'missing_platform': return <FileText className="h-4 w-4" />;
      case 'duplicate': return <XCircle className="h-4 w-4" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">自动对账中心</h1>
          <p className="text-sm text-gray-500 mt-1">跨平台订单自动比对，智能识别差异</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            上次同步: {reconciliationSummary.lastSync}
          </span>
          <button
            onClick={handleSync}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
              isSyncing
                ? 'bg-gray-100 text-gray-500'
                : 'bg-[#D4A853] text-white hover:bg-[#C49A45]'
            )}
          >
            <RefreshCw className={cn('h-4 w-4', isSyncing && 'animate-spin')} />
            {isSyncing ? '同步中...' : '立即对账'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Download className="h-4 w-4" />
            导出报告
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">总订单数</span>
            <FileCheck className="h-5 w-5 text-[#D4A853]" />
          </div>
          <div className="text-2xl font-bold text-[#1A1F2E]">{reconciliationSummary.totalOrders}</div>
          <div className="text-xs text-gray-500 mt-1">匹配 {reconciliationSummary.matchedOrders} 笔</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">匹配成功</span>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-emerald-600">{reconciliationSummary.matchedOrders}</div>
          <div className="text-xs text-gray-500 mt-1">
            匹配率 {((reconciliationSummary.matchedOrders / reconciliationSummary.totalOrders) * 100).toFixed(1)}%
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">差异订单</span>
            <AlertTriangle className="h-5 w-5 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-600">{reconciliationSummary.unmatchedOrders + reconciliationSummary.amountDiscrepancy}</div>
          <div className="text-xs text-gray-500 mt-1">需人工核实</div>
        </div>
        <div className="bg-white rounded-xl p-5 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">差异金额</span>
            <DollarSign className="h-5 w-5 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-600">¥{reconciliationSummary.discrepancyAmount.toLocaleString()}</div>
          <div className="text-xs text-gray-500 mt-1">
            差异率 {((reconciliationSummary.discrepancyAmount / reconciliationSummary.totalAmount) * 100).toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { key: 'overview', label: '渠道概览' },
          { key: 'discrepancies', label: `差异订单 (${discrepancyOrders.filter(o => o.status === 'pending').length})` },
          { key: 'history', label: '对账历史' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSelectedTab(tab.key as 'overview' | 'discrepancies' | 'history')}
            className={cn(
              'px-4 py-2 rounded-md text-sm font-medium transition-all',
              selectedTab === tab.key
                ? 'bg-white text-[#1A1F2E] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {selectedTab === 'overview' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-[#1A1F2E]">各渠道对账情况</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">渠道</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">订单数</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">已匹配</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">差异</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">总金额</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">差异金额</th>
                  <th className="text-center px-5 py-3 text-xs font-medium text-gray-500 uppercase">状态</th>
                </tr>
              </thead>
              <tbody>
                {channelStats.map((stat, index) => (
                  <tr key={index} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn('w-2 h-2 rounded-full', stat.color)} />
                        <span className="font-medium text-[#1A1F2E]">{stat.channel}</span>
                      </div>
                    </td>
                    <td className="text-right px-5 py-4 text-[#1A1F2E]">{stat.orders}</td>
                    <td className="text-right px-5 py-4 text-emerald-600">{stat.matched}</td>
                    <td className="text-right px-5 py-4">
                      <span className={cn('font-medium', stat.discrepancy > 0 ? 'text-amber-600' : 'text-gray-400')}>
                        {stat.discrepancy}
                      </span>
                    </td>
                    <td className="text-right px-5 py-4 text-[#1A1F2E]">¥{stat.amount.toLocaleString()}</td>
                    <td className="text-right px-5 py-4">
                      <span className={cn('font-medium', stat.discrepancyAmount > 0 ? 'text-rose-600' : 'text-gray-400')}>
                        ¥{stat.discrepancyAmount.toLocaleString()}
                      </span>
                    </td>
                    <td className="text-center px-5 py-4">
                      <span className={cn(
                        'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
                        stat.discrepancy === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      )}>
                        {stat.discrepancy === 0 ? (
                          <><CheckCircle2 className="h-3 w-3" /> 完全匹配</>
                        ) : (
                          <><AlertTriangle className="h-3 w-3" /> 有差异</>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Discrepancies Tab */}
      {selectedTab === 'discrepancies' && (
        <div className="space-y-3">
          {discrepancyOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl border border-gray-100 p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    order.type === 'amount_mismatch' ? 'bg-amber-50 text-amber-600' :
                    order.type === 'missing_local' ? 'bg-rose-50 text-rose-600' :
                    'bg-orange-50 text-orange-600'
                  )}>
                    {getTypeIcon(order.type)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-[#1A1F2E]">{order.guestName}</span>
                      <span className={cn(
                        'px-2 py-0.5 rounded text-xs font-medium',
                        order.type === 'amount_mismatch' ? 'bg-amber-50 text-amber-700' :
                        order.type === 'missing_local' ? 'bg-rose-50 text-rose-700' :
                        'bg-orange-50 text-orange-700'
                      )}>
                        {getTypeLabel(order.type)}
                      </span>
                      <span className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600">{order.channel}</span>
                    </div>
                    <div className="text-sm text-gray-500 mb-2">
                      {order.roomType} · {order.date}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-500">平台订单: <span className="text-[#1A1F2E] font-mono">{order.platformOrderId}</span></span>
                      <ArrowRight className="h-3 w-3 text-gray-400" />
                      <span className="text-gray-500">本地订单: <span className="text-[#1A1F2E] font-mono">{order.localOrderId}</span></span>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <span className="text-gray-500">平台金额: <span className="font-medium text-[#1A1F2E]">¥{order.platformAmount}</span></span>
                      <span className="text-gray-500">本地金额: <span className="font-medium text-[#1A1F2E]">¥{order.localAmount}</span></span>
                      <span className="text-rose-600 font-medium">差异: ¥{order.difference}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {order.status === 'pending' ? (
                    <>
                      <button className="px-3 py-1.5 text-xs font-medium text-[#D4A853] border border-[#D4A853] rounded-lg hover:bg-[#FFF9ED]">
                        标记已处理
                      </button>
                      <button className="px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                        忽略
                      </button>
                    </>
                  ) : (
                    <span className="flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-medium">
                      <CheckCircle2 className="h-3 w-3" /> 已处理
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* History Tab */}
      {selectedTab === 'history' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-semibold text-[#1A1F2E]">对账历史记录</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">日期</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">总订单</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">匹配成功</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">差异</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">总金额</th>
                  <th className="text-center px-5 py-3 text-xs font-medium text-gray-500 uppercase">状态</th>
                  <th className="text-center px-5 py-3 text-xs font-medium text-gray-500 uppercase">操作</th>
                </tr>
              </thead>
              <tbody>
                {reconciliationHistory.map((record, index) => (
                  <tr key={index} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-5 py-4 font-medium text-[#1A1F2E]">{record.date}</td>
                    <td className="text-right px-5 py-4 text-[#1A1F2E]">{record.totalOrders}</td>
                    <td className="text-right px-5 py-4 text-emerald-600">{record.matched}</td>
                    <td className="text-right px-5 py-4">
                      <span className={cn('font-medium', record.discrepancy > 0 ? 'text-amber-600' : 'text-gray-400')}>
                        {record.discrepancy}
                      </span>
                    </td>
                    <td className="text-right px-5 py-4 text-[#1A1F2E]">¥{record.amount.toLocaleString()}</td>
                    <td className="text-center px-5 py-4">
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                        <CheckCircle2 className="h-3 w-3" /> 已完成
                      </span>
                    </td>
                    <td className="text-center px-5 py-4">
                      <button className="text-sm text-[#D4A853] hover:underline">查看报告</button>
                    </td>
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
