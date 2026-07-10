'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Shield, Lock, Eye, Key, FileText, AlertTriangle, CheckCircle2,
  Clock, Users, Settings, Search, Filter, Download, RefreshCw,
  Bot, Zap, Database, Globe, ChevronRight, Activity
} from 'lucide-react';

interface AuditLog {
  id: string;
  time: string;
  user: string;
  action: string;
  target: string;
  result: 'success' | 'failed' | 'blocked';
  ip: string;
  details: string;
}

interface Permission {
  id: string;
  module: string;
  icon: React.ElementType;
  permissions: { name: string; enabled: boolean; level: string }[];
}

const auditLogs: AuditLog[] = [
  { id: '1', time: '23:15:02', user: 'admin', action: 'AI 执行任务', target: '生成经营日报', result: 'success', ip: '192.168.1.100', details: 'AI 工作台调用 PMS 数据生成日报' },
  { id: '2', time: '23:12:45', user: 'admin', action: 'AI 浏览器', target: '访问携程 eBooking', result: 'success', ip: '192.168.1.100', details: 'AI 浏览器打开携程后台，读取订单数据' },
  { id: '3', time: '22:58:30', user: 'manager', action: '修改房价', target: '豪华大床房', result: 'success', ip: '192.168.1.105', details: '房价从 ¥680 调整为 ¥720' },
  { id: '4', time: '22:45:12', user: 'ai-bot', action: 'AI 自动调价', target: '全房型', result: 'blocked', ip: '-', details: 'AI 建议调价幅度超过阈值，需人工确认' },
  { id: '5', time: '22:30:00', user: 'admin', action: '权限变更', target: '前台-张三', result: 'success', ip: '192.168.1.100', details: '授予「退房操作」权限' },
  { id: '6', time: '21:15:33', user: 'unknown', action: '登录尝试', target: '管理后台', result: 'failed', ip: '45.33.12.88', details: '连续 3 次密码错误，IP 已临时封禁' },
];

const permissions: Permission[] = [
  {
    id: 'pms',
    module: 'PMS 经营数据',
    icon: Database,
    permissions: [
      { name: '查看房态数据', enabled: true, level: 'AI + 人工' },
      { name: '修改房价', enabled: true, level: '需人工确认' },
      { name: '执行入住/退房', enabled: true, level: '仅人工' },
      { name: '查看财务报表', enabled: true, level: 'AI + 人工' },
    ],
  },
  {
    id: 'channel',
    module: '渠道操作',
    icon: Globe,
    permissions: [
      { name: '读取渠道订单', enabled: true, level: 'AI + 人工' },
      { name: '回复渠道点评', enabled: true, level: 'AI 建议 + 人工确认' },
      { name: '修改渠道房价', enabled: true, level: '需人工确认' },
      { name: '上下架房源', enabled: true, level: '仅人工' },
    ],
  },
  {
    id: 'ai',
    module: 'AI 能力',
    icon: Bot,
    permissions: [
      { name: 'AI 工作台任务执行', enabled: true, level: 'AI 自主' },
      { name: 'AI 浏览器操作', enabled: true, level: 'AI + 人工确认' },
      { name: 'AI 自动定价', enabled: true, level: 'AI 建议 + 人工确认' },
      { name: 'AI 生成内容', enabled: true, level: 'AI 自主' },
    ],
  },
  {
    id: 'system',
    module: '系统管理',
    icon: Settings,
    permissions: [
      { name: '用户权限管理', enabled: true, level: '仅管理员' },
      { name: '查看操作日志', enabled: true, level: '管理员 + AI' },
      { name: '数据导出', enabled: true, level: '仅管理员' },
      { name: '系统配置', enabled: true, level: '仅管理员' },
    ],
  },
];

