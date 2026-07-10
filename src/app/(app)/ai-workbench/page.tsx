'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles, Send, Plus, MessageSquare, Zap, FolderOpen,
  Bot, Paperclip, ChevronDown, Settings2, Play,
  CheckCircle2, Clock, Loader2, FileText, BarChart3,
  Globe, TrendingUp, Calendar, DollarSign, Shield,
  MessageCircle, Search, Hotel, Star
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  tasks?: TaskStep[];
}

interface TaskStep {
  name: string;
  status: 'pending' | 'running' | 'completed';
  result?: string;
}

interface Conversation {
  id: string;
  title: string;
  time: string;
  preview: string;
}

interface Automation {
  id: string;
  name: string;
  status: 'running' | 'paused';
  lastRun: string;
}

const quickActions = [
  { icon: TrendingUp, label: '上周的 RevPAR 和 ADR 是多少？', color: 'text-blue-400' },
  { icon: BarChart3, label: '帮我查下上周经营情况', color: 'text-emerald-400' },
  { icon: Globe, label: '帮我做一次美团酒店巡店', color: 'text-orange-400' },
  { icon: Calendar, label: '今日入住率是多少？', color: 'text-purple-400' },
  { icon: Search, label: '帮我做一次携程巡店', color: 'text-cyan-400' },
  { icon: DollarSign, label: '分析本月各渠道佣金支出', color: 'text-amber-400' },
];

const mockConversations: Conversation[] = [
  { id: '1', title: '帮我看一下现在的入住率', time: '17分钟前', preview: '当前入住率为 78.5%...' },
  { id: '2', title: '促销活动变化查询', time: '19分钟前', preview: '本周共有3个渠道调整了促销...' },
  { id: '3', title: '帮我做一次携程巡店', time: '1小时前', preview: '携程巡店完成，发现2个问题...' },
  { id: '4', title: '生成本周经营日报', time: '2小时前', preview: '本周营收 ¥285,600，环比...' },
  { id: '5', title: '检查渠道价格异常', time: '昨天', preview: '发现美团大床房价格低于...' },
];

const mockAutomations: Automation[] = [
  { id: '1', name: '每日经营日报自动生成', status: 'running', lastRun: '今天 08:00' },
  { id: '2', name: '携程问答监控', status: 'running', lastRun: '运行中' },
  { id: '3', name: '渠道价格异常预警', status: 'running', lastRun: '今天 10:30' },
  { id: '4', name: '差评自动回复建议', status: 'paused', lastRun: '昨天 22:00' },
];

