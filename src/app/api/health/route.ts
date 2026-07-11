import { NextResponse } from 'next/server';
import { getSecurityStats, getAuditLogs } from '@/lib/security-service';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'full';

  if (type === 'ping') {
    return NextResponse.json({ status: 'ok', time: new Date().toISOString() });
  }

  const startTime = Date.now();

  // 基础健康检查
  const health: Record<string, unknown> = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: {
      used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
      total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024),
    },
    version: '1.0.0',
    nodeVersion: process.version,
  };

  if (type === 'full') {
    // 安全统计
    const securityStats = getSecurityStats();
    health.security = securityStats;

    // 最近的审计日志
    const recentLogs = getAuditLogs({ limit: 5 });
    health.recentAuditLogs = recentLogs.logs;

    // 系统信息
    health.system = {
      platform: process.platform,
      arch: process.arch,
      cpuCount: 1, // 沙箱环境
    };
  }

  health.responseTime = Date.now() - startTime;

  return NextResponse.json({ success: true, data: health });
}
