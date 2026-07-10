'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Code2, Key, Globe, Webhook, FileText, Shield,
  Copy, Eye, RefreshCw, Plus, CheckCircle2, Clock
} from 'lucide-react';

interface ApiKey {
  id: string;
  name: string;
  key: string;
  permissions: string[];
  lastUsed: string;
  status: 'active' | 'revoked';
  createdAt: string;
}

const mockKeys: ApiKey[] = [
  { id: '1', name: '生产环境密钥', key: 'xq_live_sk_****...a3f8', permissions: ['rooms.read', 'reservations.write', 'guests.read'], lastUsed: '5分钟前', status: 'active', createdAt: '2025-06-01' },
  { id: '2', name: '测试环境密钥', key: 'xq_test_sk_****...b7d2', permissions: ['rooms.read', 'rooms.write', 'reservations.read', 'reservations.write'], lastUsed: '1小时前', status: 'active', createdAt: '2025-06-15' },
  { id: '3', name: '旧版密钥（已废弃）', key: 'xq_live_sk_****...c1e5', permissions: ['*'], lastUsed: '30天前', status: 'revoked', createdAt: '2025-03-01' },
];

const apiEndpoints = [
  { method: 'GET', path: '/api/v1/rooms', desc: '获取房间列表', auth: 'rooms.read' },
  { method: 'POST', path: '/api/v1/reservations', desc: '创建预订', auth: 'reservations.write' },
  { method: 'GET', path: '/api/v1/reservations/{id}', desc: '查询预订详情', auth: 'reservations.read' },
  { method: 'POST', path: '/api/v1/check-in', desc: '办理入住', auth: 'reservations.write' },
  { method: 'POST', path: '/api/v1/check-out', desc: '办理退房', auth: 'reservations.write' },
  { method: 'GET', path: '/api/v1/guests', desc: '获取宾客列表', auth: 'guests.read' },
  { method: 'POST', path: '/api/v1/guests', desc: '创建宾客档案', auth: 'guests.write' },
  { method: 'GET', path: '/api/v1/revenue', desc: '获取营收数据', auth: 'finance.read' },
  { method: 'POST', path: '/api/v1/webhooks', desc: '注册 Webhook', auth: 'webhooks.write' },
];

export default function OpenPlatformPage() {
  const [keys] = useState<ApiKey[]>(mockKeys);
  const [activeTab, setActiveTab] = useState<'keys' | 'docs' | 'webhooks'>('docs');

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">开放平台</h1>
          <p className="text-sm text-[#6B7280] mt-1">API 接口、Webhook、第三方系统集成</p>
        </div>
      </div>

      {/* Tab */}
      <div className="flex gap-1 mb-6 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { key: 'docs', label: 'API 文档', icon: FileText },
          { key: 'keys', label: '密钥管理', icon: Key },
          { key: 'webhooks', label: 'Webhook', icon: Webhook },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.key ? 'bg-white text-[#1A1F2E] shadow-sm' : 'text-[#6B7280] hover:text-[#1A1F2E]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'docs' && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[#3B82F6]" />
              API 接口列表
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {apiEndpoints.map((ep, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <Badge className={`text-xs font-mono ${
                    ep.method === 'GET' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                    'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20'
                  }`}>
                    {ep.method}
                  </Badge>
                  <code className="text-sm font-mono text-[#1A1F2E]">{ep.path}</code>
                  <span className="text-sm text-[#6B7280] flex-1">{ep.desc}</span>
                  <Badge variant="outline" className="text-xs">{ep.auth}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'keys' && (
        <>
          <div className="flex justify-end mb-4">
            <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
              <Plus className="w-4 h-4 mr-2" /> 创建 API Key
            </Button>
          </div>
          <div className="space-y-4">
            {keys.map(apiKey => (
              <Card key={apiKey.id} className={apiKey.status === 'revoked' ? 'opacity-50' : ''}>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      apiKey.status === 'active' ? 'bg-[#10B981]/10' : 'bg-gray-100'
                    }`}>
                      <Key className={`w-5 h-5 ${apiKey.status === 'active' ? 'text-[#10B981]' : 'text-gray-400'}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#1A1F2E]">{apiKey.name}</span>
                        <Badge className={apiKey.status === 'active' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' : 'bg-gray-100 text-gray-500'}>
                          {apiKey.status === 'active' ? '活跃' : '已撤销'}
                        </Badge>
                      </div>
                      <code className="text-xs text-[#6B7280] mt-1 block">{apiKey.key}</code>
                      <div className="flex items-center gap-3 mt-2 text-xs text-[#6B7280]">
                        <span>权限：{apiKey.permissions.join(', ')}</span>
                        <span>最后使用：{apiKey.lastUsed}</span>
                        <span>创建：{apiKey.createdAt}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {apiKey.status === 'active' && (
                        <>
                          <Button size="sm" variant="outline"><RefreshCw className="w-3 h-3 mr-1" />轮换</Button>
                          <Button size="sm" variant="outline" className="text-[#EF4444]">撤销</Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {activeTab === 'webhooks' && (
        <Card>
          <CardContent className="pt-4">
            <div className="text-center py-12">
              <Webhook className="w-12 h-12 text-[#6B7280] mx-auto mb-4" />
              <h3 className="font-bold text-[#1A1F2E] mb-2">Webhook 事件订阅</h3>
              <p className="text-sm text-[#6B7280] mb-4">配置 Webhook 接收实时事件通知（入住、退房、预订变更等）</p>
              <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
                <Plus className="w-4 h-4 mr-2" /> 添加 Webhook
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
