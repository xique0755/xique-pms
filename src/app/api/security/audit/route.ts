import { NextResponse } from 'next/server';
import { getAuditLogs, getSecurityStats, addAuditLog } from '@/lib/security-service';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action') || undefined;
  const severity = searchParams.get('severity') || undefined;
  const userId = searchParams.get('userId') || undefined;
  const limit = parseInt(searchParams.get('limit') || '20');
  const offset = parseInt(searchParams.get('offset') || '0');
  const type = searchParams.get('type');

  if (type === 'stats') {
    return NextResponse.json({ success: true, data: getSecurityStats() });
  }

  const result = getAuditLogs({ action, severity, userId, limit, offset });
  return NextResponse.json({ success: true, data: result });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, resource, detail, status, severity } = body;

    const log = addAuditLog({
      userId: body.userId || 'system',
      userName: body.userName || '系统',
      action: action || 'UNKNOWN',
      resource: resource || '',
      detail: detail || '',
      ip: body.ip || '127.0.0.1',
      userAgent: body.userAgent || 'API',
      status: status || 'success',
      severity: severity || 'info',
    });

    return NextResponse.json({ success: true, data: log });
  } catch {
    return NextResponse.json({ success: false, error: '记录审计日志失败' }, { status: 400 });
  }
}
