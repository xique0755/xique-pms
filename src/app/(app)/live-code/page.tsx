'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  QrCode, Plus, Eye, Edit, Trash2, Copy, Download,
  Users, TrendingUp, Scan, CheckCircle2, Clock, Share2
} from 'lucide-react';

interface LiveCode {
  id: string;
  name: string;
  type: '获客码' | '活动码' | '员工码' | '渠道码';
  scans: number;
  conversions: number;
  status: 'active' | 'paused';
  createdAt: string;
}

const mockCodes: LiveCode[] = [
  { id: '1', name: '前台获客码', type: '获客码', scans: 1234, conversions: 89, status: 'active', createdAt: '2025-06-01' },
  { id: '2', name: '暑期促销码', type: '活动码', scans: 5678, conversions: 234, status: 'active', createdAt: '2025-07-01' },
  { id: '3', name: '张管家专属码', type: '员工码', scans: 456, conversions: 34, status: 'active', createdAt: '2025-06-15' },
  { id: '4', name: '携程渠道码', type: '渠道码', scans: 890, conversions: 56, status: 'paused', createdAt: '2025-05-20' },
];

export default function LiveCodePage() {
  const [codes] = useState<LiveCode[]>(mockCodes);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">活码获客</h1>
          <p className="text-sm text-[#6B7280] mt-1">生成动态二维码，追踪获客来源，统计转化数据</p>
        </div>
        <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 创建活码
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总扫码</div>
            <div className="text-2xl font-bold">{codes.reduce((sum, c) => sum + c.scans, 0).toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总转化</div>
            <div className="text-2xl font-bold text-[#10B981]">{codes.reduce((sum, c) => sum + c.conversions, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">转化率</div>
            <div className="text-2xl font-bold text-[#D4A853]">
              {((codes.reduce((sum, c) => sum + c.conversions, 0) / codes.reduce((sum, c) => sum + c.scans, 0)) * 100).toFixed(1)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">活跃码数</div>
            <div className="text-2xl font-bold text-[#3B82F6]">{codes.filter(c => c.status === 'active').length}</div>
          </CardContent>
        </Card>
      </div>

      {/* 活码列表 */}
      <div className="space-y-4">
        {codes.map(code => (
          <Card key={code.id}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  code.type === '获客码' ? 'bg-[#3B82F6]/10' :
                  code.type === '活动码' ? 'bg-[#EF4444]/10' :
                  code.type === '员工码' ? 'bg-[#10B981]/10' : 'bg-[#8B5CF6]/10'
                }`}>
                  <QrCode className={`w-7 h-7 ${
                    code.type === '获客码' ? 'text-[#3B82F6]' :
                    code.type === '活动码' ? 'text-[#EF4444]' :
                    code.type === '员工码' ? 'text-[#10B981]' : 'text-[#8B5CF6]'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-[#1A1F2E] text-lg">{code.name}</span>
                    <Badge variant="outline" className="text-xs">{code.type}</Badge>
                    <Badge className={code.status === 'active' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' : 'bg-gray-100 text-gray-500'}>
                      {code.status === 'active' ? '活跃' : '已暂停'}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-6 mt-2 text-sm">
                    <span className="flex items-center gap-1"><Scan className="w-4 h-4 text-[#6B7280]" />扫码 {code.scans.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#10B981]" />转化 {code.conversions}</span>
                    <span className="flex items-center gap-1"><TrendingUp className="w-4 h-4 text-[#D4A853]" />转化率 {((code.conversions / code.scans) * 100).toFixed(1)}%</span>
                    <span className="text-[#6B7280]">创建于 {code.createdAt}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline"><Eye className="w-3 h-3 mr-1" />查看</Button>
                  <Button size="sm" variant="outline"><Download className="w-3 h-3 mr-1" />下载</Button>
                  <Button size="sm" variant="outline"><Share2 className="w-3 h-3 mr-1" />分享</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
