'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Globe, Plus, Eye, Edit, Trash2, Copy, ExternalLink,
  Image, FileText, Settings, CheckCircle2, Clock
} from 'lucide-react';

interface Site {
  id: string;
  name: string;
  domain: string;
  status: 'published' | 'draft';
  lastModified: string;
  visitors: number;
  bookings: number;
}

const mockSites: Site[] = [
  { id: '1', name: '喜雀国际酒店·深圳', domain: 'xique-sz.xique.ai', status: 'published', lastModified: '2025-07-08', visitors: 2345, bookings: 67 },
  { id: '2', name: '喜雀商务酒店·广州', domain: 'xique-gz.xique.ai', status: 'published', lastModified: '2025-07-05', visitors: 1234, bookings: 34 },
  { id: '3', name: '喜雀海景度假村·三亚', domain: 'xique-sy.xique.ai', status: 'draft', lastModified: '2025-07-10', visitors: 0, bookings: 0 },
];

export default function GroupSitePage() {
  const [sites] = useState<Site[]>(mockSites);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">集团微官网</h1>
          <p className="text-sm text-[#6B7280] mt-1">集团/酒店品牌官网管理，支持可视化编辑</p>
        </div>
        <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 创建官网
        </Button>
      </div>

      {/* 说明 */}
      <Card className="mb-6 bg-gradient-to-r from-[#D4A853]/5 to-transparent border-[#D4A853]/20">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-[#D4A853] shrink-0 mt-0.5" />
            <div className="text-sm text-[#6B7280]">
              <strong className="text-[#1A1F2E]">微官网是什么？</strong> 为每家酒店生成一个品牌官网页面，支持在线展示房型、价格、设施，并可直接预订。无需开发，可视化拖拽编辑，一键发布。
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 官网列表 */}
      <div className="space-y-4">
        {sites.map(site => (
          <Card key={site.id}>
            <CardContent className="pt-4">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  site.status === 'published' ? 'bg-[#10B981]/10' : 'bg-gray-100'
                }`}>
                  <Globe className={`w-7 h-7 ${site.status === 'published' ? 'text-[#10B981]' : 'text-gray-400'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-[#1A1F2E] text-lg">{site.name}</span>
                    <Badge className={
                      site.status === 'published' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {site.status === 'published' ? '已发布' : '草稿'}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#6B7280] flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" />
                    <code className="text-xs bg-gray-100 px-2 py-0.5 rounded">{site.domain}</code>
                    <Button size="sm" variant="ghost" className="h-5 px-1"><Copy className="w-3 h-3" /></Button>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-[#6B7280]">
                    <span>访客：{site.visitors.toLocaleString()}</span>
                    <span>预订：{site.bookings}</span>
                    <span>最后修改：{site.lastModified}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline"><Edit className="w-3 h-3 mr-1" />编辑页面</Button>
                    <Button size="sm" variant="outline"><Eye className="w-3 h-3 mr-1" />预览</Button>
                    <Button size="sm" variant="outline"><Settings className="w-3 h-3 mr-1" />设置</Button>
                    {site.status === 'published' && (
                      <Button size="sm" variant="outline"><ExternalLink className="w-3 h-3 mr-1" />访问</Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
