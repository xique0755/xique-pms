'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Sparkles, Send, CheckCircle2, Clock, AlertCircle, Play,
  Pause, RotateCcw, ChevronRight, Bot, Target, Zap,
  FileText, BarChart3, MessageSquare, Globe, Database,
  Shield, Users, TrendingUp, Calendar, DollarSign,
  ArrowRight, Loader2, X
} from 'lucide-react';

interface Task {
  id: string;
  name: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  source: string;
  result?: string;
}

interface WorkSession {
  id: string;
  goal: string;
  status: 'idle' | 'running' | 'completed';
  tasks: Task[];
  createdAt: string;
}

const quickGoals = [
  { icon: BarChart3, label: '生成今日经营日报', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: DollarSign, label: '汇总昨日全渠道营收', color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { icon: AlertCircle, label: '检查渠道异常订单', color: 'text-amber-500', bg: 'bg-amber-50' },
  { icon: MessageSquare, label: '回复待处理点评', color: 'text-purple-500', bg: 'bg-purple-50' },
  { icon: TrendingUp, label: '分析本周入住率趋势', color: 'text-cyan-500', bg: 'bg-cyan-50' },
  { icon: Calendar, label: '检查未来7天预订情况', color: 'text-pink-500', bg: 'bg-pink-50' },
];

const connectedPlatforms = [
  { name: '携程', color: '#2577E3', status: 'connected' },
  { name: '美团', color: '#FFD43B', status: 'connected' },
  { name: '飞猪', color: '#FF6A00', status: 'connected' },
  { name: '抖音', color: '#000000', status: 'connected' },
  { name: '小红书', color: '#FE2C55', status: 'connected' },
  { name: 'Booking', color: '#003580', status: 'disconnected' },
  { name: 'Agoda', color: '#5C2D91', status: 'disconnected' },
  { name: 'Expedia', color: '#00355F', status: 'disconnected' },
];

export default function AIWorkbenchPage() {
  const [goalInput, setGoalInput] = useState('');
  const [sessions, setSessions] = useState<WorkSession[]>([
    {
      id: '1',
      goal: '生成今日经营日报',
      status: 'completed',
      createdAt: '今天 09:30',
      tasks: [
        { id: 't1', name: '从 PMS 获取今日入住数据', status: 'completed', source: 'PMS', result: '今日入住 87 间，入住率 78%' },
        { id: 't2', name: '汇总各渠道营收', status: 'completed', source: '渠道', result: '携程 ¥45,200 / 美团 ¥28,600 / 直销 ¥18,400' },
        { id: 't3', name: '对比昨日数据', status: 'completed', source: 'PMS', result: '营收环比 +12.3%，入住率 +5.2%' },
        { id: 't4', name: '生成日报文档', status: 'completed', source: 'AI', result: '已生成 PDF 日报，已推送至企微群' },
      ],
    },
    {
      id: '2',
      goal: '检查渠道异常订单',
      status: 'completed',
      createdAt: '今天 08:15',
      tasks: [
        { id: 't5', name: '扫描携程订单', status: 'completed', source: '携程', result: '发现 2 笔疑似重复预订' },
        { id: 't6', name: '扫描美团订单', status: 'completed', source: '美团', result: '正常，无异常' },
        { id: 't7', name: '核对房态冲突', status: 'completed', source: 'PMS', result: '已标记冲突房间 302、508' },
      ],
    },
  ]);
  const [activeSession, setActiveSession] = useState<WorkSession | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleStartGoal = () => {
    if (!goalInput.trim()) return;

    const newSession: WorkSession = {
      id: Date.now().toString(),
      goal: goalInput,
      status: 'running',
      createdAt: '刚刚',
      tasks: [
        { id: `t${Date.now()}-1`, name: '理解目标，拆解任务...', status: 'running', source: 'AI' },
        { id: `t${Date.now()}-2`, name: '从 PMS 获取相关数据', status: 'pending', source: 'PMS' },
        { id: `t${Date.now()}-3`, name: '查询渠道信息', status: 'pending', source: '渠道' },
        { id: `t${Date.now()}-4`, name: '分析并生成结果', status: 'pending', source: 'AI' },
      ],
    };

    setSessions([newSession, ...sessions]);
    setActiveSession(newSession);
    setIsRunning(true);
    setGoalInput('');

    // Simulate task progression
    setTimeout(() => {
      const updated = { ...newSession, tasks: newSession.tasks.map((t, i) => ({
        ...t,
        status: i === 0 ? 'completed' as const : i === 1 ? 'running' as const : 'pending' as const,
        result: i === 0 ? '已拆解为 4 个子任务' : undefined,
      }))};
      setSessions(sessions.map(s => s.id === newSession.id ? updated : s));
      setActiveSession(updated);
    }, 2000);

    setTimeout(() => {
      const updated = { ...newSession, tasks: newSession.tasks.map((t, i) => ({
        ...t,
        status: i <= 1 ? 'completed' as const : i === 2 ? 'running' as const : 'pending' as const,
        result: i === 1 ? '已获取今日经营数据：入住 87 间，营收 ¥92,200' : undefined,
      }))};
      setSessions(sessions.map(s => s.id === newSession.id ? updated : s));
      setActiveSession(updated);
    }, 4000);

    setTimeout(() => {
      const updated = { ...newSession, tasks: newSession.tasks.map((t, i) => ({
        ...t,
        status: i <= 2 ? 'completed' as const : i === 3 ? 'running' as const : 'pending' as const,
        result: i === 2 ? '已查询 3 个渠道，发现 2 条待处理信息' : undefined,
      }))};
      setSessions(sessions.map(s => s.id === newSession.id ? updated : s));
      setActiveSession(updated);
    }, 6000);

    setTimeout(() => {
      const updated = { ...newSession, status: 'completed' as const, tasks: newSession.tasks.map((t, i) => ({
        ...t,
        status: 'completed' as const,
        result: t.result || '任务完成，结果已汇总',
      }))};
      setSessions(sessions.map(s => s.id === newSession.id ? updated : s));
      setActiveSession(updated);
      setIsRunning(false);
    }, 8000);
  };

  const getStatusIcon = (status: Task['status']) => {
    switch (status) {
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case 'running': return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'failed': return <X className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getSourceBadge = (source: string) => {
    const colors: Record<string, string> = {
      'AI': 'bg-purple-100 text-purple-700',
      'PMS': 'bg-blue-100 text-blue-700',
      '渠道': 'bg-amber-100 text-amber-700',
      '携程': 'bg-blue-100 text-blue-700',
      '美团': 'bg-yellow-100 text-yellow-700',
    };
    return colors[source] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            AI 工作台
          </h1>
          <p className="text-slate-500 mt-1">你说目标，AI 执行 — 自动拆解任务，跨系统执行，结果回传</p>
        </div>
        <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1">
          <Zap className="w-3 h-3 mr-1" />
          AI 驱动
        </Badge>
      </div>

      {/* AI Workflow Diagram */}
      <Card className="overflow-hidden border-0 shadow-lg">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-white/20 backdrop-blur">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">喜雀 AI 工作台</h2>
                <p className="text-blue-100 text-sm mt-1">理解商家目标，拆解经营任务，跨 PMS、渠道后台执行并回传结果</p>
              </div>
            </div>
            <Button className="bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur">
              <Sparkles className="w-4 h-4 mr-2" />
              你说目标 · AI 执行
            </Button>
          </div>
        </div>

        {/* Workflow Steps */}
        <div className="p-6 bg-gradient-to-r from-slate-50 to-blue-50/30">
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-blue-500" />
                <span className="font-semibold text-slate-900">商家输入目标</span>
              </div>
              <p className="text-sm text-slate-500">汇总昨日营收、检查渠道异常、生成经营日报...</p>
            </div>
            <ArrowRight className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div className="flex-1 p-4 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <Bot className="w-5 h-5" />
                <span className="font-semibold">AI 理解 & 拆解</span>
              </div>
              <p className="text-sm text-blue-100">分析目标，拆分为可执行子任务，规划执行顺序</p>
            </div>
            <ArrowRight className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div className="flex-1 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-amber-500" />
                <span className="font-semibold text-slate-900">跨系统执行</span>
              </div>
              <p className="text-sm text-slate-500">调数据、看页面、用工具，必要动作交人工确认</p>
            </div>
            <ArrowRight className="w-6 h-6 text-blue-400 flex-shrink-0" />
            <div className="flex-1 p-4 rounded-xl bg-white border border-emerald-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span className="font-semibold text-slate-900">结果回传</span>
              </div>
              <p className="text-sm text-slate-500">汇总结论，生成报告，推送通知</p>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Goal Input */}
        <div className="lg:col-span-2 space-y-6">
          {/* Goal Input Card */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" />
                输入你的经营目标
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <textarea
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  placeholder="例如：帮我汇总昨日各渠道营收，对比上周同期，生成经营日报并推送到企微群..."
                  className="w-full h-32 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 resize-none text-sm"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.metaKey) handleStartGoal();
                  }}
                />
                <Button
                  onClick={handleStartGoal}
                  disabled={!goalInput.trim() || isRunning}
                  className="absolute bottom-3 right-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                >
                  {isRunning ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" />执行中...</>
                  ) : (
                    <><Send className="w-4 h-4 mr-2" />开始执行</>
                  )}
                </Button>
              </div>
              <p className="text-xs text-slate-400 mt-2">按 Cmd+Enter 快速提交</p>
            </CardContent>
          </Card>

          {/* Quick Goals */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                快捷目标
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {quickGoals.map((goal, i) => (
                  <button
                    key={i}
                    onClick={() => setGoalInput(goal.label)}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-all text-left group"
                  >
                    <div className={`p-2 rounded-lg ${goal.bg}`}>
                      <goal.icon className={`w-4 h-4 ${goal.color}`} />
                    </div>
                    <span className="text-sm text-slate-700 group-hover:text-blue-700">{goal.label}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Task Detail */}
          {activeSession && (
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {activeSession.status === 'running' ? (
                      <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    )}
                    {activeSession.goal}
                  </CardTitle>
                  <Badge variant={activeSession.status === 'completed' ? 'default' : 'secondary'}>
                    {activeSession.status === 'completed' ? '已完成' : '执行中'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeSession.tasks.map((task, i) => (
                    <div key={task.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div className="flex-shrink-0 mt-0.5">{getStatusIcon(task.status)}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium text-slate-900">{task.name}</span>
                          <Badge className={`text-xs ${getSourceBadge(task.source)}`}>{task.source}</Badge>
                        </div>
                        {task.result && (
                          <p className="text-sm text-slate-500">{task.result}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: History & Platforms */}
        <div className="space-y-6">
          {/* Connected Platforms */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-500" />
                已连接渠道
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {connectedPlatforms.map((p, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
                      p.status === 'connected'
                        ? 'border-emerald-200 bg-emerald-50'
                        : 'border-slate-200 bg-slate-50 opacity-50'
                    }`}
                  >
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-sm font-medium">{p.name}</span>
                    {p.status === 'connected' && (
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-500" />
                AI 能力支撑
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { icon: Database, label: 'PMS 经营数据', desc: '订单、房态、价格、入住率' },
                  { icon: Globe, label: 'OTA 渠道连接器', desc: '携程、美团、飞猪等' },
                  { icon: Users, label: '商家账号与权限', desc: '多门店权限管理' },
                  { icon: FileText, label: '运营 SOP', desc: '定价、评价、报表工作流' },
                  { icon: Shield, label: '安全与审计', desc: '操作留痕、权限控制' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2">
                    <div className="p-2 rounded-lg bg-purple-50">
                      <item.icon className="w-4 h-4 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.label}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Execution History */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-slate-500" />
                执行历史
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => setActiveSession(session)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      activeSession?.id === session.id
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{session.goal}</p>
                      <p className="text-xs text-slate-500">{session.createdAt}</p>
                    </div>
                    <Badge variant={session.status === 'completed' ? 'default' : 'secondary'} className="flex-shrink-0">
                      {session.status === 'completed' ? '完成' : '执行中'}
                    </Badge>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Security Footer */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-slate-50 to-blue-50/30">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-emerald-500" />
            <h3 className="font-semibold text-slate-900">AI 安全与权限管理</h3>
            <span className="text-sm text-slate-500">全链路可见、可控、可审计</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['权限控制', '操作留痕', '人工确认', '数据隔离', '任务回滚', '算力计费', '安全审计'].map((item, i) => (
              <Badge key={i} variant="outline" className="px-3 py-1 bg-white border-slate-200">
                {item}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
