'use client';

import { useState } from 'react';
import {
  Wallet,
  Zap,
  Plus,
  ArrowDownRight,
  ArrowUpRight,
  Search,
  Calendar,
  X,
  Check,
  Crown,
  Clock,
  TrendingUp,
  Info,
  CreditCard,
  Shield,
} from 'lucide-react';

// --- Types ---
interface CreditPackage {
  amount: number;
  price: number;
  popular?: boolean;
}

interface TransactionRecord {
  id: string;
  type: 'consume' | 'recharge';
  title: string;
  amount: number;
  balance: number;
  time: string;
  channel?: string;
}

// --- Mock Data ---
const creditPackages: CreditPackage[] = [
  { amount: 1000, price: 10 },
  { amount: 5000, price: 50, popular: true },
  { amount: 10000, price: 100 },
  { amount: 20000, price: 200 },
  { amount: 30000, price: 300 },
  { amount: 50000, price: 500 },
  { amount: 100000, price: 1000 },
  { amount: 200000, price: 2000 },
  { amount: 500000, price: 5000 },
];

const mockTransactions: TransactionRecord[] = [
  { id: 'C001', type: 'consume', title: 'AI 工作台 - 经营日报生成', amount: -50, balance: 950, time: '2026-07-10 14:30', channel: 'AI工作台' },
  { id: 'C002', type: 'consume', title: '智能定价 - 全房型自动调价', amount: -30, balance: 1000, time: '2026-07-10 10:15', channel: '智能定价' },
  { id: 'C003', type: 'consume', title: '小红书碰一碰 - 生成推文 x2', amount: -100, balance: 1030, time: '2026-07-09 16:45', channel: '小红书碰一碰' },
  { id: 'R001', type: 'recharge', title: '算力值充值', amount: 500, balance: 1130, time: '2026-07-09 09:00' },
  { id: 'C004', type: 'consume', title: 'AI 助手 - 运营分析', amount: -20, balance: 630, time: '2026-07-08 20:30', channel: 'AI助手' },
  { id: 'C005', type: 'consume', title: 'AI 直播 - 数字人生成', amount: -200, balance: 650, time: '2026-07-08 15:00', channel: 'AI直播' },
  { id: 'R002', type: 'recharge', title: '算力值充值', amount: 1000, balance: 850, time: '2026-07-07 10:00' },
  { id: 'C006', type: 'consume', title: '智能评价 - 批量回复生成', amount: -80, balance: -150, time: '2026-07-07 09:30', channel: '智能评价' },
];

// --- Components ---
function CreditRing({ percentage, label, value }: { percentage: number; label: string; value: string }) {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="40" fill="none"
            stroke="url(#goldGradient)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000"
          />
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#D4A853" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-white">{value}</span>
        </div>
      </div>
      <span className="text-sm text-[var(--text-secondary)] mt-2">{label}</span>
    </div>
  );
}

