'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Globe, ChevronLeft, ChevronRight, RotateCw, Home, Star,
  Plus, X, Bot, Send, Sparkles, MessageSquare, AlertTriangle,
  CheckCircle2, TrendingUp, DollarSign, MessageCircle,
  ArrowRight, Loader2, Monitor, Tablet, Smartphone,
  Lock, RefreshCw, ExternalLink, Settings, Shield
} from 'lucide-react';

interface Tab {
  id: string;
  name: string;
  icon: string;
  url: string;
  active: boolean;
}

interface AISuggestion {
  id: string;
  type: 'warning' | 'info' | 'success';
  title: string;
  description: string;
  action?: string;
}

const otaPlatforms = [
  { id: 'ctrip', name: '携程', color: 'bg-blue-500', domain: 'ebooking.ctrip.com' },
  { id: 'meituan', name: '美团', color: 'bg-yellow-500', domain: 'e.meituan.com' },
  { id: 'fliggy', name: '飞猪', color: 'bg-orange-500', domain: 'ebooking.fliggy.com' },
  { id: 'douyin', name: '抖音来客', color: 'bg-slate-800', domain: 'hotel.douyin.com' },
  { id: 'xiaohongshu', name: '小红书', color: 'bg-red-500', domain: 'hotel.xiaohongshu.com' },
  { id: 'booking', name: 'Booking', color: 'bg-blue-600', domain: 'admin.booking.com' },
  { id: 'agoda', name: 'Agoda', color: 'bg-purple-500', domain: 'ycs.agoda.com' },
  { id: 'expedia', name: 'Expedia', color: 'bg-emerald-600', domain: 'expediapartnercentral.com' },
];

const mockSuggestions: AISuggestion[] = [
  {
    id: '1',
    type: 'warning',
    title: '价格异常检测',
    description: '大床房在美团的价格 ¥298 低于携程 ¥328，可能导致渠道倒挂',
    action: '查看并调整',
  },
  {
    id: '2',
    type: 'info',
    title: '新点评待回复',
    description: '携程有 2 条新点评未回复，其中 1 条为 4 星以下',
    action: '生成回复建议',
  },
  {
    id: '3',
    type: 'success',
    title: '房态同步正常',
    description: '所有渠道房态已同步，当前可售 42 间',
  },
];

