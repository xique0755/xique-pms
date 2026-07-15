import { NextRequest, NextResponse } from 'next/server';
import { rechargeCredits, getPackages } from '@/lib/credit-service';
import { createPayment } from '@/lib/payment-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { packageId, channel = 'wechat' } = body as { packageId: string; channel?: 'wechat' | 'alipay' };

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

    // 通过支付网关创建订单
    const outTradeNo = `R${Date.now()}${Math.floor(Math.random() * 1000)}`;
    const amountInFen = pkg.price * 100; // 元转分

    const paymentResult = await createPayment({
      outTradeNo,
      hotelId: 'CUS001',
      amount: amountInFen,
      description: `算力值充值 - ${pkg.name}`,
      channel,
      subMchId: '1900000001',
      attach: `credit_recharge_${packageId}`,
    });

    if (!paymentResult.success) {
      return NextResponse.json(
        { success: false, error: paymentResult.error || '支付下单失败' },
        { status: 400 }
      );
    }

    // 支付成功后充值算力值
    const result = rechargeCredits(packageId);

    return NextResponse.json({
      success: true,
      data: {
        transactionId: result.transactionId,
        outTradeNo: paymentResult.outTradeNo || outTradeNo,
        credits: result.credits,
        balance: result.balance,
        package: {
          name: pkg.name,
          credits: pkg.credits,
          bonus: pkg.bonus,
          price: pkg.price,
        },
        payment: {
          channel,
          qrCode: paymentResult.qrCode,
          codeUrl: paymentResult.codeUrl,
          amount: pkg.price,
          status: 'created',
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
