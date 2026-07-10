'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Tag, Plus, Download, Eye, Edit, Trash2,
  Star, MessageSquare, ThumbsUp, ThumbsDown,
  AlertCircle, CheckCircle2, Clock, BarChart3
} from 'lucide-react';

interface Review {
  id: string;
  platform: string;
  guestName: string;
  roomNo: string;
  rating: number;
  content: string;
  date: string;
  status: 'pending' | 'replied' | 'auto';
  aiReply: string;
  sentiment: 'positive' | 'neutral' | 'negative';
}

const mockReviews: Review[] = [
  {
    id: '1', platform: '携程', guestName: '王***', roomNo: '801', rating: 5,
    content: '酒店环境非常好，房间干净整洁，管家服务很贴心，下次还会来！',
    date: '2025-07-10', status: 'auto',
    aiReply: '尊敬的宾客，感谢您的五星好评！很高兴您对我们的环境和服务感到满意，期待您的再次光临！',
    sentiment: 'positive'
  },
  {
    id: '2', platform: '美团', guestName: '李***', roomNo: '302', rating: 4,
    content: '整体不错，就是早餐品种可以再多一些。位置很方便，离地铁站很近。',
    date: '2025-07-09', status: 'replied',
    aiReply: '感谢您的反馈！我们会丰富早餐品种，欢迎您再次光临体验改进后的早餐。',
    sentiment: 'neutral'
  },
  {
    id: '3', platform: '小红书', guestName: '张***', roomNo: '505', rating: 5,
    content: '超赞的亲子酒店！孩子玩得特别开心，泳池和儿童乐园都很棒，强烈推荐！',
    date: '2025-07-09', status: 'pending',
    aiReply: '',
    sentiment: 'positive'
  },
  {
    id: '4', platform: 'Booking', guestName: 'John S.', roomNo: '608', rating: 3,
    content: 'Room is OK but the WiFi was slow. Staff could be more responsive.',
    date: '2025-07-08', status: 'pending',
    aiReply: '',
    sentiment: 'negative'
  },
];

export default function AIReviewPage() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = reviews.filter(r => statusFilter === 'all' || r.status === statusFilter);

  const stats = {
    total: reviews.length,
    positive: reviews.filter(r => r.sentiment === 'positive').length,
    neutral: reviews.filter(r => r.sentiment === 'neutral').length,
    negative: reviews.filter(r => r.sentiment === 'negative').length,
    avgRating: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
  };

  const handleAutoReply = (id: string) => {
    setReviews(reviews.map(r => r.id === id ? {
      ...r,
      status: 'auto' as const,
      aiReply: '感谢您的入住和评价！我们会持续改进服务质量，期待您的再次光临。祝您生活愉快！'
    } : r));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">AI 智能评价</h1>
          <p className="text-sm text-[#6B7280] mt-1">自动回复评价、情感分析、口碑管理</p>
        </div>
        <Button className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white">
          <BarChart3 className="w-4 h-4 mr-2" /> 口碑报告
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4 text-center">
            <div className="text-sm text-[#6B7280]">平均评分</div>
            <div className="text-3xl font-bold text-[#D4A853] mt-1">{stats.avgRating}</div>
            <div className="flex justify-center gap-0.5 mt-1">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className={`w-3 h-3 ${i <= Math.round(Number(stats.avgRating)) ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-gray-300'}`} />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 text-center">
            <div className="text-sm text-[#6B7280]">好评</div>
            <div className="text-2xl font-bold text-[#10B981] mt-1">{stats.positive}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 text-center">
            <div className="text-sm text-[#6B7280]">中评</div>
            <div className="text-2xl font-bold text-[#F59E0B] mt-1">{stats.neutral}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 text-center">
            <div className="text-sm text-[#6B7280]">差评</div>
            <div className="text-2xl font-bold text-[#EF4444] mt-1">{stats.negative}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4 text-center">
            <div className="text-sm text-[#6B7280]">待回复</div>
            <div className="text-2xl font-bold text-[#3B82F6] mt-1">{reviews.filter(r => r.status === 'pending').length}</div>
          </CardContent>
        </Card>
      </div>

      {/* 筛选 */}
      <div className="flex gap-2 mb-4">
        {[
          { key: 'all', label: '全部' },
          { key: 'pending', label: '待回复' },
          { key: 'replied', label: '已回复' },
          { key: 'auto', label: 'AI 已回复' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setStatusFilter(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              statusFilter === tab.key ? 'bg-[#1A1F2E] text-white' : 'bg-white text-[#6B7280] hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 评价列表 */}
      <div className="space-y-4">
        {filtered.map(review => (
          <Card key={review.id}>
            <CardContent className="pt-4">
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  review.sentiment === 'positive' ? 'bg-[#10B981]/10' :
                  review.sentiment === 'neutral' ? 'bg-[#F59E0B]/10' : 'bg-[#EF4444]/10'
                }`}>
                  {review.sentiment === 'positive' ? <ThumbsUp className="w-5 h-5 text-[#10B981]" /> :
                   review.sentiment === 'neutral' ? <MessageSquare className="w-5 h-5 text-[#F59E0B]" /> :
                   <ThumbsDown className="w-5 h-5 text-[#EF4444]" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs">{review.platform}</Badge>
                    <span className="font-medium text-[#1A1F2E]">{review.guestName}</span>
                    <span className="text-sm text-[#6B7280]">{review.roomNo}房</span>
                    <div className="flex gap-0.5 ml-auto">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className={`w-3 h-3 ${i <= review.rating ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-gray-300'}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#1A1F2E] mt-2">{review.content}</p>
                  <div className="text-xs text-[#6B7280] mt-1">{review.date}</div>

                  {review.aiReply && (
                    <div className="mt-3 p-3 bg-[#6366F1]/5 rounded-lg border border-[#6366F1]/10">
                      <div className="flex items-center gap-1 text-xs text-[#6366F1] mb-1">
                        <CheckCircle2 className="w-3 h-3" />
                        AI 回复{review.status === 'auto' ? '（已自动发送）' : '（已审核发送）'}
                      </div>
                      <p className="text-sm text-[#1A1F2E]">{review.aiReply}</p>
                    </div>
                  )}

                  {review.status === 'pending' && (
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="bg-[#6366F1] text-white" onClick={() => handleAutoReply(review.id)}>
                        AI 生成回复
                      </Button>
                      <Button size="sm" variant="outline">手动回复</Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
