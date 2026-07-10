'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Tag, Plus, Edit, Trash2, Eye, Calendar,
  DollarSign, TrendingUp, Clock, AlertCircle
} from 'lucide-react';

interface PriceBoard {
  id: string;
  date: string;
  weekday: string;
  rooms: { type: string; rackRate: number; OTA: number; member: number; walkIn: number }[];
  status: 'active' | 'draft' | 'expired';
}

const mockBoards: PriceBoard[] = [
  {
    id: '1', date: '2025-07-10', weekday: '周四',
    rooms: [
      { type: '标准大床', rackRate: 488, OTA: 358, member: 388, walkIn: 458 },
      { type: '标准双床', rackRate: 488, OTA: 358, member: 388, walkIn: 458 },
      { type: '豪华大床', rackRate: 688, OTA: 498, member: 548, walkIn: 648 },
      { type: '商务套房', rackRate: 988, OTA: 728, member: 788, walkIn: 928 },
    ],
    status: 'active'
  },
  {
    id: '2', date: '2025-07-11', weekday: '周五',
    rooms: [
      { type: '标准大床', rackRate: 528, OTA: 388, member: 418, walkIn: 498 },
      { type: '标准双床', rackRate: 528, OTA: 388, member: 418, walkIn: 498 },
      { type: '豪华大床', rackRate: 788, OTA: 568, member: 628, walkIn: 738 },
      { type: '商务套房', rackRate: 1188, OTA: 868, member: 948, walkIn: 1088 },
    ],
    status: 'draft'
  },
  {
    id: '3', date: '2025-07-12', weekday: '周六',
    rooms: [
      { type: '标准大床', rackRate: 588, OTA: 428, member: 468, walkIn: 558 },
      { type: '标准双床', rackRate: 588, OTA: 428, member: 468, walkIn: 558 },
      { type: '豪华大床', rackRate: 888, OTA: 648, member: 708, walkIn: 838 },
      { type: '商务套房', rackRate: 1388, OTA: 1028, member: 1108, walkIn: 1288 },
    ],
    status: 'draft'
  },
];

export default function PriceBoardPage() {
  const [boards] = useState<PriceBoard[]>(mockBoards);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">电子房价牌</h1>
          <p className="text-sm text-[#6B7280] mt-1">每日房价管理，支持不同渠道差异化定价</p>
        </div>
        <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 新建房价
        </Button>
      </div>

      {/* 房价列表 */}
      <div className="space-y-4">
        {boards.map(board => (
          <Card key={board.id} className={board.status === 'active' ? 'border-[#10B981]/30' : ''}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#D4A853]" />
                  <CardTitle className="text-lg">{board.date} {board.weekday}</CardTitle>
                  <Badge className={
                    board.status === 'active' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                    board.status === 'draft' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' :
                    'bg-gray-100 text-gray-500'
                  }>
                    {board.status === 'active' ? '生效中' : board.status === 'draft' ? '草稿' : '已过期'}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline"><Eye className="w-3 h-3 mr-1" />预览</Button>
                  <Button size="sm" variant="outline"><Edit className="w-3 h-3 mr-1" />编辑</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-xs text-[#6B7280] border-b">
                      <th className="text-left py-2 px-3">房型</th>
                      <th className="text-center py-2 px-3">门市价</th>
                      <th className="text-center py-2 px-3">OTA价</th>
                      <th className="text-center py-2 px-3">会员价</th>
                      <th className="text-center py-2 px-3">上门散客价</th>
                      <th className="text-center py-2 px-3">折扣率</th>
                    </tr>
                  </thead>
                  <tbody>
                    {board.rooms.map(room => (
                      <tr key={room.type} className="border-b border-gray-50">
                        <td className="py-3 px-3 font-medium text-[#1A1F2E]">{room.type}</td>
                        <td className="text-center py-3 px-3 text-[#6B7280]">¥{room.rackRate}</td>
                        <td className="text-center py-3 px-3 text-[#3B82F6] font-medium">¥{room.OTA}</td>
                        <td className="text-center py-3 px-3 text-[#D4A853] font-medium">¥{room.member}</td>
                        <td className="text-center py-3 px-3 text-[#1A1F2E] font-medium">¥{room.walkIn}</td>
                        <td className="text-center py-3 px-3">
                          <Badge className="bg-[#10B981]/10 text-[#10B981] text-xs">
                            {Math.round((1 - room.OTA / room.rackRate) * 100)}% off
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
