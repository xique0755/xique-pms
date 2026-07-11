import { NextRequest, NextResponse } from 'next/server';

// 房间数据同步 API（离线操作同步到服务器）
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, data, timestamp } = body as {
      action: string;
      data: Record<string, unknown>;
      timestamp: number;
    };

    // 模拟同步到服务器
    // 实际项目中这里应该写入数据库
    console.log(`[Sync] Room ${action}:`, data, 'timestamp:', timestamp);

    return NextResponse.json({
      success: true,
      message: `房间数据已同步: ${action}`,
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
