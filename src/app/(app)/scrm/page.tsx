'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Users, Search, Plus, MessageSquare, Tag, TrendingUp,
  Send, Clock, CheckCircle2, UserPlus, Filter, BarChart3
} from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  phone: string;
  tags: string[];
  source: string;
  lastContact: string;
  status: 'active' | 'inactive' | 'potential';
  totalSpent: number;
  visits: number;
}

interface Task {
  id: string;
  title: string;
  customer: string;
  dueDate: string;
  status: 'pending' | 'done';
  priority: 'high' | 'medium' | 'low';
}

const mockCustomers: Customer[] = [
  { id: '1', name: '王建国', phone: '138****5678', tags: ['VIP', '商务'], source: '企业微信', lastContact: '今天', status: 'active', totalSpent: 28600, visits: 12 },
  { id: '2', name: '李小红', phone: '139****1234', tags: ['新客'], source: '小红书', lastContact: '昨天', status: 'potential', totalSpent: 0, visits: 0 },
  { id: '3', name: '张明', phone: '136****9876', tags: ['会员', '亲子'], source: '微信小程序', lastContact: '3天前', status: 'active', totalSpent: 8900, visits: 5 },
  { id: '4', name: '陈伟', phone: '135****4321', tags: ['协议单位'], source: '企业微信', lastContact: '1周前', status: 'active', totalSpent: 45200, visits: 23 },
  { id: '5', name: '刘芳', phone: '137****8765', tags: ['流失预警'], source: '携程', lastContact: '1月前', status: 'inactive', totalSpent: 3200, visits: 2 },
];

const mockTasks: Task[] = [
  { id: '1', title: '跟进王建国续住意向', customer: '王建国', dueDate: '今天 14:00', status: 'pending', priority: 'high' },
  { id: '2', title: '发送李小红优惠券', customer: '李小红', dueDate: '今天 16:00', status: 'pending', priority: 'medium' },
  { id: '3', title: '回访刘芳满意度', customer: '刘芳', dueDate: '明天', status: 'pending', priority: 'low' },
  { id: '4', title: '确认张明亲子房加床', customer: '张明', dueDate: '已完成', status: 'done', priority: 'medium' },
];

export default function SCRMPage() {
  const [customers] = useState<Customer[]>(mockCustomers);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'customers' | 'tasks' | 'groups'>('customers');

  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'active').length,
    potential: customers.filter(c => c.status === 'potential').length,
    inactive: customers.filter(c => c.status === 'inactive').length,
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">SCRM 私域运营</h1>
          <p className="text-sm text-[#6B7280] mt-1">企业微信客户管理、社群运营、客户跟进</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline"><UserPlus className="w-4 h-4 mr-2" />添加客户</Button>
          <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white"><Plus className="w-4 h-4 mr-2" />创建活码</Button>
        </div>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#6B7280]" />
              <span className="text-sm text-[#6B7280]">客户总数</span>
            </div>
            <div className="text-2xl font-bold text-[#1A1F2E] mt-1">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <span className="text-sm text-[#6B7280]">活跃客户</span>
            </div>
            <div className="text-2xl font-bold text-[#10B981] mt-1">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#3B82F6]" />
              <span className="text-sm text-[#6B7280]">潜在客户</span>
            </div>
            <div className="text-2xl font-bold text-[#3B82F6] mt-1">{stats.potential}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#F59E0B]" />
              <span className="text-sm text-[#6B7280]">待跟进</span>
            </div>
            <div className="text-2xl font-bold text-[#F59E0B] mt-1">{tasks.filter(t => t.status === 'pending').length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tab */}
      <div className="flex gap-1 mb-4 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { key: 'customers', label: '客户列表', icon: Users },
          { key: 'tasks', label: '任务跟进', icon: Clock },
          { key: 'groups', label: '社群管理', icon: MessageSquare },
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

      {activeTab === 'customers' && (
        <>
          {/* 搜索 */}
          <Card className="mb-4">
            <CardContent className="pt-4">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="搜索客户姓名/手机号"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm">
                  <option>全部标签</option>
                  <option>VIP</option>
                  <option>商务</option>
                  <option>会员</option>
                  <option>新客</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* 客户列表 */}
          <Card>
            <CardContent className="pt-4">
              <div className="space-y-3">
                {customers.map(customer => (
                  <div key={customer.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-colors">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                      customer.status === 'active' ? 'bg-[#10B981]' :
                      customer.status === 'potential' ? 'bg-[#3B82F6]' : 'bg-gray-400'
                    }`}>
                      {customer.name[0]}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#1A1F2E]">{customer.name}</span>
                        {customer.tags.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                        ))}
                      </div>
                      <div className="text-sm text-[#6B7280] mt-1">
                        {customer.phone} · 来源：{customer.source} · 最后联系：{customer.lastContact}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#1A1F2E]">¥{customer.totalSpent.toLocaleString()}</div>
                      <div className="text-xs text-[#6B7280]">{customer.visits} 次入住</div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline"><MessageSquare className="w-3 h-3" /></Button>
                      <Button size="sm" variant="outline"><Send className="w-3 h-3" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {activeTab === 'tasks' && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">跟进任务</CardTitle>
              <Button size="sm" className="bg-[#D4A853] text-white"><Plus className="w-3 h-3 mr-1" />新建任务</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className={`flex items-center gap-4 p-4 rounded-xl border ${
                  task.status === 'done' ? 'border-gray-100 bg-gray-50' : 'border-gray-100 hover:border-[#D4A853]/30'
                }`}>
                  <button
                    onClick={() => setTasks(tasks.map(t => t.id === task.id ? { ...t, status: t.status === 'done' ? 'pending' as const : 'done' as const } : t))}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      task.status === 'done' ? 'border-[#10B981] bg-[#10B981]' : 'border-gray-300'
                    }`}
                  >
                    {task.status === 'done' && <CheckCircle2 className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1">
                    <div className={`font-medium ${task.status === 'done' ? 'text-[#6B7280] line-through' : 'text-[#1A1F2E]'}`}>
                      {task.title}
                    </div>
                    <div className="text-sm text-[#6B7280] mt-1">
                      客户：{task.customer} · 截止：{task.dueDate}
                    </div>
                  </div>
                  <Badge className={
                    task.priority === 'high' ? 'bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20' :
                    task.priority === 'medium' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' :
                    'bg-gray-100 text-[#6B7280]'
                  }>
                    {task.priority === 'high' ? '高' : task.priority === 'medium' ? '中' : '低'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === 'groups' && (
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { name: 'VIP客户群', members: 128, messages: 56, status: '活跃' },
            { name: '商务差旅群', members: 89, messages: 23, status: '活跃' },
            { name: '亲子度假群', members: 67, messages: 12, status: '一般' },
            { name: '优惠活动群', members: 256, messages: 89, status: '活跃' },
          ].map(group => (
            <Card key={group.name}>
              <CardContent className="pt-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#07C160]/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#07C160]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-[#1A1F2E]">{group.name}</div>
                    <div className="text-sm text-[#6B7280]">{group.members} 人 · 今日 {group.messages} 条消息</div>
                  </div>
                  <Badge className={group.status === '活跃' ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-gray-100 text-[#6B7280]'}>
                    {group.status}
                  </Badge>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" className="flex-1">群发通知</Button>
                  <Button size="sm" variant="outline" className="flex-1">查看消息</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
