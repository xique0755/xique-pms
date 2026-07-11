import { NextRequest, NextResponse } from 'next/server';
import {
  getApplications,
  getApplication,
  createApplication,
  updateStatus,
  getOnboardingStats,
  ONBOARDING_STEPS,
} from '@/lib/hotel-onboarding-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');
    const id = searchParams.get('id');
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    if (action === 'stats') {
      return NextResponse.json({ success: true, data: getOnboardingStats() });
    }

    if (action === 'steps') {
      return NextResponse.json({ success: true, data: ONBOARDING_STEPS });
    }

    if (id) {
      const app = getApplication(id);
      if (!app) {
        return NextResponse.json({ success: false, error: '申请不存在' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: app });
    }

    const apps = getApplications({
      status: status as any,
      search: search || undefined,
    });

    return NextResponse.json({ success: true, data: apps });
  } catch (error) {
    return NextResponse.json({ success: false, error: '获取数据失败' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body as { action?: string };

    if (action === 'create') {
      const app = createApplication(body);
      return NextResponse.json({ success: true, data: app }, { status: 201 });
    }

    if (action === 'updateStatus') {
      const { id, status, note } = body as { id: string; status: string; note?: string };
      const app = updateStatus(id, status as any, note);
      if (!app) {
        return NextResponse.json({ success: false, error: '申请不存在' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: app });
    }

    return NextResponse.json({ success: false, error: '未知操作' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ success: false, error: '操作失败' }, { status: 500 });
  }
}
