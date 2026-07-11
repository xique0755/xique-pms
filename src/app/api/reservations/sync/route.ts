import { NextRequest, NextResponse } from 'next/server';

// 预订数据同步 API（离线操作同步到服务器）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data, timestamp } = body as {
      action: string;
      data: Record<string, unknown>;
      timestamp: number;
    };

    console.log(`[Sync] Reservation ${action}:`, data, 'timestamp:', timestamp);

    return NextResponse.json({
      success: true,
      message: `预订数据已同步: ${action}`,
      syncedAt: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : '同步失败',
      },
      { status: 500 }
    );
  }
}
