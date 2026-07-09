'use client';

import { useState } from 'react';
import { Smartphone, Globe, ExternalLink, CheckCircle2, XCircle, Settings, TrendingUp, ShoppingBag, Video, MessageCircle } from 'lucide-react';

interface DirectChannel {
  id: string;
  name: string;
  type: '微信小程序' | '抖音' | '小红书' | '官网';
  status: 'connected' | 'pending' | 'disconnected';
  followers: number;
  monthlyOrders: number;
  monthlyRevenue: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  features: string[];
}

const channels: DirectChannel[] = [
  {
    id: 'DC01', name: '喜雀酒店官方小程序', type: '微信小程序', status: 'connected',
    followers: 12580, monthlyOrders: 234, monthlyRevenue: 186400,
    icon: MessageCircle, color: 'bg-emerald-500',
    features: ['在线预订', '会员积分', '直销优惠', '公众号嵌入', '微信支付'],
  },
  {
    id: 'DC02', name: '喜雀酒店·抖音号', type: '抖音', status: 'connected',
    followers: 45200, monthlyOrders: 89, monthlyRevenue: 98600,
    icon: Video, color: 'bg-slate-800',
    features: ['短视频挂载', '直播订房', '来客日历房', '预售券', 'POI定位'],
  },
  {
    id: 'DC03', name: '喜雀酒店·小红书', type: '小红书', status: 'connected',
    followers: 28900, monthlyOrders: 56, monthlyRevenue: 62800,
    icon: ShoppingBag, color: 'bg-rose-500',
    features: ['笔记挂载', '品牌店铺', '直播预订', '一键装修同步', '种草转化'],
  },
  {
    id: 'DC04', name: '喜雀酒店官网', type: '官网', status: 'pending',
    followers: 0, monthlyOrders: 12, monthlyRevenue: 15600,
    icon: Globe, color: 'bg-blue-500',
    features: ['品牌展示', '在线预订', 'SEO优化', '最佳价格保证', '会员专享'],
  },
];

export default function DirectChannelPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">直销渠道</h1>
          <p className="text-sm text-muted-foreground mt-0.5">微信小程序、抖音、小红书、官网直销预订</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          接入新渠道
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '直销总粉丝', value: '86,680', sub: '全渠道合计' },
          { label: '本月直销订单', value: '391', sub: '占比 32.4%' },
          { label: '本月直销收入', value: '¥363,400', sub: '节省佣金 ¥36,340' },
          { label: '直销占比趋势', value: '+5.2%', sub: '较上月提升' },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border/50">
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="text-2xl font-semibold text-foreground mt-1.5 tabular-nums">{item.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{item.sub}</p>
          </div>
        ))}
      </div>

      {/* Channel Cards */}
      <div className="grid grid-cols-2 gap-4">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <div key={channel.id} className="bg-card rounded-xl border border-border/50 p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-lg ${channel.color} flex items-center justify-center`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{channel.name}</h3>
                    <p className="text-xs text-muted-foreground">{channel.type}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${channel.status === 'connected' ? 'bg-emerald-50 text-emerald-700' : channel.status === 'pending' ? 'bg-amber-50 text-amber-700' : 'bg-slate-50 text-slate-600'}`}>
                  {channel.status === 'connected' ? <CheckCircle2 className="h-3 w-3" /> : channel.status === 'pending' ? <Settings className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                  {channel.status === 'connected' ? '已连接' : channel.status === 'pending' ? '配置中' : '未连接'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                <div>
                  <p className="text-[10px] text-muted-foreground">粉丝/关注</p>
                  <p className="text-sm font-semibold text-foreground tabular-nums">{channel.followers > 0 ? channel.followers.toLocaleString() : '-'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">本月订单</p>
                  <p className="text-sm font-semibold text-foreground tabular-nums">{channel.monthlyOrders}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">本月收入</p>
                  <p className="text-sm font-semibold text-foreground tabular-nums">¥{channel.monthlyRevenue.toLocaleString()}</p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-border/30">
                <p className="text-[10px] text-muted-foreground mb-1.5">支持功能</p>
                <div className="flex flex-wrap gap-1">
                  {channel.features.map((f) => (
                    <span key={f} className="px-1.5 py-0.5 rounded bg-muted/50 text-[10px] text-foreground/60">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
