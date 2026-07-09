'use client';

import { useState } from 'react';
import {
  BrainCircuit, TrendingUp, TrendingDown, Zap, CheckCircle2,
  Clock, AlertCircle, ArrowRight, RefreshCw, Play, Pause,
  Target, DollarSign, Percent, BedDouble, BarChart3,
  ChevronRight, Activity, Wifi, WifiOff, Sparkles,
  ExternalLink, Globe, MessageSquare, Settings, Link2, Unlink,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// AI 策略推荐
const aiStrategies = [
  {
    id: 1,
    type: 'pricing',
    priority: 'high',
    title: '周末豪华大床房提价 15%',
    desc: '基于历史数据，本周末预计入住率达 92%，建议提前调价以最大化收益',
    impact: '+¥8,400',
    confidence: 94,
    status: 'pending',
    rooms: '5间',
    dates: '7月12日-13日',
  },
  {
    id: 2,
    type: 'channel',
    priority: 'high',
    title: '关闭美团特价双床房',
    desc: '美团渠道该房型佣金率 18%，当前直销渠道有足够库存可承接',
    impact: '+¥3,200',
    confidence: 87,
    status: 'pending',
    rooms: '3间',
    dates: '7月10日-15日',
  },
  {
    id: 3,
    type: 'upgrade',
    priority: 'medium',
    title: '推送行政套房升级优惠',
    desc: '12位预订标准大床房的会员符合升级条件，推送升级优惠可提升客单价',
    impact: '+¥5,600',
    confidence: 78,
    status: 'pending',
    rooms: '12位客人',
    dates: '7月10日-12日',
  },
  {
    id: 4,
    type: 'pricing',
    priority: 'medium',
    title: '工作日标准间降价 8%',
    desc: '周一至周四入住率仅 45%，适度降价可提升基础房型填充率',
    impact: '+¥4,100',
    confidence: 82,
    status: 'executed',
    rooms: '8间',
    dates: '7月14日-18日',
  },
  {
    id: 5,
    type: 'channel',
    priority: 'low',
    title: '增加飞猪渠道曝光',
    desc: '飞猪渠道转化率近期上升 23%，建议增加该渠道房量分配',
    impact: '+¥2,800',
    confidence: 71,
    status: 'pending',
    rooms: '4间',
    dates: '7月10日-20日',
  },
];

// 同步数据
const syncData = [
  { key: '房态数据', status: 'synced', lastSync: '2 秒前', count: '156 间' },
  { key: '预订数据', status: 'synced', lastSync: '5 秒前', count: '89 条' },
  { key: '价格数据', status: 'synced', lastSync: '1 分钟前', count: '42 条' },
  { key: '会员数据', status: 'synced', lastSync: '3 分钟前', count: '1,247 人' },
  { key: '营收数据', status: 'syncing', lastSync: '同步中...', count: '-' },
];

// 效果对比
const performanceData = [
  { metric: '入住率', before: 72, after: 89, unit: '%' },
  { metric: '平均房价', before: 486, after: 568, unit: '¥' },
  { metric: 'RevPAR', before: 350, after: 506, unit: '¥' },
  { metric: '直销占比', before: 35, after: 52, unit: '%' },
  { metric: '会员复购率', before: 28, after: 41, unit: '%' },
];

export default function AIMasterPage() {
  const [strategies, setStrategies] = useState(aiStrategies);
  const [autoMode, setAutoMode] = useState(true);
  const [connected, setConnected] = useState(true);
  const [showAppPanel, setShowAppPanel] = useState(false);

  const executeStrategy = (id: number) => {
    setStrategies(prev => prev.map(s =>
      s.id === id ? { ...s, status: 'executed' } : s
    ));
  };

  const executeAll = () => {
    setStrategies(prev => prev.map(s => ({ ...s, status: 'executed' })));
  };

  const pendingCount = strategies.filter(s => s.status === 'pending').length;
  const executedCount = strategies.filter(s => s.status === 'executed').length;
  const totalImpact = strategies
    .filter(s => s.status === 'pending')
    .reduce((sum, s) => sum + parseInt(s.impact.replace(/[^0-9]/g, '')), 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between animate-fadeIn">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl text-white shadow-lg shadow-violet-500/20">
              <BrainCircuit className="h-6 w-6" />
            </div>
            AI 满房大师
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            智能收益优化引擎 · 基于实时数据自动制定最优策略
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAppPanel(!showAppPanel)}
            className="gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            打开 AI 应用
          </Button>
          <div className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium',
            connected ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
          )}>
            {connected ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
            {connected ? '已连接' : '未连接'}
          </div>
          <button
            onClick={() => setAutoMode(!autoMode)}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
              autoMode
                ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/20'
                : 'bg-muted text-muted-foreground'
            )}
          >
            {autoMode ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            {autoMode ? '自动执行中' : '手动模式'}
          </button>
        </div>
      </div>

      {/* AI App Connection Panel */}
      {showAppPanel && (
        <Card className="border-violet-200 bg-gradient-to-r from-violet-50 via-purple-50 to-indigo-50 dark:from-violet-950/30 dark:via-purple-950/30 dark:to-indigo-950/30 animate-slideIn">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-violet-100">
                  <Globe className="h-7 w-7 text-violet-600" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg">喜雀AI满房大师</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    独立部署在 Coze 平台的 AI 应用 · 对话式交互 · 数据看板 · 智能分析
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-emerald-700">应用在线</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      最后同步: 刚刚
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Activity className="h-3 w-3 text-emerald-500" />
                      数据双向同步正常
                    </div>
                  </div>
                </div>
              </div>
              <Button size="sm" className="gap-2 bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-500/20">
                <MessageSquare className="h-4 w-4" />
                进入对话
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5 pt-5 border-t border-violet-200/50 dark:border-violet-800/50">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">数据同步</p>
                <p className="text-sm font-bold text-emerald-600 mt-1">实时双向</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">API 状态</p>
                <p className="text-sm font-bold text-emerald-600 mt-1">正常</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">今日调用</p>
                <p className="text-sm font-bold text-foreground mt-1">1,247 次</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">响应延迟</p>
                <p className="text-sm font-bold text-foreground mt-1">45ms</p>
              </div>
            </div>
            <div className="mt-5 pt-5 border-t border-violet-200/50 dark:border-violet-800/50">
              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Link2 className="h-4 w-4 text-violet-600" />
                对接配置
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="flex items-center gap-2 p-2.5 bg-white/60 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs">房态数据推送</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 bg-white/60 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs">预订数据同步</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 bg-white/60 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs">价格策略下发</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 bg-white/60 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs">会员数据共享</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 bg-white/60 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs">营收数据回传</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 bg-white/60 rounded-lg">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-xs">渠道数据聚合</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-lg">
              <Target className="h-5 w-5 text-violet-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">待执行策略</p>
              <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">已执行策略</p>
              <p className="text-2xl font-bold text-foreground">{executedCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">预计增收</p>
              <p className="text-2xl font-bold text-foreground">¥{totalImpact.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Activity className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">AI 置信度</p>
              <p className="text-2xl font-bold text-foreground">86%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-12 gap-6">
        {/* AI Strategies */}
        <div className="col-span-7 space-y-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-violet-500" />
              AI 智能策略
            </h2>
            {pendingCount > 0 && (
              <button
                onClick={executeAll}
                className="flex items-center gap-2 px-3 py-1.5 bg-violet-50 text-violet-700 rounded-lg text-sm font-medium hover:bg-violet-100 transition-colors"
              >
                <Zap className="h-4 w-4" />
                一键全部执行
              </button>
            )}
          </div>

          <div className="space-y-3">
            {strategies.map((strategy, index) => (
              <div
                key={strategy.id}
                className={cn(
                  'bg-card rounded-xl p-4 border transition-all',
                  strategy.status === 'executed'
                    ? 'border-emerald-200 bg-emerald-50/30'
                    : 'border-border/50 hover:border-violet-200 hover:shadow-md'
                )}
                style={{ animationDelay: `${0.3 + index * 0.05}s` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={cn(
                        'px-2 py-0.5 rounded text-xs font-medium',
                        strategy.priority === 'high' ? 'bg-red-100 text-red-700' :
                        strategy.priority === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-blue-100 text-blue-700'
                      )}>
                        {strategy.priority === 'high' ? '高优' : strategy.priority === 'medium' ? '中优' : '低优'}
                      </span>
                      <span className={cn(
                        'px-2 py-0.5 rounded text-xs font-medium',
                        strategy.type === 'pricing' ? 'bg-violet-100 text-violet-700' :
                        strategy.type === 'channel' ? 'bg-blue-100 text-blue-700' :
                        'bg-emerald-100 text-emerald-700'
                      )}>
                        {strategy.type === 'pricing' ? '定价' : strategy.type === 'channel' ? '渠道' : '升级'}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        置信度 {strategy.confidence}%
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{strategy.title}</h3>
                    <p className="text-sm text-muted-foreground">{strategy.desc}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <BedDouble className="h-3 w-3" /> {strategy.rooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {strategy.dates}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 ml-4">
                    <span className="text-lg font-bold text-emerald-600">{strategy.impact}</span>
                    {strategy.status === 'pending' ? (
                      <button
                        onClick={() => executeStrategy(strategy.id)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-violet-500 text-white rounded-lg text-xs font-medium hover:bg-violet-600 transition-colors"
                      >
                        <Zap className="h-3 w-3" />
                        执行
                      </button>
                    ) : (
                      <span className="flex items-center gap-1 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        已执行
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className="col-span-5 space-y-6">
          {/* Data Sync */}
          <div className="bg-card rounded-xl p-5 border border-border/50 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-blue-500" />
                数据同步状态
              </h3>
              <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                <RefreshCw className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <div className="space-y-3">
              {syncData.map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'w-2 h-2 rounded-full',
                      item.status === 'synced' ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'
                    )} />
                    <span className="text-sm font-medium text-foreground">{item.key}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-foreground">{item.count}</p>
                    <p className="text-xs text-muted-foreground">{item.lastSync}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance */}
          <div className="bg-card rounded-xl p-5 border border-border/50 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
            <h3 className="font-semibold text-foreground flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-emerald-500" />
              AI 优化效果（近30天）
            </h3>
            <div className="space-y-4">
              {performanceData.map((item, index) => {
                const improvement = Math.round(((item.after - item.before) / item.before) * 100);
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-muted-foreground">{item.metric}</span>
                      <span className="text-sm font-medium text-emerald-600 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" />
                        +{improvement}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-12">
                        {item.unit === '¥' ? '¥' : ''}{item.before}{item.unit === '%' ? '%' : ''}
                      </span>
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-1000"
                          style={{ width: `${(item.after / (item.unit === '¥' ? 700 : 100)) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-foreground w-12 text-right">
                        {item.unit === '¥' ? '¥' : ''}{item.after}{item.unit === '%' ? '%' : ''}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
