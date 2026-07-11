import { NextRequest, NextResponse } from 'next/server';
import { rechargeCredits, getPackages } from '@/lib/credit-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { packageId } = body as { packageId: string };

    if (!packageId) {
      return NextResponse.json(
        { success: false, error: '请选择充值套餐' },
        { status: 400 }
      );
    }

    const packages = getPackages();
    const pkg = packages.find(p => p.id === packageId);
    if (!pkg) {
      return NextResponse.json(
        { success: false, error: '套餐不存在' },
        { status: 404 }
      );
    }

    const result = rechargeCredits(packageId);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        transactionId: result.transactionId,
        credits: result.credits,
        balance: result.balance,
        package: {
          name: pkg.name,
          credits: pkg.credits,
          bonus: pkg.bonus,
          price: pkg.price,
        },
        // 模拟支付信息
        payment: {
          amount: pkg.price,
          method: 'wechat',
          status: 'paid',
          time: new Date().toISOString().replace('T', ' ').slice(0, 16),
        },
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '充值失败' },
      { status: 500 }
    );
  }
}
