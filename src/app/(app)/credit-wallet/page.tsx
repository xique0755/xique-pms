'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Wallet, Zap, Plus, ArrowDownRight, ArrowUpRight, Search,
  Calendar, X, Check, Crown, Clock, TrendingUp, Info,
  CreditCard, Shield, BarChart3, RefreshCw, Gift,
  ChevronRight, Sparkles, Brain, PenTool, Radio, BookOpen,
  MessageSquare, Image, Globe, Calculator,
} from 'lucide-react';

// --- Types ---
interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  bonus: number;
  popular?: boolean;
  tag?: string;
}

interface Transaction {
  id: string;
  type: 'consume' | 'recharge' | 'gift' | 'refund';
  title: string;
  amount: number;
  balance: number;
  time: string;
  channel?: string;
  model?: string;
  tokens?: number;
}

interface BalanceData {
  remaining: number;
  total: number;
  used: number;
  companyCredits: number;
  level: string;
}

interface StatsData {
  todayConsume: number;
  totalConsume: number;
  totalRecharge: number;
  channelStats: Record<string, number>;
}

interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  description: string;
  costPerKToken: number;
}

interface FeatureCost {
  credits: number;
  label: string;
  model?: string;
}

// --- Components ---
function CreditRing({ percentage, label, value, color = 'blue' }: {
  percentage: number; label: string; value: string; color?: string;
}) {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (percentage / 100) * circumference;
  const strokeColor = color === 'gold' ? '#D4A853' : color === 'green' ? '#10B981' : '#3B82F6';

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="40" fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-white">{value}</span>
        </div>
      </div>
      <span className="text-sm text-[var(--text-secondary)] mt-2">{label}</span>
    </div>
  );
}