function RechargeModal({ onClose }: { onClose: () => void }) {
  const [selectedPackage, setSelectedPackage] = useState<number | null>(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card rounded-2xl p-6 w-full max-w-lg mx-4 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">充值算力值</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">
            <X size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        <p className="text-sm text-[var(--text-secondary)] mb-4">单价：¥0.01 / 算力值</p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {creditPackages.map((pkg, idx) => (
            <button
              key={pkg.amount}
              onClick={() => setSelectedPackage(idx)}
              className={`relative p-4 rounded-xl border text-center transition-all ${
                selectedPackage === idx
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white text-[10px] rounded-full">
                  热门
                </span>
              )}
              <p className="text-lg font-bold text-white">{pkg.amount.toLocaleString()}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">算力值</p>
              <p className="text-sm font-medium text-[#D4A853] mt-2">¥{pkg.price}</p>
            </button>
          ))}
        </div>

        <button
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
          onClick={onClose}
        >
          立即购买
        </button>
      </div>
    </div>
  );
}

// --- Main Page ---
export default function CreditWalletPage() {
  const [activeTab, setActiveTab] = useState<'consume' | 'recharge'>('consume');
  const [showRechargeModal, setShowRechargeModal] = useState(false);

  const filteredTransactions = mockTransactions.filter(
    (t) => (activeTab === 'consume' ? t.type === 'consume' : t.type === 'recharge')
  );

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">算力值钱包</h1>
        <p className="text-[var(--text-secondary)] mt-1">管理 AI 功能算力消耗与充值</p>
      </div>

      {/* Account Overview */}
      <div className="glass-card rounded-2xl p-6 mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-8">
            <CreditRing percentage={100} label="剩余授权额度" value="无限" />
            <div className="h-28 w-px bg-white/10" />
            <CreditRing percentage={65} label="个人账户余额" value="650" />
          </div>
          <div className="text-right">
            <div className="glass-card rounded-xl p-4 mb-3">
              <p className="text-xs text-[var(--text-secondary)] mb-1">所属授权</p>
              <p className="text-sm font-medium text-white flex items-center gap-2">
                <Crown size={14} className="text-[#D4A853]" />
                喜雀科技
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">无限额度</p>
            </div>
            <button
              onClick={() => setShowRechargeModal(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white rounded-xl hover:opacity-90 transition-opacity"
            >
              <Plus size={16} />
              充值
            </button>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1 p-1 bg-white/5 rounded-lg">
            <button
              onClick={() => setActiveTab('consume')}
              className={`px-4 py-1.5 rounded-md text-sm transition-colors ${
                activeTab === 'consume'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              消费明细
            </button>
            <button
              onClick={() => setActiveTab('recharge')}
              className={`px-4 py-1.5 rounded-md text-sm transition-colors ${
                activeTab === 'recharge'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'text-[var(--text-secondary)] hover:text-white'
              }`}
            >
              充值明细
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                placeholder="搜索单号..."
                className="pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50 w-48"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-white/10">
              <Calendar size={14} />
              时间范围
            </button>
            <button className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm hover:bg-blue-500/30">
              查询
            </button>
            <button className="px-4 py-2 bg-white/5 text-[var(--text-secondary)] rounded-lg text-sm hover:bg-white/10">
              重置
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-white/10">
          <table className="w-full">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">单号</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">描述</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">渠道</th>
                <th className="text-right px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">算力值</th>
                <th className="text-right px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">余额</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">时间</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <span className="text-sm text-[var(--text-secondary)] font-mono">{tx.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {tx.type === 'consume' ? (
                        <ArrowDownRight size={14} className="text-red-400" />
                      ) : (
                        <ArrowUpRight size={14} className="text-emerald-400" />
                      )}
                      <span className="text-sm text-white">{tx.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {tx.channel ? (
                      <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-[var(--text-secondary)]">
                        {tx.channel}
                      </span>
                    ) : (
                      <span className="text-xs text-[var(--text-secondary)]">-</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={`text-sm font-medium ${
                      tx.type === 'consume' ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      {tx.type === 'consume' ? '' : '+'}{tx.amount}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-sm text-white">{tx.balance}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-[var(--text-secondary)]">{tx.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm text-[var(--text-secondary)]">
            共 {filteredTransactions.length} 条记录
          </span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 bg-white/5 rounded text-sm text-[var(--text-secondary)] hover:bg-white/10">
              上一页
            </button>
            <span className="px-3 py-1 bg-blue-500/20 rounded text-sm text-blue-400">1</span>
            <button className="px-3 py-1 bg-white/5 rounded text-sm text-[var(--text-secondary)] hover:bg-white/10">
              下一页
            </button>
          </div>
        </div>
      </div>

      {/* Recharge Modal */}
      {showRechargeModal && <RechargeModal onClose={() => setShowRechargeModal(false)} />}
    </div>
  );
}
