'use client';

import { useState } from 'react';
import { MessageSquare, Search, Send, Phone, MoreHorizontal, Pin } from 'lucide-react';

interface Conversation {
  id: string;
  guestName: string;
  channel: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  roomNumber?: string;
  pinned: boolean;
  avatar: string;
}

interface ChatMessage {
  id: string;
  sender: 'guest' | 'staff';
  content: string;
  time: string;
  translated?: string;
}

const conversations: Conversation[] = [
  { id: 'C01', guestName: 'John Smith', channel: 'Booking', lastMessage: 'Could I get a late checkout?', lastTime: '15:30', unread: 2, roomNumber: '501', pinned: true, avatar: 'JS' },
  { id: 'C02', guestName: '张先生', channel: '携程', lastMessage: '请问有免费停车场吗？', lastTime: '14:45', unread: 0, pinned: false, avatar: '张' },
  { id: 'C03', guestName: '李女士', channel: '微信', lastMessage: '能加一张床吗', lastTime: '13:20', unread: 1, roomNumber: '302', pinned: false, avatar: '李' },
  { id: 'C04', guestName: '田中太郎', channel: 'Booking', lastMessage: '朝食の時間は何時ですか？', lastTime: '12:10', unread: 3, pinned: false, avatar: '田' },
  { id: 'C05', guestName: '王经理', channel: '美团', lastMessage: '我们团队下个月需要10间房', lastTime: '11:30', unread: 0, pinned: false, avatar: '王' },
  { id: 'C06', guestName: 'Emma Wilson', channel: '小红书', lastMessage: '酒店附近有推荐的美食吗？', lastTime: '10:15', unread: 0, pinned: false, avatar: 'EW' },
  { id: 'C07', guestName: '陈先生', channel: '电话', lastMessage: '已确认明天退房', lastTime: '09:40', unread: 0, roomNumber: '601', pinned: false, avatar: '陈' },
];

const chatMessages: ChatMessage[] = [
  { id: 'M1', sender: 'guest', content: 'Hello, I am currently staying in room 501. Could I get a late checkout? My flight is at 8pm.', time: '15:20' },
  { id: 'M2', sender: 'staff', content: 'Good afternoon Mr. Smith! Let me check the availability for you.', time: '15:22' },
  { id: 'M3', sender: 'guest', content: 'Thank you!', time: '15:25' },
  { id: 'M4', sender: 'staff', content: 'Great news! We can extend your checkout to 4:00 PM at no extra charge. Would that work for you?', time: '15:28' },
  { id: 'M5', sender: 'guest', content: 'Could I get a late checkout?', time: '15:30', translated: '能否延迟退房？' },
];

export default function MessageCenterPage() {
  const [selectedConv, setSelectedConv] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState('');

  const channelColors: Record<string, string> = {
    '携程': 'bg-blue-100 text-blue-700',
    '美团': 'bg-amber-100 text-amber-700',
    'Booking': 'bg-indigo-100 text-indigo-700',
    '小红书': 'bg-rose-100 text-rose-700',
    '微信': 'bg-emerald-100 text-emerald-700',
    '电话': 'bg-slate-100 text-slate-600',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">消息中心</h1>
        <p className="text-sm text-muted-foreground mt-0.5">多渠道消息整合，智能翻译，高效回复</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '今日消息', value: '28', sub: '较昨日 +5' },
          { label: '未读消息', value: '6', sub: '需及时回复' },
          { label: '平均响应', value: '3.2min', sub: '目标 < 5min' },
          { label: '渠道数', value: '6', sub: '全部已连接' },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border/50">
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="text-2xl font-semibold text-foreground mt-1 tabular-nums">{item.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4 h-[500px]">
        <div className="w-72 bg-card rounded-xl border border-border/50 flex flex-col">
          <div className="p-3 border-b border-border/50">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <input type="text" placeholder="搜索对话..." className="w-full pl-8 pr-3 py-1.5 bg-muted/30 border border-border/30 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary/30" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConv(conv)}
                className={`w-full flex items-start gap-2.5 px-3 py-2.5 text-left transition-colors border-b border-border/20 ${selectedConv.id === conv.id ? 'bg-primary/5' : 'hover:bg-muted/30'}`}
              >
                <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-foreground/70 shrink-0">{conv.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-foreground truncate">{conv.guestName}</span>
                    <span className={`shrink-0 px-1.5 py-0 rounded text-[10px] font-medium ${channelColors[conv.channel]}`}>{conv.channel}</span>
                    {conv.pinned && <Pin className="h-3 w-3 text-muted-foreground shrink-0 rotate-45" />}
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">{conv.lastMessage}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[10px] text-muted-foreground">{conv.lastTime}</span>
                  {conv.unread > 0 && (
                    <span className="h-4 min-w-4 px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-medium flex items-center justify-center">{conv.unread}</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 bg-card rounded-xl border border-border/50 flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-foreground/70">{selectedConv.avatar}</div>
              <div>
                <p className="text-sm font-medium text-foreground">{selectedConv.guestName}</p>
                <p className="text-[11px] text-muted-foreground">{selectedConv.channel}{selectedConv.roomNumber && ` · ${selectedConv.roomNumber}号房`}</p>
              </div>
            </div>
            <div className="flex gap-1">
              <button className="p-1.5 rounded-md hover:bg-muted/50 text-muted-foreground transition-colors"><Phone className="h-4 w-4" /></button>
              <button className="p-1.5 rounded-md hover:bg-muted/50 text-muted-foreground transition-colors"><MoreHorizontal className="h-4 w-4" /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === 'staff' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] ${msg.sender === 'staff' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'} rounded-xl px-3 py-2`}>
                  <p className="text-sm">{msg.content}</p>
                  {msg.translated && (
                    <p className="text-[11px] mt-1 opacity-70 border-t border-current/10 pt-1">翻译: {msg.translated}</p>
                  )}
                  <p className={`text-[10px] mt-1 ${msg.sender === 'staff' ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-border/50">
            <div className="flex gap-2">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="输入回复内容..."
                className="flex-1 px-3 py-2 bg-muted/30 border border-border/30 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary/30"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1">
                <Send className="h-3.5 w-3.5" /> 发送
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