export default function AISecurityPage() {
  const [activeTab, setActiveTab] = useState<'permissions' | 'audit' | 'settings'>('permissions');
  const [logFilter, setLogFilter] = useState('all');

  const filteredLogs = logFilter === 'all' ? auditLogs : auditLogs.filter(l => l.result === logFilter);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
              <Shield className="w-5 h-5 text-white" />
            </div>
            AI 安全与权限管理
          </h1>
          <p className="text-slate-500 mt-1">全链路可见、可控、可审计 — 确保 AI 操作安全合规</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            安全运行中
          </Badge>
        </div>
      </div>

      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: Shield, label: '安全策略', value: '12 项', color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { icon: Activity, label: '今日 AI 操作', value: '47 次', color: 'text-blue-500', bg: 'bg-blue-50' },
          { icon: AlertTriangle, label: '拦截风险', value: '3 次', color: 'text-amber-500', bg: 'bg-amber-50' },
          { icon: Clock, label: '审计日志', value: '156 条', color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <Card key={i} className="border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'permissions' as const, label: '权限控制', icon: Lock },
          { id: 'audit' as const, label: '操作审计', icon: FileText },
          { id: 'settings' as const, label: '安全设置', icon: Settings },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Permissions Tab */}
      {activeTab === 'permissions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {permissions.map(perm => (
            <Card key={perm.id} className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-50">
                    <perm.icon className="w-4 h-4 text-blue-500" />
                  </div>
                  {perm.module}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {perm.permissions.map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          <Badge variant="outline" className="text-xs">{p.level}</Badge>
                        </p>
                      </div>
                      <Switch checked={p.enabled} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Audit Log Tab */}
      {activeTab === 'audit' && (
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-slate-500" />
                操作审计日志
              </CardTitle>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {['all', 'success', 'failed', 'blocked'].map(filter => (
                    <button
                      key={filter}
                      onClick={() => setLogFilter(filter)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium ${
                        logFilter === filter ? 'bg-blue-100 text-blue-700' : 'text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {filter === 'all' ? '全部' : filter === 'success' ? '成功' : filter === 'failed' ? '失败' : '拦截'}
                    </button>
                  ))}
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-1" />
                  导出
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredLogs.map(log => (
                <div key={log.id} className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all">
                  <div className="flex-shrink-0">
                    {log.result === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : log.result === 'failed' ? (
                      <AlertTriangle className="w-5 h-5 text-red-500" />
                    ) : (
                      <Shield className="w-5 h-5 text-amber-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-900">{log.action}</span>
                      <span className="text-sm text-slate-500">→ {log.target}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{log.details}</p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <p className="text-xs text-slate-500">{log.user}</p>
                    <p className="text-xs text-slate-400">{log.time}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`flex-shrink-0 ${
                      log.result === 'success' ? 'border-emerald-200 text-emerald-700 bg-emerald-50' :
                      log.result === 'failed' ? 'border-red-200 text-red-700 bg-red-50' :
                      'border-amber-200 text-amber-700 bg-amber-50'
                    }`}
                  >
                    {log.result === 'success' ? '成功' : log.result === 'failed' ? '失败' : '已拦截'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-500" />
                AI 操作安全策略
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: 'AI 操作需人工确认', desc: '涉及金额变更、订单取消等敏感操作需人工审批', enabled: true },
                  { label: 'AI 自动定价限制', desc: 'AI 调价幅度不超过 ±20%，超出需人工确认', enabled: true },
                  { label: 'AI 浏览器沙箱模式', desc: 'AI 浏览器在隔离沙箱中运行，防止数据泄露', enabled: true },
                  { label: '操作日志自动记录', desc: '所有 AI 操作自动记录审计日志，保留 90 天', enabled: true },
                  { label: '异常行为自动拦截', desc: '检测到异常操作模式时自动拦截并通知管理员', enabled: true },
                  { label: '数据隔离', desc: '不同酒店/租户数据严格隔离，AI 无法跨租户访问', enabled: true },
                ].map((setting, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{setting.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{setting.desc}</p>
                    </div>
                    <Switch checked={setting.enabled} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-500" />
                API 密钥管理
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'PMS API', key: 'sk-pms-****-****-a3f2', status: 'active', lastUsed: '5 分钟前' },
                  { name: '携程渠道 API', key: 'sk-ctrip-****-****-b7e1', status: 'active', lastUsed: '12 分钟前' },
                  { name: '美团渠道 API', key: 'sk-mt-****-****-c9d4', status: 'active', lastUsed: '1 小时前' },
                  { name: 'AI 模型 API', key: 'sk-ai-****-****-e5f8', status: 'active', lastUsed: '刚刚' },
                ].map((api, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-emerald-50">
                        <Key className="w-4 h-4 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{api.name}</p>
                        <p className="text-xs text-slate-500 font-mono">{api.key}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">活跃</Badge>
                      <p className="text-xs text-slate-500 mt-1">最后使用：{api.lastUsed}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
