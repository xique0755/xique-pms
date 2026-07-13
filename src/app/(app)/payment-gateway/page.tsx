'use client';

import { useState, useEffect } from 'react';
import {
  CreditCard, Wallet, Building2, CheckCircle2, XCircle, Clock,
  TrendingUp, DollarSign, Users, AlertTriangle, RefreshCw,
  ArrowUpRight, ArrowDownRight, Shield, Zap,
} from 'lucide-react';

interface GatewayStatus {
  wechat: {
    enabled: boolean;
    appId: string;
    spMchId: string;
    status: string;
    feeRate: number;
    todayTransactions: number;
    todayAmount: number;
  };
  alipay: {
    enabled: boolean;
    appId: string;
    isvPid: string;
    status: string;
    feeRate: number;
    todayTransactions: number;
    todayAmount: number;
  };
  summary: {
    todayAmount: number;
    todayFee: number;
    todayTransactions: number;
    totalAmount: number;
    totalFee: number;
    totalTransactions: number;
    activeHotels: number;
    pendingHotels: number;
  };
}

interface HotelPayment {
  hotelId: string;
  hotelName: string;
  subMchId?: string;
  alipaySubPid?: string;
  status: string;
  createdAt: string;
}

interface Transaction {
  id: string;
  hotelId: string;
  hotelName: string;
  channel: string;
  type: string;
  orderId: string;
  amount: number;
  fee: number;
  status: string;
  description: string;
  guestName?: string;
  roomNumber?: string;
  time: string;
}

