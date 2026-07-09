'use client';

import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, BarChart3, TrendingUp, Lightbulb, RefreshCw } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const quickPrompts = [
  { icon: BarChart3, label: '今日运营分析', prompt: '请分析今日酒店运营数据，包括入住率、营收和房态情况' },
  { icon: TrendingUp, label: '营收预测', prompt: '基于近7天数据，预测未来3天的营收趋势' },
  { icon: Lightbulb, label: '优化建议', prompt: '当前有哪些可以提升入住率的运营建议？' },
];

const mockResponses: Record<string, string> = {
  '今日运营分析': `## 今日运营数据分析

**入住率：78.8%** (63/80间)
- 较昨日上升 3.2 个百分点
- 高于同类型酒店平均水平 (72%)

**营收概览：**
- 今日营收：¥67,450
- 平均房价 (ADR)：¥1,070
- 每间可用房收入 (RevPAR)：¥843

**房态分布：**
- 已入住 63 间 (78.8%)
- 空闲可售 8 间 (10%)
- 待清洁 5 间 (6.3%)
- 已预订 4 间 (5%)

**建议：** 下午预计有 5 间待清洁房间完成整理，可释放为可售状态。建议关注 15F 和 20F 高层房间的去化率。`,

  '营收预测': `## 未来3天营收预测

基于近7天数据趋势和预订情况：

| 日期 | 预测营收 | 预测入住率 |
|------|---------|-----------|
| 明天 | ¥72,300 | 82% |
| 后天 | ¥68,900 | 79% |
| 大后天 | ¥75,600 | 85% |

**分析依据：**
- 周末效应：预计后天起入住率回升
- 已确认预订 12 单，涉及金额 ¥18,400
- 携程渠道咨询量较上周增长 15%

**建议：** 可适当提高周末房价 5-8%，预计不会影响去化率。`,

  '优化建议': `## 入住率提升建议

基于当前运营数据，为您提供以下优化方向：

**1. 渠道优化**
- 美团渠道转化率偏低 (2.3%)，建议优化房源图片和描述
- 直销占比仅 18%，可加强会员体系建设

**2. 定价策略**
- 标准大床房工作日入住率 65%，可考虑推出工作日特惠
- 行政套房空置率较高，建议与OTA合作推出限时折扣

**3. 运营效率**
- 待清洁房间平均处理时间 45 分钟，可优化清洁排班
- 建议引入智能排房系统，减少前台手动分配时间

**4. 客户体验**
- 近7天客户评分 4.6/5.0
- 主要好评：位置便利、服务态度好
- 主要改进点：WiFi速度、早餐品种`,
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: '您好！我是喜雀 AIPMS 智能助手。我可以帮您分析运营数据、预测营收趋势、提供优化建议等。请问有什么可以帮您的？',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text?: string) => {
    const content = text || input;
    if (!content.trim() || isTyping) return;

    msgCounterRef.current += 1;
    const userMsg: Message = {
      id: `msg-${msgCounterRef.current}`,
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Find matching response
    let response = '';
    for (const [key, val] of Object.entries(mockResponses)) {
      if (content.includes(key)) {
        response = val;
        break;
      }
    }
    if (!response) {
      response = `感谢您的提问。基于当前酒店运营数据，我为您整理了以下信息：

**当前运营概况：**
- 总房间数：80 间
- 当前入住率：78.8%
- 今日营收：¥67,450
- 待处理事项：5 间待清洁 + 2 间维修中

如果您需要更详细的分析，可以尝试询问：
- "今日运营分析"
- "营收预测"
- "优化建议"

我会持续为您提供智能化的运营支持。`;
    }

    // Simulate streaming response
    const delay = 800 + (msgCounterRef.current % 5) * 240;
    setTimeout(() => {
      msgCounterRef.current += 1;
      const assistantMsg: Message = {
        id: `msg-${msgCounterRef.current}-resp`,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, delay);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#D4A853] to-[#B8860B] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">AI 智能助手</h1>
            <p className="text-xs text-muted-foreground">基于实时运营数据，为您提供智能分析与建议</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                msg.role === 'assistant'
                  ? 'bg-gradient-to-br from-[#D4A853] to-[#B8860B]'
                  : 'bg-secondary'
              }`}
            >
              {msg.role === 'assistant' ? (
                <Bot className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === 'assistant'
                  ? 'bg-card border border-border text-foreground'
                  : 'bg-[#D4A853] text-white'
              }`}
            >
              <div className="whitespace-pre-wrap prose-sm">{renderMarkdown(msg.content)}</div>
              <div
                className={`text-[10px] mt-2 ${
                  msg.role === 'assistant' ? 'text-muted-foreground' : 'text-white/60'
                }`}
              >
                {msg.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#B8860B] flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="bg-card border border-border rounded-2xl px-4 py-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#D4A853] animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#D4A853] animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-[#D4A853] animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <div className="px-6 pb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {quickPrompts.map((qp) => (
              <button
                key={qp.label}
                onClick={() => handleSend(qp.prompt)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-card hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-all text-sm text-foreground"
              >
                <qp.icon className="w-4 h-4 text-[#D4A853]" />
                {qp.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-6 py-4 border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="输入您的问题，如「今日运营情况如何？」..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 focus:border-[#D4A853]/50 transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            className="p-2.5 rounded-xl bg-[#D4A853] text-white hover:bg-[#C49B48] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Simple markdown-like renderer
function renderMarkdown(text: string): string {
  return text
    .replace(/## (.+)/g, '<h3 class="text-base font-bold mt-2 mb-1">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/\| (.+) \|/g, (match) => {
      const cells = match.split('|').filter(Boolean).map((c) => c.trim());
      return `<div class="flex gap-4 py-1 border-b border-border/50">${cells.map((c) => `<span class="flex-1">${c}</span>`).join('')}</div>`;
    })
    .replace(/^- (.+)/gm, '<div class="flex gap-2 py-0.5"><span class="text-[#D4A853]">•</span><span>$1</span></div>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n/g, '<br/>');
}
