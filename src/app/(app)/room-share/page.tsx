'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Share2, Copy, CheckCircle2, Eye, Calendar, Link2,
  QrCode, Clock, Users, Home
} from 'lucide-react';

interface ShareLink {
  id: string;
  title: string;
  type: 'room' | 'floor' | 'building';
  target: string;
  url: string;
  views: number;
  createdAt: string;
  expiresAt: string;
  active: boolean;
}

const mockLinks: ShareLink[] = [
  { id: '1', title: '8楼豪华大床房', type: 'room', target: '801-808', url: 'https://xique.ai/s/abc123', views: 234, createdAt: '2025-07-08', expiresAt: '2025-08-08', active: true },
  { id: '2', title: '整栋别墅', type: 'building', target: 'A栋', url: 'https://xique.ai/s/def456', views: 89, createdAt: '2025-07-05', expiresAt: '2025-07-20', active: true },
  { id: '3', title: '3楼标准间', type: 'floor', target: '3楼', url: 'https://xique.ai/s/ghi789', views: 156, createdAt: '2025-07-01', expiresAt: '2025-07-31', active: false },
];

export default function RoomSharePage() {
  const [links, setLinks] = useState<ShareLink[]>(mockLinks);
  const [copied, setCopied] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleToggle = (id: string) => {
    setLinks(links.map(l => l.id === id ? { ...l, active: !l.active } : l));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">房态分享</h1>
          <p className="text-sm text-[#6B7280] mt-1">生成分享链接，方便业主/房东远程查看房态</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Share2 className="w-4 h-4 mr-2" /> 创建分享
        </Button>
      </div>

      {/* 说明 */}
      <Card className="mb-6 bg-gradient-to-r from-[#3B82F6]/5 to-transparent border-[#3B82F6]/20">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Share2 className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
            <div className="text-sm text-[#6B7280]">
              <strong className="text-[#1A1F2E]">什么是房态分享？</strong> 生成一个专属链接，发送给业主或房东，他们可以在线查看指定房间/楼层/整栋的实时房态（空置/已订/已住/清洁中），无需登录系统。链接可设置有效期。
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 分享链接列表 */}
      <div className="space-y-4">
        {links.map(link => (
          <Card key={link.id} className={link.active ? '' : 'opacity-60'}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  link.type === 'room' ? 'bg-[#3B82F6]/10' :
                  link.type === 'floor' ? 'bg-[#10B981]/10' : 'bg-[#D4A853]/10'
                }`}>
                  {link.type === 'room' ? <Home className="w-6 h-6 text-[#3B82F6]" /> :
                   link.type === 'floor' ? <Users className="w-6 h-6 text-[#10B981]" /> :
                   <Home className="w-6 h-6 text-[#D4A853]" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A1F2E]">{link.title}</span>
                    <Badge variant="outline" className="text-xs">
                      {link.type === 'room' ? '房间' : link.type === 'floor' ? '楼层' : '整栋'}
                    </Badge>
                    <Badge className={link.active ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' : 'bg-gray-100 text-gray-500'}>
                      {link.active ? '生效中' : '已失效'}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1 flex items-center gap-3">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{link.views} 次浏览</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{link.createdAt} 创建</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{link.expiresAt} 到期</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <code className="text-xs bg-gray-100 px-2 py-1 rounded text-[#6B7280] flex-1 truncate">{link.url}</code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopy(link.url, link.id)}
                    >
                      {copied === link.id ? <CheckCircle2 className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
                      {copied === link.id ? '已复制' : '复制'}
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline" onClick={() => handleToggle(link.id)}>
                    {link.active ? '停用' : '启用'}
                  </Button>
                  <Button size="sm" variant="outline"><QrCode className="w-3 h-3 mr-1" />二维码</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 创建分享弹窗 */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">创建房态分享链接</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#6B7280]">分享标题</label>
                <input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" placeholder="如：8楼豪华大床房" />
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">分享范围</label>
                <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg">
                  <option>指定房间</option>
                  <option>指定楼层</option>
                  <option>整栋建筑</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">有效期</label>
                <select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg">
                  <option>7 天</option>
                  <option>15 天</option>
                  <option>30 天</option>
                  <option>永久</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-[#6B7280]">显示内容</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {['房态状态', '房型信息', '价格', '入住客人', '清洁状态'].map(item => (
                    <label key={item} className="flex items-center gap-1 text-sm">
                      <input type="checkbox" defaultChecked={item !== '入住客人'} /> {item}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setShowCreate(false)}>取消</Button>
              <Button className="flex-1 bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white" onClick={() => setShowCreate(false)}>生成链接</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