export default function PaymentGatewayPage() {
  const [status, setStatus] = useState<GatewayStatus | null>(null);
  const [hotels, setHotels] = useState<HotelPayment[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'hotels' | 'transactions' | 'config'>('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/payment-gateway');
      const json = await res.json();
      if (json.success) {
        setStatus(json.data.gateway);
        setHotels(json.data.hotels);
        setTransactions(json.data.recentTransactions);
      }
    } catch (err) {
      console.error('Failed to fetch payment data:', err);
    }
    setLoading(false);
  };

  const statusColor = (s: string) => {
    if (s === 'online' || s === 'active' || s === 'success') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (s === 'pending') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    if (s === 'offline' || s === 'failed') return 'text-red-400 bg-red-500/10 border-red-500/20';
    if (s === 'refunded') return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
  };

  const channelIcon = (ch: string) => {
    if (ch === 'wechat') return '💚';
    if (ch === 'alipay') return '💙';
    return '💳';
  };

  const typeLabel = (t: string) => {
    const map: Record<string, string> = { payment: '收款', refund: '退款', settle: '结算' };
    return map[t] || t;
  };

  const typeColor = (t: string) => {
    if (t === 'payment') return 'text-emerald-400';
    if (t === 'refund') return 'text-red-400';
    if (t === 'settle') return 'text-blue-400';
    return 'text-slate-400';
  };

  if (loading || !status) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-6 h-6 animate-spin text-[#D4A853]" />
        <span className="ml-2 text-slate-400">加载支付网关数据...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <CreditCard className="w-7 h-7 text-[#D4A853]" />
            支付网关管理
          </h1>
          <p className="text-sm text-slate-400 mt-1">微信支付服务商 + 支付宝ISV 双渠道支付管理</p>
        </div>
        <button
          onClick={fetchData}
          className="px-4 py-2 rounded-lg bg-[#D4A853]/10 text-[#D4A853] border border-[#D4A853]/20 hover:bg-[#D4A853]/20 transition-colors flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          刷新
        </button>
      </div>

      {/* Gateway Status Banner */}
      <div className="glass-card rounded-xl p-4 border border-emerald-500/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-white font-medium">支付网关运行正常</div>
              <div className="text-xs text-slate-400">微信支付 + 支付宝 双渠道已上线</div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="text-center">
              <div className="text-emerald-400 font-bold">💚 微信</div>
              <div className="text-xs text-slate-400">已上线</div>
            </div>
            <div className="text-center">
              <div className="text-blue-400 font-bold">💙 支付宝</div>
              <div className="text-xs text-slate-400">已上线</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">今日收款</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-bold text-white">¥{status.summary.todayAmount.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">{status.summary.todayTransactions} 笔交易</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">累计收款</span>
            <DollarSign className="w-4 h-4 text-[#D4A853]" />
          </div>
          <div className="text-xl font-bold text-white">¥{status.summary.totalAmount.toLocaleString()}</div>
          <div className="text-xs text-slate-400 mt-1">{status.summary.totalTransactions} 笔交易</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">接入酒店</span>
            <Building2 className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-white">{status.summary.activeHotels} <span className="text-sm text-slate-400">/ {hotels.length}</span></div>
          <div className="text-xs text-slate-400 mt-1">{status.summary.pendingHotels} 家待接入</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">手续费收入</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-white">¥{status.summary.totalFee.toFixed(2)}</div>
          <div className="text-xs text-slate-400 mt-1">费率 0.6%</div>
        </div>
      </div>

      {/* Channel Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* WeChat Pay */}
        <div className="glass-card rounded-xl p-5 border border-emerald-500/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-xl">💚</div>
              <div>
                <div className="text-white font-medium">微信支付服务商</div>
                <div className="text-xs text-slate-400">WeChat Pay</div>
              </div>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs border ${statusColor(status.wechat.status)}`}>
              {status.wechat.status === 'online' ? '已上线' : status.wechat.status}
            </span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">AppID</span>
              <span className="text-white font-mono text-xs">{status.wechat.appId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">服务商商户号</span>
              <span className="text-white font-mono text-xs">{status.wechat.spMchId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">费率</span>
              <span className="text-white">{(status.wechat.feeRate * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">今日交易</span>
              <span className="text-emerald-400">{status.wechat.todayTransactions} 笔 / ¥{status.wechat.todayAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Alipay */}
        <div className="glass-card rounded-xl p-5 border border-blue-500/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-xl">💙</div>
              <div>
                <div className="text-white font-medium">支付宝 ISV</div>
                <div className="text-xs text-slate-400">Alipay ISV</div>
              </div>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs border ${statusColor(status.alipay.status)}`}>
              {status.alipay.status === 'online' ? '已上线' : status.alipay.status}
            </span>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">AppID</span>
              <span className="text-white font-mono text-xs">{status.alipay.appId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">ISV 商户号</span>
              <span className="text-white font-mono text-xs">{status.alipay.isvPid}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">费率</span>
              <span className="text-white">{(status.alipay.feeRate * 100).toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">今日交易</span>
              <span className="text-blue-400">{status.alipay.todayTransactions} 笔 / ¥{status.alipay.todayAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white/5 p-1 rounded-lg w-fit">
        {(['overview', 'hotels', 'transactions', 'config'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm transition-colors ${
              activeTab === tab
                ? 'bg-[#D4A853]/20 text-[#D4A853]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab === 'overview' ? '交易概览' : tab === 'hotels' ? '接入酒店' : tab === 'transactions' ? '交易明细' : '网关配置'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/5">
            <h3 className="text-white font-medium">最近交易</h3>
          </div>
          <div className="divide-y divide-white/5">
            {transactions.map(tx => (
              <div key={tx.id} className="p-4 flex items-center justify-between hover:bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{channelIcon(tx.channel)}</span>
                  <div>
                    <div className="text-white text-sm">{tx.description}</div>
                    <div className="text-xs text-slate-400">{tx.hotelName} · {tx.guestName || ''} {tx.roomNumber ? `(${tx.roomNumber})` : ''}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${tx.type === 'refund' ? 'text-red-400' : 'text-white'}`}>
                    {tx.type === 'refund' ? '-' : '+'}¥{tx.amount.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <span className={`text-xs ${typeColor(tx.type)}`}>{typeLabel(tx.type)}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${statusColor(tx.status)}`}>{tx.status === 'success' ? '成功' : tx.status === 'refunded' ? '已退' : tx.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'hotels' && (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/5">
            <h3 className="text-white font-medium">接入酒店列表</h3>
          </div>
          <div className="divide-y divide-white/5">
            {hotels.map(hotel => (
              <div key={hotel.hotelId} className="p-4 flex items-center justify-between hover:bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-slate-400" />
                  <div>
                    <div className="text-white text-sm">{hotel.hotelName}</div>
                    <div className="text-xs text-slate-400">
                      {hotel.subMchId && <span className="mr-3">微信子商户: {hotel.subMchId}</span>}
                      {hotel.alipaySubPid && <span>支付宝子PID: {hotel.alipaySubPid}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">接入时间: {hotel.createdAt}</span>
                  <span className={`px-2 py-1 rounded-full text-xs border ${statusColor(hotel.status)}`}>
                    {hotel.status === 'active' ? '已激活' : hotel.status === 'pending' ? '待接入' : hotel.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="glass-card rounded-xl overflow-hidden">
          <div className="p-4 border-b border-white/5">
            <h3 className="text-white font-medium">全部交易记录</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-slate-400 border-b border-white/5">
                  <th className="text-left p-3">时间</th>
                  <th className="text-left p-3">渠道</th>
                  <th className="text-left p-3">酒店</th>
                  <th className="text-left p-3">类型</th>
                  <th className="text-left p-3">描述</th>
                  <th className="text-right p-3">金额</th>
                  <th className="text-right p-3">手续费</th>
                  <th className="text-center p-3">状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {transactions.map(tx => (
                  <tr key={tx.id} className="hover:bg-white/[0.02]">
                    <td className="p-3 text-slate-300 text-xs">{tx.time}</td>
                    <td className="p-3">{channelIcon(tx.channel)}</td>
                    <td className="p-3 text-white text-xs">{tx.hotelName}</td>
                    <td className={`p-3 text-xs ${typeColor(tx.type)}`}>{typeLabel(tx.type)}</td>
                    <td className="p-3 text-slate-300 text-xs">{tx.description}</td>
                    <td className={`p-3 text-right font-mono ${tx.type === 'refund' ? 'text-red-400' : 'text-white'}`}>
                      {tx.type === 'refund' ? '-' : '+'}¥{tx.amount.toLocaleString()}
                    </td>
                    <td className="p-3 text-right text-slate-400 text-xs">¥{tx.fee.toFixed(2)}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-xs ${statusColor(tx.status)}`}>
                        {tx.status === 'success' ? '成功' : tx.status === 'refunded' ? '已退' : tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'config' && (
        <div className="space-y-4">
          <div className="glass-card rounded-xl p-5">
            <h3 className="text-white font-medium mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#D4A853]" />
              网关安全配置
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="text-sm text-slate-400">微信支付</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">日限额</span>
                    <span className="text-white">¥500,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">单笔限额</span>
                    <span className="text-white">¥50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">结算费率</span>
                    <span className="text-white">0.38%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">签名方式</span>
                    <span className="text-white">RSA-HMAC-SHA256</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-sm text-slate-400">支付宝</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">日限额</span>
                    <span className="text-white">¥500,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">单笔限额</span>
                    <span className="text-white">¥50,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">结算费率</span>
                    <span className="text-white">0.38%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">签名方式</span>
                    <span className="text-white">RSA2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5">
            <h3 className="text-white font-medium mb-4">盈利模型</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                <div className="text-emerald-400 text-lg font-bold">0.6%</div>
                <div className="text-slate-400 text-xs mt-1">向酒店收取费率</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                <div className="text-blue-400 text-lg font-bold">0.38%</div>
                <div className="text-slate-400 text-xs mt-1">渠道成本费率</div>
              </div>
              <div className="text-center p-3 rounded-lg bg-[#D4A853]/5 border border-[#D4A853]/10">
                <div className="text-[#D4A853] text-lg font-bold">0.22%</div>
                <div className="text-slate-400 text-xs mt-1">平台利润费率</div>
              </div>
            </div>
            <div className="mt-4 text-xs text-slate-400 text-center">
              每笔交易赚取 0.22% 差价 · 日均 ¥{status.summary.todayAmount.toLocaleString()} 交易 → 日利润约 ¥{(status.summary.todayAmount * 0.0022).toFixed(2)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
