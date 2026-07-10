'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Globe, Bot, Play, Pause, Square, RefreshCw, ChevronLeft, ChevronRight,
  Lock, Shield, Eye, Zap, CheckCircle2, AlertCircle, Loader2,
  Search, Star, ExternalLink, Monitor, Smartphone, Tablet
} from 'lucide-react';

interface BrowserTab {
  id: string;
  title: string;
  url: string;
  favicon?: string;
  active: boolean;
}

interface AIAction {
  id: string;
  description: string;
  status: 'suggested' | 'executing' | 'completed' | 'blocked';
  requiresConfirm: boolean;
}

const presetChannels = [
  { name: '携程', url: 'ebooking.ctrip.com', color: '#2577E3', icon: '🏨' },
  { name: '美团', url: 'ebooking.meituan.com', color: '#FFD43B', icon: '🍊' },
  { name: '飞猪', url: 'hotel.fliggy.com', color: '#FF6A00', icon: '🐷' },
  { name: '抖音', url: 'hotel.jinritemai.com', color: '#000000', icon: '🎵' },
  { name: '小红书', url: 'pgy.xiaohongshu.com', color: '#FE2C55', icon: '📕' },
  { name: 'Booking', url: 'admin.booking.com', color: '#003580', icon: '🌍' },
];

