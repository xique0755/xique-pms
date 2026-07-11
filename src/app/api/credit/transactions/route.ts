import { NextRequest, NextResponse } from 'next/server';
import { getTransactions } from '@/lib/credit-service';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') as 'consume' | 'recharge' | 'gift' | 'refund' | undefined;
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '20');
    const search = searchParams.get('search') || undefined;

    const result = getTransactions({ type, page, pageSize, search });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '获取交易记录失败' },
      { status: 500 }
    );
  }
}
