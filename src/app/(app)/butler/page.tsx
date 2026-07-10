'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  User, Phone, Clock, MapPin, Star, MessageSquare,
  CheckCircle2, AlertCircle, Edit, Plus, ChevronRight
} from 'lucide-react';

interface Butler {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  assignedRooms: string[];
  guestCount: number;
  rating: number;
  status: 'online' | 'offline' | 'busy';
  tasks: number;
  completedToday: number;
}

const mockButlers: Butler[] = [
  { id: '1', name: '张管家', phone: '138****1111', avatar: '张', assignedRooms: ['801', '802', '803', '805', '806'], guestCount: 8, rating: 4.9, status: 'online', tasks: 5, completedToday: 12 },
  { id: '2', name: '李管家', phone: '139****2222', avatar: '李', assignedRooms: ['301', '302', '303', '305'], guestCount: 5, rating: 4.8, status: 'online', tasks: 3, completedToday: 8 },
  { id: '3', name: '王管家', phone: '136****3333', avatar: '王', assignedRooms: ['501', '502', '503', '505', '506', '508'], guestCount: 10, rating: 4.7, status: 'busy', tasks: 8, completedToday: 15 },
  { id: '4', name: '赵管家', phone: '137****4444', avatar: '赵', assignedRooms: [], guestCount: 0, rating: 4.6, status: 'offline', tasks: 0, completedToday: 0 },
];

export default function ButlerPage() {
  const [butlers] = useState<Butler[]>(mockButlers);
  const [selectedButler, setSelectedButler] = useState<Butler | null>(null);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">管家分配</h1>
          <p className="text-sm text-[#6B7280] mt-1">管家服务分配、任务管理、服务评价统计</p>
        </div>
        <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 添加管家
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">管家总数</div>
            <div className="text-2xl font-bold">{butlers.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">在线管家</div>
            <div className="text-2xl font-bold text-[#10B981]">{butlers.filter(b => b.status === 'online').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">服务客人</div>
            <div className="text-2xl font-bold text-[#3B82F6]">{butlers.reduce((sum, b) => sum + b.guestCount, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">今日完成任务</div>
            <div className="text-2xl font-bold text-[#D4A853]">{butlers.reduce((sum, b) => sum + b.completedToday, 0)}</div>
          </CardContent>
        </Card>
      </div>

      {/* 管家列表 */}
      <div className="grid md:grid-cols-2 gap-4">
        {butlers.map(butler => (
          <Card key={butler.id} className={`cursor-pointer transition-all hover:shadow-md ${
            selectedButler?.id === butler.id ? 'border-[#D4A853]' : ''
          }`} onClick={() => setSelectedButler(butler)}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                    butler.status === 'online' ? 'bg-[#10B981]' :
                    butler.status === 'busy' ? 'bg-[#F59E0B]' : 'bg-gray-400'
                  }`}>
                    {butler.avatar}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white ${
                    butler.status === 'online' ? 'bg-[#10B981]' :
                    butler.status === 'busy' ? 'bg-[#F59E0B]' : 'bg-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A1F2E] text-lg">{butler.name}</span>
                    <Badge className={
                      butler.status === 'online' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      butler.status === 'busy' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {butler.status === 'online' ? '在线' : butler.status === 'busy' ? '忙碌' : '离线'}
                    </Badge>
                    <div className="flex items-center gap-1 ml-auto">
                      <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                      <span className="font-bold">{butler.rating}</span>
                    </div>
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{butler.phone}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span className="text-[#3B82F6]">{butler.guestCount} 位客人</span>
                    <span className="text-[#6B7280]">{butler.assignedRooms.length} 间房</span>
                    <span className="text-[#F59E0B]">待处理 {butler.tasks}</span>
                    <span className="text-[#10B981]">今日完成 {butler.completedToday}</span>
                  </div>
                </div>
              </div>
              {butler.assignedRooms.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="text-xs text-[#6B7280] mb-1">负责房间：</div>
                  <div className="flex flex-wrap gap-1">
                    {butler.assignedRooms.map(room => (
                      <Badge key={room} variant="outline" className="text-xs">{room}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
