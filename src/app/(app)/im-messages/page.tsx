'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  MessageSquare, Search, Send, User, Clock,
  Globe, Phone, Mail, ChevronRight, Filter
} from 'lucide-react';

interface Message {
  id: string;
  channel: 'wechat' | 'douyin' | 'xiaohongshu' | 'meituan' | 'ctrip' | 'booking';
  channelName: string;
  guestName: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  roomNo?: string;
}

interface ChatMessage {
  id: string;
  sender: 'guest' | 'staff';
  content: string;
  time: string;
}

const mockConversations: Message[] = [
  { id: '1', channel: 'wechat', channelName: '微信', guestName: '王建国', avatar: 'W', lastMessage: '请问可以延迟退房到14:00吗？', time: '10:32', unread: 2, roomNo: '801' },
  { id: '2', channel: 'douyin', channelName: '抖音', guestName: '李小红', avatar: 'L', lastMessage: '你们酒店有停车场吗？', time: '10:15', unread: 1 },
  { id: '3', channel: 'xiaohongshu', channelName: '小红书', guestName: '张明', avatar: 'Z', lastMessage: '想问一下亲子房有没有加床服务', time: '09:48', unread: 0 },
  { id: '4', channel: 'meituan', channelName: '美团', guestName: '陈伟', avatar: 'C', lastMessage: '好的，谢谢', time: '昨天', unread: 0, roomNo: '302' },
  { id: '5', channel: 'ctrip', channelName: '携程', guestName: '刘芳', avatar: 'L', lastMessage: '请问接机服务怎么预约？', time: '昨天', unread: 3 },
  { id: '6', channel: 'booking', channelName: 'Booking', guestName: 'John Smith', avatar: 'J', lastMessage: 'Is breakfast included?', time: '昨天', unread: 1, roomNo: '505' },
];

const mockChatHistory: ChatMessage[] = [
  { id: '1', sender: 'guest', content: '你好，我想咨询一下入住的事情', time: '10:28' },
  { id: '2', sender: 'staff', content: '您好！欢迎咨询喜雀国际酒店，请问有什么可以帮您？', time: '10:29' },
  { id: '3', sender: 'guest', content: '我预订了明天的大床房，想确认一下', time: '10:30' },
  { id: '4', sender: 'staff', content: '好的，请提供一下您的预订手机号，我帮您查询', time: '10:30' },
  { id: '5', sender: 'guest', content: '138****5678', time: '10:31' },
  { id: '6', sender: 'staff', content: '已查到您的预订，801大床房，入住日期7月11日，退房7月13日，对吗？', time: '10:31' },
  { id: '7', sender: 'guest', content: '对的！请问可以延迟退房到14:00吗？', time: '10:32' },
];

export default function IMMessagesPage() {
  const [conversations, setConversations] = useState<Message[]>(mockConversations);
  const [selectedConv, setSelectedConv] = useState<Message | null>(mockConversations[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [replyText, setReplyText] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(mockChatHistory);

  const filteredConvs = conversations.filter(c => {
    const matchSearch = c.guestName.includes(searchTerm) || c.lastMessage.includes(searchTerm);
    const matchChannel = channelFilter === 'all' || c.channel === channelFilter;
    return matchSearch && matchChannel;
  });

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  const getChannelColor = (channel: string) => {
    const colors: Record<string, string> = {
      wechat: '#07C160', douyin: '#000000', xiaohongshu: '#FE2C55',
      meituan: '#FFD100', ctrip: '#2577E3', booking: '#003580'
    };
    return colors[channel] || '#6B7280';
  };

  const handleSend = () => {
    if (!replyText.trim()) return;
    const newMsg: ChatMessage = {
      id: String(chatHistory.length + 1),
      sender: 'staff',
      content: replyText,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    };
    setChatHistory([...chatHistory, newMsg]);
    setReplyText('');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto h-[calc(100vh-120px)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">IM 消息聚合</h1>
          <p className="text-sm text-[#6B7280] mt-1">多渠道消息统一管理，支持自动翻译</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20">{totalUnread} 条未读</Badge>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100%-60px)]">
        {/* 会话列表 */}
        <Card className="w-80 shrink-0 flex flex-col">
          <CardContent className="pt-4 flex-1 flex flex-col overflow-hidden">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="搜索客人/消息"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex gap-1 mb-3 overflow-x-auto pb-1">
              <button
                onClick={() => setChannelFilter('all')}
                className={`px-2 py-1 rounded text-xs whitespace-nowrap ${channelFilter === 'all' ? 'bg-[#1A1F2E] text-white' : 'bg-gray-100 text-[#6B7280]'}`}
              >全部</button>
              {['wechat', 'douyin', 'xiaohongshu', 'meituan', 'ctrip', 'booking'].map(ch => (
                <button
                  key={ch}
                  onClick={() => setChannelFilter(ch)}
                  className={`px-2 py-1 rounded text-xs whitespace-nowrap ${channelFilter === ch ? 'bg-[#1A1F2E] text-white' : 'bg-gray-100 text-[#6B7280]'}`}
                >
                  {ch === 'wechat' ? '微信' : ch === 'douyin' ? '抖音' : ch === 'xiaohongshu' ? '小红书' : ch === 'meituan' ? '美团' : ch === 'ctrip' ? '携程' : 'Booking'}
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto space-y-1">
              {filteredConvs.map(conv => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConv(conv)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors ${
                    selectedConv?.id === conv.id ? 'bg-[#D4A853]/10 border border-[#D4A853]/30' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="relative">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: getChannelColor(conv.channel) }}
                    >
                      {conv.avatar}
                    </div>
                    {conv.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#EF4444] rounded-full text-white text-[10px] flex items-center justify-center">
                        {conv.unread}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm text-[#1A1F2E]">{conv.guestName}</span>
                      <span className="text-xs text-[#6B7280]">{conv.time}</span>
                    </div>
                    <div className="text-xs text-[#6B7280] truncate mt-0.5">{conv.lastMessage}</div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-[10px] px-1 py-0.5 rounded" style={{ backgroundColor: getChannelColor(conv.channel) + '15', color: getChannelColor(conv.channel) }}>
                        {conv.channelName}
                      </span>
                      {conv.roomNo && <span className="text-[10px] text-[#6B7280]">{conv.roomNo}房</span>}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 聊天区域 */}
        <Card className="flex-1 flex flex-col">
          {selectedConv ? (
            <>
              <CardContent className="pt-4 pb-2 border-b flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs"
                    style={{ backgroundColor: getChannelColor(selectedConv.channel) }}
                  >
                    {selectedConv.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-[#1A1F2E]">{selectedConv.guestName}</div>
                    <div className="text-xs text-[#6B7280]">来自 {selectedConv.channelName} {selectedConv.roomNo ? `· ${selectedConv.roomNo}房` : ''}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">快捷回复</Button>
                  <Button size="sm" variant="outline">AI 回复</Button>
                </div>
              </CardContent>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatHistory.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender === 'staff' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      msg.sender === 'staff'
                        ? 'bg-[#D4A853] text-white'
                        : 'bg-gray-100 text-[#1A1F2E]'
                    }`}>
                      <div className="text-sm">{msg.content}</div>
                      <div className={`text-[10px] mt-1 ${msg.sender === 'staff' ? 'text-white/70' : 'text-[#6B7280]'}`}>{msg.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    value={replyText}
                    onChange={e => setReplyText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSend()}
                    placeholder="输入回复消息..."
                    className="flex-1"
                  />
                  <Button onClick={handleSend} className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-[#6B7280]">
              选择一个会话开始聊天
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