export default function AIBrowserPage() {
  const [currentUrl, setCurrentUrl] = useState('https://ebooking.ctrip.com');
  const [tabs, setTabs] = useState<BrowserTab[]>([
    { id: '1', title: '携程 eBooking', url: 'https://ebooking.ctrip.com', active: true },
    { id: '2', title: '美团 eBooking', url: 'https://ebooking.meituan.com', active: false },
  ]);
  const [aiActions, setAiActions] = useState<AIAction[]>([
    { id: '1', description: '检测到 3 条未回复点评，建议 AI 生成回复', status: 'suggested', requiresConfirm: true },
    { id: '2', description: '发现今日房价低于竞品均价 15%，建议调价', status: 'suggested', requiresConfirm: true },
    { id: '3', description: '自动同步房态数据到 PMS', status: 'completed', requiresConfirm: false },
  ]);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(true);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const handleQuickOpen = (channel: typeof presetChannels[0]) => {
    setCurrentUrl(`https://${channel.url}`);
    const existing = tabs.find(t => t.url.includes(channel.url));
    if (!existing) {
      setTabs([...tabs.map(t => ({ ...t, active: false })), {
        id: Date.now().toString(),
        title: `${channel.name} 后台`,
        url: `https://${channel.url}`,
        active: true,
      }]);
    }
  };

  const handleAIAction = (actionId: string, action: 'execute' | 'skip' | 'confirm') => {
    setAiActions(actions => actions.map(a => {
      if (a.id !== actionId) return a;
      if (action === 'execute') return { ...a, status: 'executing' as const };
      if (action === 'confirm') return { ...a, status: 'completed' as const };
      return { ...a, status: 'blocked' as const };
    }));
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
              <Globe className="w-5 h-5 text-white" />
            </div>
            AI 浏览器
          </h1>
          <p className="text-slate-500 mt-1">内嵌渠道后台，AI 读取页面上下文，跨网页执行酒店经营动作</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
            <Shield className="w-3 h-3 mr-1" />
            安全沙箱
          </Badge>
        </div>
      </div>

      {/* Quick Channel Access */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2">
        <span className="text-sm text-slate-500 flex-shrink-0">快速打开：</span>
        {presetChannels.map((channel, i) => (
          <button
            key={i}
            onClick={() => handleQuickOpen(channel)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50 transition-all flex-shrink-0"
          >
            <span>{channel.icon}</span>
            <span className="text-sm font-medium">{channel.name}</span>
          </button>
        ))}
      </div>

      {/* Browser Window */}
      <Card className="flex-1 overflow-hidden border-0 shadow-xl flex flex-col">
        {/* Browser Toolbar */}
        <div className="bg-slate-100 border-b border-slate-200 px-4 py-2">
          {/* Tabs */}
          <div className="flex items-center gap-1 mb-2">
            {tabs.map(tab => (
              <div
                key={tab.id}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-sm cursor-pointer max-w-[200px] ${
                  tab.active ? 'bg-white text-slate-900' : 'text-slate-500 hover:bg-slate-200'
                }`}
                onClick={() => setTabs(tabs.map(t => ({ ...t, active: t.id === tab.id })))}
              >
                <div className="w-3 h-3 rounded-full bg-blue-500 flex-shrink-0" />
                <span className="truncate">{tab.title}</span>
              </div>
            ))}
            <button className="p-1 rounded hover:bg-slate-200 text-slate-400">
              <span className="text-lg">+</span>
            </button>
          </div>
          {/* URL Bar */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <button className="p-1 rounded hover:bg-slate-200 text-slate-400"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-1 rounded hover:bg-slate-200 text-slate-400"><ChevronRight className="w-4 h-4" /></button>
              <button className="p-1 rounded hover:bg-slate-200 text-slate-400"><RefreshCw className="w-4 h-4" /></button>
            </div>
            <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200">
              <Lock className="w-3 h-3 text-emerald-500" />
              <input
                value={currentUrl}
                onChange={(e) => setCurrentUrl(e.target.value)}
                className="flex-1 text-sm bg-transparent outline-none"
              />
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-1.5 rounded ${viewMode === 'desktop' ? 'bg-blue-100 text-blue-600' : 'text-slate-400 hover:bg-slate-200'}`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('tablet')}
                className={`p-1.5 rounded ${viewMode === 'tablet' ? 'bg-blue-100 text-blue-600' : 'text-slate-400 hover:bg-slate-200'}`}
              >
                <Tablet className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-1.5 rounded ${viewMode === 'mobile' ? 'bg-blue-100 text-blue-600' : 'text-slate-400 hover:bg-slate-200'}`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Browser Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Content - Simulated Channel Page */}
          <div className={`flex-1 bg-white overflow-auto p-6 ${
            viewMode === 'tablet' ? 'max-w-3xl mx-auto border-x border-slate-200' :
            viewMode === 'mobile' ? 'max-w-sm mx-auto border-x border-slate-200' : ''
          }`}>
            {/* Simulated CTP eBooking Dashboard */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">携程 eBooking 后台</h2>
                  <p className="text-sm text-slate-500">喜雀国际酒店·深圳 | 今日数据概览</p>
                </div>
                <Badge className="bg-blue-100 text-blue-700">已连接</Badge>
              </div>

              {/* Simulated Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: '今日订单', value: '23', change: '+5' },
                  { label: '今日营收', value: '¥12,680', change: '+18%' },
                  { label: '待确认', value: '4', change: '' },
                  { label: '待回复点评', value: '3', change: '新' },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                    {stat.change && (
                      <span className="text-xs text-emerald-600">{stat.change}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Simulated Orders Table */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
                  <h3 className="font-semibold text-slate-900">最新订单</h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    { id: 'C20260710001', guest: '张**', room: '豪华大床房', date: '7/10-7/12', amount: '¥980', status: '已确认' },
                    { id: 'C20260710002', guest: '李**', room: '行政双床房', date: '7/11-7/13', amount: '¥1,280', status: '待确认' },
                    { id: 'C20260710003', guest: '王**', room: '套房', date: '7/10-7/14', amount: '¥3,200', status: '已确认' },
                  ].map((order, i) => (
                    <div key={i} className="px-4 py-3 flex items-center justify-between hover:bg-slate-50">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{order.id}</p>
                        <p className="text-xs text-slate-500">{order.guest} | {order.room} | {order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-900">{order.amount}</p>
                        <Badge variant={order.status === '已确认' ? 'default' : 'secondary'} className="text-xs">
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Assistant Panel */}
          {aiAssistantOpen && (
            <div className="w-80 border-l border-slate-200 bg-gradient-to-b from-blue-50/50 to-purple-50/30 flex flex-col">
              <div className="p-4 border-b border-slate-200 bg-white/80 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-semibold text-slate-900">AI 助手</span>
                  </div>
                  <button onClick={() => setAiAssistantOpen(false)} className="text-slate-400 hover:text-slate-600">
                    ×
                  </button>
                </div>
                <p className="text-xs text-slate-500 mt-2">AI 正在分析当前页面内容...</p>
              </div>

              <div className="flex-1 overflow-auto p-4 space-y-3">
                {/* AI Suggestions */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-500 uppercase">AI 建议操作</p>
                  {aiActions.map(action => (
                    <div key={action.id} className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm">
                      <div className="flex items-start gap-2">
                        {action.status === 'completed' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        ) : action.status === 'executing' ? (
                          <Loader2 className="w-4 h-4 text-blue-500 animate-spin flex-shrink-0 mt-0.5" />
                        ) : (
                          <Zap className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="text-sm text-slate-700">{action.description}</p>
                          {action.status === 'suggested' && (
                            <div className="flex items-center gap-2 mt-2">
                              <Button size="sm" className="h-7 text-xs bg-blue-500 hover:bg-blue-600" onClick={() => handleAIAction(action.id, 'execute')}>
                                执行
                              </Button>
                              <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => handleAIAction(action.id, 'skip')}>
                                跳过
                              </Button>
                            </div>
                          )}
                          {action.status === 'executing' && action.requiresConfirm && (
                            <div className="flex items-center gap-2 mt-2">
                              <Button size="sm" className="h-7 text-xs bg-emerald-500 hover:bg-emerald-600" onClick={() => handleAIAction(action.id, 'confirm')}>
                                确认执行
                              </Button>
                              <span className="text-xs text-amber-600">需要人工确认</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Page Context */}
                <div className="mt-4">
                  <p className="text-xs font-medium text-slate-500 uppercase mb-2">页面上下文</p>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-600 space-y-1">
                    <p>• 当前页面：携程 eBooking 后台</p>
                    <p>• 酒店：喜雀国际酒店·深圳</p>
                    <p>• 今日新增订单：23 笔</p>
                    <p>• 待处理事项：7 项</p>
                    <p>• 竞品价格变动：3 家</p>
                  </div>
                </div>
              </div>

              {/* AI Input */}
              <div className="p-4 border-t border-slate-200 bg-white/80 backdrop-blur">
                <div className="flex items-center gap-2">
                  <input
                    placeholder="告诉 AI 你想做什么..."
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 outline-none"
                  />
                  <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Bottom Status Bar */}
      <div className="flex items-center justify-between mt-3 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            AI 正在监控页面
          </span>
          <span className="flex items-center gap-1">
            <Shield className="w-4 h-4 text-emerald-500" />
            安全沙箱运行中
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-xs">
            已连接 {tabs.length} 个渠道
          </Badge>
          <Badge variant="outline" className="text-xs bg-emerald-50 border-emerald-200 text-emerald-700">
            {aiActions.filter(a => a.status === 'completed').length} 个任务已完成
          </Badge>
        </div>
      </div>
    </div>
  );
}