export default function AIBrowserPage() {
  const [tabs, setTabs] = useState<Tab[]>([
    { id: '1', name: '携程', icon: '🏨', url: 'https://ebooking.ctrip.com', active: true },
    { id: '2', name: '美团', icon: '🍊', url: 'https://e.meituan.com', active: false },
  ]);
  const [selectedPlatform, setSelectedPlatform] = useState('ctrip');
  const [aiChat, setAiChat] = useState('');
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [showAIPanel, setShowAIPanel] = useState(true);

  const addTab = (platform: typeof otaPlatforms[0]) => {
    const existing = tabs.find(t => t.name === platform.name);
    if (existing) {
      setTabs(tabs.map(t => ({ ...t, active: t.id === existing.id })));
      setSelectedPlatform(platform.id);
      return;
    }
    setTabs([
      ...tabs.map(t => ({ ...t, active: false })),
      { id: Date.now().toString(), name: platform.name, icon: '🌐', url: `https://${platform.domain}`, active: true },
    ]);
    setSelectedPlatform(platform.id);
  };

  const closeTab = (id: string) => {
    const newTabs = tabs.filter(t => t.id !== id);
    if (newTabs.length > 0) {
      newTabs[newTabs.length - 1].active = true;
    }
    setTabs(newTabs);
  };

  const activeTab = tabs.find(t => t.active);

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Main Browser Area */}
      <div className="flex-1 flex flex-col bg-slate-900/50 rounded-2xl border border-slate-700/50 overflow-hidden">
        {/* OTA Quick Access Tabs */}
        <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-700/50 bg-slate-800/30 overflow-x-auto">
          {otaPlatforms.map(platform => (
            <button
              key={platform.id}
              onClick={() => addTab(platform)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedPlatform === platform.id
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${platform.color}`} />
              {platform.name}
            </button>
          ))}
        </div>

        {/* Browser Tabs */}
        <div className="flex items-center gap-1 px-3 py-1.5 bg-slate-800/50 border-b border-slate-700/50">
          <div className="flex items-center gap-1 flex-1 overflow-x-auto">
            {tabs.map(tab => (
              <div
                key={tab.id}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs cursor-pointer transition-all ${
                  tab.active
                    ? 'bg-slate-700/80 text-slate-200'
                    : 'text-slate-400 hover:bg-slate-700/30'
                }`}
                onClick={() => setTabs(tabs.map(t => ({ ...t, active: t.id === tab.id })))}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
                {tabs.length > 1 && (
                  <button
                    onClick={(e) => { e.stopPropagation(); closeTab(tab.id); }}
                    className="p-0.5 rounded hover:bg-slate-600/50"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
            <button className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400">
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          {/* View Mode Switch */}
          <div className="flex items-center gap-1 ml-2">
            <button
              onClick={() => setViewMode('desktop')}
              className={`p-1.5 rounded ${viewMode === 'desktop' ? 'text-blue-400' : 'text-slate-500'}`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('tablet')}
              className={`p-1.5 rounded ${viewMode === 'tablet' ? 'text-blue-400' : 'text-slate-500'}`}
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('mobile')}
              className={`p-1.5 rounded ${viewMode === 'mobile' ? 'text-blue-400' : 'text-slate-500'}`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Address Bar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-700/50 bg-slate-800/30">
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400">
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/50 border border-slate-700/50">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-sm text-slate-300">{activeTab?.url || 'https://ebooking.ctrip.com'}</span>
          </div>
          <button className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400">
            <Star className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowAIPanel(!showAIPanel)}
            className={`px-2 py-1 rounded-lg text-xs flex items-center gap-1 ${
              showAIPanel ? 'bg-blue-600/20 text-blue-300' : 'text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            AI 助手
          </button>
        </div>

        {/* Browser Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Embedded Page */}
          <div className="flex-1 bg-slate-100 overflow-y-auto">
            <div className={`mx-auto ${
              viewMode === 'desktop' ? 'w-full' :
              viewMode === 'tablet' ? 'max-w-[768px]' : 'max-w-[375px]'
            } min-h-full bg-white`}>
              {/* Simulated OTA Platform Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">C</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">携程 eBooking</h2>
                    <p className="text-xs text-slate-500">喜雀国际酒店·深圳 - 商家后台</p>
                  </div>
                  <Badge className="ml-auto bg-emerald-50 text-emerald-600 border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    已连接
                  </Badge>
                </div>

                {/* Dashboard Cards */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { label: '今日订单', value: '23', change: '+12%', color: 'text-blue-600' },
                    { label: '今日入住', value: '18', change: '+5%', color: 'text-emerald-600' },
                    { label: '可售房间', value: '42', change: '', color: 'text-slate-600' },
                    { label: '今日营收', value: '¥12,580', change: '+18%', color: 'text-amber-600' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="text-xs text-slate-500">{item.label}</div>
                      <div className={`text-2xl font-bold mt-1 ${item.color}`}>{item.value}</div>
                      {item.change && <div className="text-xs text-emerald-500 mt-1">{item.change}</div>}
                    </div>
                  ))}
                </div>

                {/* Room Management Table */}
                <div className="rounded-xl border border-slate-200 overflow-hidden">
                  <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-700">房型价格管理</h3>
                    <button className="text-xs text-blue-600 hover:underline">批量修改</button>
                  </div>
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs text-slate-500 font-medium">房型</th>
                        <th className="px-4 py-2 text-center text-xs text-slate-500 font-medium">今日价格</th>
                        <th className="px-4 py-2 text-center text-xs text-slate-500 font-medium">可售</th>
                        <th className="px-4 py-2 text-center text-xs text-slate-500 font-medium">状态</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { name: '豪华大床房', price: '¥428', available: 8, status: '在售' },
                        { name: '标准双床房', price: '¥328', available: 12, status: '在售' },
                        { name: '行政套房', price: '¥688', available: 4, status: '在售' },
                        { name: '亲子主题房', price: '¥528', available: 3, status: '在售' },
                      ].map((room, idx) => (
                        <tr key={idx} className="border-t border-slate-100">
                          <td className="px-4 py-3 text-slate-700">{room.name}</td>
                          <td className="px-4 py-3 text-center text-blue-600 font-medium">{room.price}</td>
                          <td className="px-4 py-3 text-center text-slate-600">{room.available}</td>
                          <td className="px-4 py-3 text-center">
                            <Badge className="bg-emerald-50 text-emerald-600 border-emerald-200 text-xs">{room.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* AI Assistant Panel */}
          {showAIPanel && (
            <div className="w-80 border-l border-slate-700/50 bg-slate-900/80 flex flex-col">
              <div className="p-3 border-b border-slate-700/50 flex items-center gap-2">
                <Bot className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-slate-200">AI 助手</span>
                <Badge className="ml-auto bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs">
                  在线
                </Badge>
              </div>

              {/* AI Suggestions */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                <div className="text-xs text-slate-500 font-medium mb-2">智能建议</div>
                {mockSuggestions.map(suggestion => (
                  <div
                    key={suggestion.id}
                    className={`p-3 rounded-xl border ${
                      suggestion.type === 'warning'
                        ? 'bg-amber-500/5 border-amber-500/20'
                        : suggestion.type === 'success'
                        ? 'bg-emerald-500/5 border-emerald-500/20'
                        : 'bg-blue-500/5 border-blue-500/20'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {suggestion.type === 'warning' ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      ) : suggestion.type === 'success' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <MessageCircle className="w-3.5 h-3.5 text-blue-400" />
                      )}
                      <span className="text-sm font-medium text-slate-200">{suggestion.title}</span>
                    </div>
                    <p className="text-xs text-slate-400 ml-5">{suggestion.description}</p>
                    {suggestion.action && (
                      <button className="mt-2 ml-5 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" />
                        {suggestion.action}
                      </button>
                    )}
                  </div>
                ))}

                {/* AI Chat History */}
                <div className="text-xs text-slate-500 font-medium mt-4 mb-2">对话记录</div>
                <div className="space-y-2">
                  <div className="p-2 rounded-lg bg-slate-800/50 text-xs text-slate-300">
                    <span className="text-blue-400">AI：</span>已检测到携程大床房价格高于商圈均价 8%，建议关注转化率变化。
                  </div>
                  <div className="p-2 rounded-lg bg-slate-800/50 text-xs text-slate-300">
                    <span className="text-emerald-400">你：</span>帮我回复刚才那条差评
                  </div>
                  <div className="p-2 rounded-lg bg-slate-800/50 text-xs text-slate-300">
                    <span className="text-blue-400">AI：</span>已生成回复建议，请确认后提交。
                  </div>
                </div>
              </div>

              {/* AI Chat Input */}
              <div className="p-3 border-t border-slate-700/50">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 focus-within:border-blue-500/50">
                  <input
                    type="text"
                    value={aiChat}
                    onChange={(e) => setAiChat(e.target.value)}
                    placeholder="让 AI 帮你操作..."
                    className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none"
                  />
                  <button className="p-1 rounded bg-blue-600 text-white">
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                  <span>当前页面：{activeTab?.name}</span>
                  <span className="ml-auto flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    操作需确认
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