export default function AIWorkbenchPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [selectedConv, setSelectedConv] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState<'history' | 'automation'>('history');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text?: string) => {
    const content = text || input.trim();
    if (!content || isThinking) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    // Simulate AI response with task steps
    setTimeout(() => {
      const tasks: TaskStep[] = [
        { name: '理解任务目标', status: 'completed', result: '已解析用户意图' },
        { name: '查询 PMS 数据', status: 'completed', result: '获取到经营数据' },
        { name: '分析并生成结论', status: 'completed', result: '分析完成' },
      ];

      const responses: Record<string, string> = {
        '入住率': '根据 PMS 数据，当前酒店入住率为 **78.5%**，共 156 间已售/200 间总量。\n\n各楼层分布：\n- 3-5F（标准层）：82%\n- 6-8F（豪华层）：75%\n- 9-10F（行政层）：68%\n\n建议关注 9-10F 行政层，入住率偏低，可考虑推出限时优惠。',
        '经营': '上周经营数据汇总（7月1日-7月7日）：\n\n- **总营收**：¥285,600（环比 +12.3%）\n- **RevPAR**：¥412（环比 +8.5%）\n- **ADR**：¥528（环比 +3.2%）\n- **入住率**：78.2%（环比 +5.1%）\n\n渠道贡献：\n- 携程：42% | 美团：28% | 直销：18% | 其他：12%\n\n整体表现良好，建议继续优化直销渠道占比。',
        '巡店': '携程巡店完成，检查结果如下：\n\n**信息完整性** ✅\n- 酒店信息、设施、图片均已完善\n\n**价格竞争力** ⚠️\n- 大床房价格高于商圈均价 15%\n- 建议适当调整或增加增值服务\n\n**点评管理** ⚠️\n- 发现 2 条未回复的差评\n- 已生成回复建议，请查看确认\n\n**综合评分**：82/100',
      };

      let responseContent = '已完成分析。根据当前数据，我为您整理了相关信息。如需进一步了解某个方面，请告诉我。';
      for (const [key, val] of Object.entries(responses)) {
        if (content.includes(key)) {
          responseContent = val;
          break;
        }
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        tasks,
      };
      setMessages(prev => [...prev, assistantMsg]);
      setIsThinking(false);
    }, 2000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Left Panel - Conversations & Automations */}
      <div className="w-72 flex-shrink-0 flex flex-col gap-3">
        {/* New Conversation Button */}
        <Button
          onClick={() => { setMessages([]); setSelectedConv(null); }}
          className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl shadow-lg shadow-blue-500/20"
        >
          <Plus className="w-4 h-4 mr-2" />
          新对话
        </Button>

        {/* Tab Switch */}
        <div className="flex gap-2">
          <button
            onClick={() => setLeftTab('history')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              leftTab === 'history'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 inline mr-1.5" />
            工作区
          </button>
          <button
            onClick={() => setLeftTab('automation')}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
              leftTab === 'automation'
                ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <Zap className="w-3.5 h-3.5 inline mr-1.5" />
            自动化
            <span className="ml-1.5 px-1.5 py-0.5 text-xs bg-blue-500/20 text-blue-300 rounded-full">
              {mockAutomations.length}
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto space-y-1">
          {leftTab === 'history' ? (
            <>
              {/* Skills - Coming Soon */}
              <div className="px-3 py-2 text-xs text-slate-500 font-medium uppercase tracking-wider">
                技能
              </div>
              <div className="px-3 py-2 text-xs text-slate-500 italic">
                敬请期待...
              </div>

              <div className="px-3 py-2 text-xs text-slate-500 font-medium uppercase tracking-wider mt-2">
                会话记录
              </div>
              {mockConversations.map(conv => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConv(conv.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-all ${
                    selectedConv === conv.id
                      ? 'bg-blue-600/10 border border-blue-500/20'
                      : 'hover:bg-slate-800/50'
                  }`}
                >
                  <div className="text-sm text-slate-200 truncate">{conv.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{conv.time}</div>
                </button>
              ))}
            </>
          ) : (
            <>
              {mockAutomations.map(auto => (
                <div
                  key={auto.id}
                  className="px-3 py-3 rounded-lg bg-slate-800/30 border border-slate-700/50 mb-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-200">{auto.name}</span>
                    <Badge
                      variant={auto.status === 'running' ? 'default' : 'secondary'}
                      className={`text-xs ${
                        auto.status === 'running'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-slate-600/20 text-slate-400'
                      }`}
                    >
                      {auto.status === 'running' ? (
                        <><Play className="w-3 h-3 mr-1" />运行中</>
                      ) : (
                        '已暂停'
                      )}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {auto.lastRun}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Right Panel - Chat Area */}
      <div className="flex-1 flex flex-col bg-slate-900/50 rounded-2xl border border-slate-700/50 overflow-hidden">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            /* Welcome Screen */
            <div className="h-full flex flex-col items-center justify-center text-center px-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/20 flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-slate-100 mb-3">
                今天想让我帮你做什么？
              </h2>
              <p className="text-slate-400 mb-8 max-w-md">
                我可以直接帮你处理电脑文件、查询 PMS 和渠道后台、操作浏览器页面哦！
              </p>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3 w-full max-w-2xl">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(action.label)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800 transition-all text-left group"
                  >
                    <action.icon className={`w-5 h-5 ${action.color} flex-shrink-0`} />
                    <span className="text-sm text-slate-300 group-hover:text-slate-100">
                      {action.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Connected Services */}
              <div className="mt-8 flex items-center gap-4 text-xs text-slate-500">
                <span>已连接：</span>
                <span className="flex items-center gap-1"><Hotel className="w-3.5 h-3.5" />PMS</span>
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" />携程</span>
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" />美团</span>
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" />飞猪</span>
                <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" />本地文件</span>
              </div>
            </div>
          ) : (
            /* Message List */
            <div className="space-y-6">
              {messages.map(msg => (
                <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div className={`max-w-2xl ${msg.role === 'user' ? 'order-first' : ''}`}>
                    {/* Task Steps */}
                    {msg.tasks && (
                      <div className="mb-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                        <div className="text-xs text-slate-500 mb-2">任务执行步骤</div>
                        {msg.tasks.map((task, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm py-1">
                            {task.status === 'completed' ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : task.status === 'running' ? (
                              <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                            ) : (
                              <Clock className="w-4 h-4 text-slate-500" />
                            )}
                            <span className="text-slate-300">{task.name}</span>
                            {task.result && (
                              <span className="text-xs text-slate-500 ml-auto">{task.result}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {/* Message Content */}
                    <div
                      className={`px-4 py-3 rounded-2xl ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                          : 'bg-slate-800/80 border border-slate-700/50 text-slate-200'
                      }`}
                    >
                      <div className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                    </div>
                    <div className={`text-xs text-slate-500 mt-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                      {msg.timestamp}
                    </div>
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-slate-300">我</span>
                    </div>
                  )}
                </div>
              ))}
              {isThinking && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-slate-800/80 border border-slate-700/50">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                      正在思考并执行任务...
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 focus-within:border-blue-500/50 focus-within:ring-1 focus-within:ring-blue-500/20 transition-all">
            <button className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400 hover:text-slate-300 transition-colors">
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="输入你的目标，AI 帮你完成..."
              className="flex-1 bg-transparent text-slate-200 placeholder-slate-500 text-sm outline-none"
            />
            <div className="flex items-center gap-2">
              <button className="px-2 py-1 rounded-md text-xs text-slate-400 hover:text-slate-300 hover:bg-slate-700/50 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                完全访问
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="px-2 py-1 rounded-md text-xs text-slate-400 hover:text-slate-300 hover:bg-slate-700/50 flex items-center gap-1">
                <Zap className="w-3 h-3" />
                技能
              </button>
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isThinking}
                className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between mt-2 px-2">
            <span className="text-xs text-slate-500">
              AI 可能会犯错，重要操作请人工确认
            </span>
            <span className="text-xs text-slate-500">
              已连接 PMS · 携程 · 美团 · 飞猪
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