function RechargeModal({ packages, onClose, onSuccess }: {
  packages: CreditPackage[];
  onClose: () => void;
  onSuccess: (credits: number, balance: number) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [result, setResult] = useState<{ credits: number; balance: number; price: number } | null>(null);

  const handleRecharge = async () => {
    const pkg = packages[selectedIdx];
    if (!pkg) return;

    setLoading(true);
    try {
      const res = await fetch('/api/credit/recharge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageId: pkg.id }),
      });
      const data = await res.json();

      if (data.success) {
        setResult({
          credits: data.data.credits,
          balance: data.data.balance,
          price: data.data.package.price,
        });
        setSuccess(true);
        onSuccess(data.data.credits, data.data.balance);
      }
    } catch (error) {
      console.error('充值失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card rounded-2xl p-6 w-full max-w-2xl mx-4 border border-white/10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">充值算力值</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">
            <X size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        {!success ? (
          <>
            <p className="text-sm text-[var(--text-secondary)] mb-4">
              算力值用于所有 AI 功能调用，充值后立即到账
            </p>

            <div className="grid grid-cols-3 gap-3 mb-6">
              {packages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative p-4 rounded-xl border text-center transition-all ${
                    selectedIdx === idx
                      ? 'border-blue-500 bg-blue-500/10'
                      : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white text-[10px] rounded-full">
                      热门
                    </span>
                  )}
                  {pkg.tag && (
                    <span className="absolute -top-2 right-2 px-2 py-0.5 bg-amber-500/20 text-amber-400 text-[10px] rounded-full">
                      {pkg.tag}
                    </span>
                  )}
                  <p className="text-lg font-bold text-white">{pkg.credits.toLocaleString()}</p>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">算力值</p>
                  {pkg.bonus > 0 && (
                    <p className="text-xs text-emerald-400 mt-1 flex items-center justify-center gap-1">
                      <Gift size={10} /> 赠送 {pkg.bonus.toLocaleString()}
                    </p>
                  )}
                  <p className="text-sm font-medium text-[#D4A853] mt-2">
                    ¥{pkg.price.toLocaleString()}
                  </p>
                  <p className="text-[10px] text-[var(--text-secondary)] mt-0.5">
                    ¥{(pkg.price / (pkg.credits + pkg.bonus)).toFixed(4)}/点
                  </p>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-4 p-3 bg-white/5 rounded-lg">
              <Info size={16} className="text-blue-400 shrink-0" />
              <p className="text-xs text-[var(--text-secondary)]">
                算力值长期有效，所有 AI 功能统一计费。企业授权额度不受个人余额影响。
              </p>
            </div>

            <button
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white font-medium rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
              onClick={handleRecharge}
              disabled={loading}
            >
              {loading ? '处理中...' : `立即支付 ¥${packages[selectedIdx]?.price.toLocaleString()}`}
            </button>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <Check size={32} className="text-emerald-400" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">充值成功</h4>
            <p className="text-[var(--text-secondary)] mb-1">
              到账 <span className="text-emerald-400 font-bold">{result?.credits.toLocaleString()}</span> 算力值
            </p>
            <p className="text-[var(--text-secondary)] mb-6">
              当前余额 <span className="text-white font-bold">{result?.balance.toLocaleString()}</span> 算力值
            </p>
            <button
              onClick={onClose}
              className="px-8 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20"
            >
              完成
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main Page ---
export default function CreditWalletPage() {
  const [activeTab, setActiveTab] = useState<'consume' | 'recharge' | 'pricing' | 'models'>('consume');
  const [showRechargeModal, setShowRechargeModal] = useState(false);
  const [balance, setBalance] = useState<BalanceData | null>(null);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [packages, setPackages] = useState<CreditPackage[]>([]);
  const [models, setModels] = useState<ModelInfo[]>([]);
  const [featureCosts, setFeatureCosts] = useState<Record<string, FeatureCost>>({});
  const [loading, setLoading] = useState(true);
  const [txType, setTxType] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = useCallback(async () => {
    try {
      const [balanceRes, txRes] = await Promise.all([
        fetch('/api/credit/balance'),
        fetch(`/api/credit/transactions${txType ? `?type=${txType}` : ''}`),
      ]);

      const balanceData = await balanceRes.json();
      const txData = await txRes.json();

      if (balanceData.success) {
        setBalance(balanceData.data.balance);
        setStats(balanceData.data.stats);
        setPackages(balanceData.data.packages);
        setModels(balanceData.data.models);
        setFeatureCosts(balanceData.data.featureCosts);
      }
      if (txData.success) {
        setTransactions(txData.data.transactions);
      }
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  }, [txType]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleRechargeSuccess = (_credits: number, newBalance: number) => {
    if (balance) {
      setBalance({ ...balance, remaining: newBalance });
    }
    fetchData();
  };

  const usagePercent = balance ? Math.min((balance.used / balance.total) * 100, 100) : 0;

  const featureIconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
    'ai-chat': MessageSquare,
    'ai-daily-report': BarChart3,
    'ai-pricing': Calculator,
    'ai-review-reply': PenTool,
    'ai-xiaohongshu': BookOpen,
    'ai-batch-reply': PenTool,
    'ai-forecast': TrendingUp,
    'ai-digital-human': Radio,
    'ai-image-gen': Image,
    'ai-knowledge': BookOpen,
    'ai-translate': Globe,
    'ai-summary': Brain,
  };

  const channelColors: Record<string, string> = {
    'AI工作台': 'text-blue-400',
    '智能定价': 'text-emerald-400',
    '小红书碰一碰': 'text-pink-400',
    'AI助手': 'text-purple-400',
    'AI直播': 'text-red-400',
    '智能评价': 'text-amber-400',
  };

  if (loading) {
    return (
      <div className="p-6 max-w-[1400px] mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 bg-white/10 rounded" />
          <div className="h-48 bg-white/5 rounded-2xl" />
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-white/5 rounded-xl" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">算力值钱包</h1>
          <p className="text-[var(--text-secondary)] mt-1">管理 AI 功能算力消耗与充值</p>
        </div>
        <button
          onClick={() => fetchData()}
          className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-[var(--text-secondary)] hover:bg-white/10"
        >
          <RefreshCw size={14} />
          刷新
        </button>
      </div>

      {/* Account Overview */}
      <div className="glass-card rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-8">
            <CreditRing
              percentage={100}
              label="企业授权额度"
              value="无限"
              color="gold"
            />
            <div className="h-28 w-px bg-white/10" />
            <CreditRing
              percentage={usagePercent}
              label="个人账户余额"
              value={balance?.remaining.toLocaleString() || '0'}
              color="blue"
            />
            <div className="h-28 w-px bg-white/10" />
            <div className="space-y-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{stats?.todayConsume || 0}</p>
                <p className="text-xs text-[var(--text-secondary)]">今日消耗</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-400">{stats?.totalRecharge.toLocaleString() || '0'}</p>
                <p className="text-xs text-[var(--text-secondary)]">累计充值</p>
              </div>
            </div>
          </div>
          <div className="text-right space-y-3">
            <div className="glass-card rounded-xl p-4">
              <p className="text-xs text-[var(--text-secondary)] mb-1">所属授权</p>
              <p className="text-sm font-medium text-white flex items-center gap-2 justify-end">
                <Crown size={14} className="text-[#D4A853]" />
                喜雀科技
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-1">无限额度</p>
            </div>
            <button
              onClick={() => setShowRechargeModal(true)}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white rounded-xl hover:opacity-90 transition-opacity ml-auto"
            >
              <Plus size={16} />
              充值
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      {stats && Object.keys(stats.channelStats).length > 0 && (
        <div className="grid grid-cols-6 gap-3 mb-6">
          {Object.entries(stats.channelStats).map(([channel, amount]) => (
            <div key={channel} className="glass-card rounded-xl p-3 text-center">
              <p className={`text-lg font-bold ${channelColors[channel] || 'text-white'}`}>
                {amount}
              </p>
              <p className="text-[10px] text-[var(--text-secondary)] mt-1 truncate">{channel}</p>
            </div>
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-white/5 rounded-lg mb-6 w-fit">
        {[
          { key: 'consume', label: '消费明细', icon: ArrowDownRight },
          { key: 'recharge', label: '充值明细', icon: ArrowUpRight },
          { key: 'pricing', label: '功能定价', icon: CreditCard },
          { key: 'models', label: '模型配置', icon: Brain },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-colors ${
              activeTab === tab.key
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-[var(--text-secondary)] hover:text-white'
            }`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Transaction Tabs */}
      {(activeTab === 'consume' || activeTab === 'recharge') && (
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
                <input
                  type="text"
                  placeholder="搜索单号..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50 w-48"
                />
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full">
              <thead>
                <tr className="bg-white/[0.03]">
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">单号</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">描述</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">渠道</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">模型</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">算力值</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">余额</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">时间</th>
                </tr>
              </thead>
              <tbody>
                {transactions
                  .filter(t => {
                    if (activeTab === 'consume' && (t.type === 'recharge')) return false;
                    if (activeTab === 'recharge' && t.type === 'consume') return false;
                    if (searchQuery && !t.id.includes(searchQuery) && !t.title.includes(searchQuery)) return false;
                    return true;
                  })
                  .map((tx) => (
                  <tr key={tx.id} className="border-t border-white/5 hover:bg-white/[0.02]">
                    <td className="px-4 py-3">
                      <span className="text-sm text-[var(--text-secondary)] font-mono">{tx.id}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {tx.type === 'consume' ? (
                          <ArrowDownRight size={14} className="text-red-400" />
                        ) : tx.type === 'gift' ? (
                          <Gift size={14} className="text-amber-400" />
                        ) : (
                          <ArrowUpRight size={14} className="text-emerald-400" />
                        )}
                        <span className="text-sm text-white">{tx.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {tx.channel ? (
                        <span className={`text-xs px-2 py-0.5 rounded bg-white/5 ${channelColors[tx.channel] || 'text-[var(--text-secondary)]'}`}>
                          {tx.channel}
                        </span>
                      ) : (
                        <span className="text-xs text-[var(--text-secondary)]">-</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {tx.model ? (
                        <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">
                          {tx.model}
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
        </div>
      )}

      {/* Pricing Tab */}
      {activeTab === 'pricing' && (
        <div className="space-y-6">
          {/* Feature Cost Table */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
              <Zap size={16} className="text-[#D4A853]" />
              功能消耗定价
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {Object.entries(featureCosts).map(([key, config]) => {
                const Icon = featureIconMap[key] || Sparkles;
                return (
                  <div key={key} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                      <Icon size={18} className="text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{config.label}</p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        模型: {config.model || 'auto'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#D4A853]">{config.credits}</p>
                      <p className="text-[10px] text-[var(--text-secondary)]">算力值/次</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recharge Packages */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
              <CreditCard size={16} className="text-blue-400" />
              充值套餐
            </h3>
            <div className="grid grid-cols-5 gap-3">
              {packages.map((pkg) => (
                <div key={pkg.id} className={`p-4 rounded-xl border text-center ${
                  pkg.popular
                    ? 'border-blue-500/50 bg-blue-500/5'
                    : 'border-white/10 bg-white/[0.02]'
                }`}>
                  {pkg.popular && (
                    <span className="inline-block px-2 py-0.5 bg-gradient-to-r from-blue-500 to-[#D4A853] text-white text-[10px] rounded-full mb-2">
                      热门
                    </span>
                  )}
                  <p className="text-sm font-medium text-white">{pkg.name}</p>
                  <p className="text-xl font-bold text-white mt-2">{pkg.credits.toLocaleString()}</p>
                  <p className="text-xs text-[var(--text-secondary)]">算力值</p>
                  {pkg.bonus > 0 && (
                    <p className="text-xs text-emerald-400 mt-1">+{pkg.bonus.toLocaleString()} 赠送</p>
                  )}
                  <p className="text-lg font-bold text-[#D4A853] mt-2">¥{pkg.price.toLocaleString()}</p>
                  <p className="text-[10px] text-[var(--text-secondary)]">
                    ¥{(pkg.price / (pkg.credits + pkg.bonus)).toFixed(4)}/点
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Models Tab */}
      {activeTab === 'models' && (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
              <Brain size={16} className="text-purple-400" />
              AI 模型配置
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {models.map((model) => (
                <div key={model.id} className="p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{model.name}</h4>
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">
                      {model.provider}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] mb-3">{model.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--text-secondary)]">
                      成本: <span className="text-[#D4A853] font-medium">¥{model.costPerKToken}/千token</span>
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      上下文: <span className="text-white font-medium">{(model.costPerKToken > 0 ? (model.costPerKToken === 0.003 ? '64K' : model.costPerKToken === 0.012 ? '128K' : '32K') : '32K')}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Business Model */}
          <div className="glass-card rounded-2xl p-6 border border-[#D4A853]/20">
            <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-[#D4A853]" />
              盈利模型
            </h3>
            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-[#D4A853]">收入来源</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">算力差价</span>
                    <span className="text-sm font-medium text-emerald-400">70%~85% 毛利</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">套餐溢价</span>
                    <span className="text-sm font-medium text-emerald-400">锁定长期消费</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">功能分级</span>
                    <span className="text-sm font-medium text-emerald-400">高级功能付费</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-[#D4A853]">成本结构</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">豆包 API</span>
                    <span className="text-sm text-white">¥0.008/千token</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">DeepSeek API</span>
                    <span className="text-sm text-white">¥0.003/千token</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">通义千问 API</span>
                    <span className="text-sm text-white">¥0.005/千token</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-[#D4A853]">关键指标</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">每算力值≈</span>
                    <span className="text-sm text-white">3000 tokens</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">平均售价</span>
                    <span className="text-sm text-[#D4A853]">¥0.01~0.083/点</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white/5 rounded-lg">
                    <span className="text-sm text-[var(--text-secondary)]">平均成本</span>
                    <span className="text-sm text-red-400">¥0.001~0.005/点</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recharge Modal */}
      {showRechargeModal && (
        <RechargeModal
          packages={packages}
          onClose={() => setShowRechargeModal(false)}
          onSuccess={handleRechargeSuccess}
        />
      )}
    </div>
  );
}
