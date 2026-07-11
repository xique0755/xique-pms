'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  Shield, ShieldCheck, ShieldAlert, ShieldOff, Lock, Unlock, Eye, EyeOff,
  Activity, AlertTriangle, CheckCircle2, XCircle, Clock, Server, Cpu,
  HardDrive, Wifi, WifiOff, RefreshCw, Filter, Search, Download,
  TrendingUp, TrendingDown, BarChart3, Users, FileText, Zap,
} from 'lucide-react';

interface SecurityStats {
  todayLogins: number;
  todayFailedLogins: number;
  todayBlockedRequests: number;
  activeLocks: number;
  recentThreats: AuditLog[];
}

interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  detail: string;
  ip: string;
  userAgent: string;
  status: 'success' | 'failed' | 'warning';
  severity: 'info' | 'warn' | 'error' | 'critical';
}

interface HealthData {
  status: string;
  timestamp: string;
  uptime: number;
  memory: { used: number; total: number };
  version: string;
  nodeVersion: string;
  security?: SecurityStats;
  recentAuditLogs?: { logs: AuditLog[] };
  system?: { platform: string; arch: string; cpuCount: number };
  responseTime: number;
}

export default function SecurityDashboardPage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [stats, setStats] = useState<SecurityStats | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [filterSeverity, setFilterSeverity] = useState<string>('');
  const [filterAction, setFilterAction] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [healthRes, statsRes, logsRes] = await Promise.all([
        fetch('/api/health?type=full'),
        fetch('/api/security/audit?type=stats'),
        fetch('/api/security/audit?limit=50'),
      ]);

      const healthData = await healthRes.json();
      const statsData = await statsRes.json();
      const logsData = await logsRes.json();

      if (healthData.success) setHealth(healthData.data);
      if (statsData.success) setStats(statsData.data);
      if (logsData.success) setAuditLogs(logsData.data.logs);
    } catch (err) {
      console.error('Failed to fetch security data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    if (autoRefresh) {
      const timer = setInterval(fetchData, 30000);
      return () => clearInterval(timer);
    }
  }, [fetchData, autoRefresh]);

  const filteredLogs = auditLogs.filter(log => {
    if (filterSeverity && log.severity !== filterSeverity) return false;
    if (filterAction && log.action !== filterAction) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        log.userName.toLowerCase().includes(q) ||
        log.detail.toLowerCase().includes(q) ||
        log.ip.includes(q) ||
        log.resource.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'error': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'warn': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />;
      case 'failed': return <XCircle className="w-3.5 h-3.5 text-red-400" />;
      case 'warning': return <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />;
      default: return <Clock className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${days}天 ${hours}时 ${mins}分`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 text-[#D4A853] animate-spin mx-auto mb-3" />
          <p className="text-slate-400">加载安全监控数据...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <Shield className="w-7 h-7 text-[#D4A853]" />
            安全监控中心
          </h1>
          <p className="text-slate-400 text-sm mt-1">实时监控系统安全状态、威胁检测、审计日志</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              autoRefresh
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-slate-700/50 text-slate-400 border border-slate-600/50'
            }`}
          >
            {autoRefresh ? '自动刷新: 开' : '自动刷新: 关'}
          </button>
          <button
            onClick={fetchData}
            className="px-4 py-2 bg-[#D4A853]/10 text-[#D4A853] rounded-xl text-sm font-medium hover:bg-[#D4A853]/20 transition-colors flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            刷新
          </button>
        </div>
      </div>

      {/* 系统状态 */}
      {health && (
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <Server className="w-4 h-4 text-[#3B82F6]" />
              系统状态
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              health.status === 'healthy'
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-red-500/10 text-red-400 border border-red-500/20'
            }`}>
              {health.status === 'healthy' ? '运行正常' : '异常'}
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1">运行时间</p>
              <p className="text-white font-mono text-sm">{formatUptime(health.uptime)}</p>
            </div>
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1">内存使用</p>
              <p className="text-white font-mono text-sm">{health.memory.used}/{health.memory.total} MB</p>
            </div>
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1">响应时间</p>
              <p className="text-white font-mono text-sm">{health.responseTime}ms</p>
            </div>
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1">版本</p>
              <p className="text-white font-mono text-sm">v{health.version}</p>
            </div>
            <div className="text-center">
              <p className="text-slate-400 text-xs mb-1">Node.js</p>
              <p className="text-white font-mono text-sm">{health.nodeVersion}</p>
            </div>
          </div>
        </div>
      )}

      {/* 安全统计卡片 */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{stats.todayLogins}</p>
            <p className="text-xs text-slate-400 mt-1">今日成功登录</p>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <ShieldAlert className="w-5 h-5 text-red-400" />
              </div>
              <TrendingDown className="w-4 h-4 text-red-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{stats.todayFailedLogins}</p>
            <p className="text-xs text-slate-400 mt-1">今日失败登录</p>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <ShieldOff className="w-5 h-5 text-amber-400" />
              </div>
              <Zap className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{stats.todayBlockedRequests}</p>
            <p className="text-xs text-slate-400 mt-1">今日拦截请求</p>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Lock className="w-5 h-5 text-blue-400" />
              </div>
              <Users className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{stats.activeLocks}</p>
            <p className="text-xs text-slate-400 mt-1">当前锁定账号</p>
          </div>
        </div>
      )}

      {/* 最近威胁 */}
      {stats && stats.recentThreats.length > 0 && (
        <div className="glass-card rounded-2xl p-5">
          <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            最近威胁事件
          </h3>
          <div className="space-y-2">
            {stats.recentThreats.map((threat) => (
              <div key={threat.id} className={`flex items-center justify-between p-3 rounded-xl border ${getSeverityStyle(threat.severity)}`}>
                <div className="flex items-center gap-3">
                  {getStatusIcon(threat.status)}
                  <div>
                    <p className="text-sm text-white">{threat.action} - {threat.detail}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {threat.userName} | IP: {threat.ip} | {new Date(threat.timestamp).toLocaleString('zh-CN')}
                    </p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityStyle(threat.severity)}`}>
                  {threat.severity}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 审计日志 */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-semibold flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#3B82F6]" />
            审计日志
          </h3>
          <div className="flex items-center gap-2">
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-[#D4A853]/50"
            >
              <option value="">全部级别</option>
              <option value="info">信息</option>
              <option value="warn">警告</option>
              <option value="error">错误</option>
              <option value="critical">严重</option>
            </select>
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              className="bg-slate-800/50 border border-slate-700/50 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-[#D4A853]/50"
            >
              <option value="">全部操作</option>
              <option value="LOGIN">登录</option>
              <option value="LOGIN_FAILED">登录失败</option>
              <option value="LOGOUT">登出</option>
              <option value="RATE_LIMITED">限流拦截</option>
              <option value="DATA_ACCESS">数据访问</option>
              <option value="DATA_MODIFY">数据修改</option>
            </select>
          </div>
        </div>

        {/* 搜索 */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索用户、IP、操作详情..."
            className="w-full bg-slate-800/30 border border-slate-700/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4A853]/50"
          />
        </div>

        {/* 日志列表 */}
        <div className="space-y-1.5 max-h-[500px] overflow-y-auto">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              <Shield className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>暂无审计日志</p>
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/20 hover:bg-slate-800/40 transition-colors">
                {getStatusIcon(log.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm text-white font-medium">{log.action}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${getSeverityStyle(log.severity)}`}>
                      {log.severity}
                    </span>
                    <span className="text-xs text-slate-500">{log.resource}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">{log.detail}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-500">
                    <span>{log.userName}</span>
                    <span>IP: {log.ip}</span>
                    <span>{new Date(log.timestamp).toLocaleString('zh-CN')}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-700/30 flex items-center justify-between text-xs text-slate-500">
          <span>共 {filteredLogs.length} 条记录</span>
          <span>每30秒自动刷新 {autoRefresh ? '(已开启)' : '(已关闭)'}</span>
        </div>
      </div>
    </div>
  );
}
