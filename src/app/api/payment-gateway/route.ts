import { NextRequest, NextResponse } from 'next/server';
import {
  getPaymentGatewayStatus,
  getHotelPaymentStats,
  HOTEL_PAYMENT_CONFIGS,
  PAYMENT_TRANSACTIONS,
  WECHAT_PAY_CONFIG,
  ALIPAY_CONFIG,
} from '@/lib/payment-gateway';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const hotelId = searchParams.get('hotelId');

  if (action === 'status') {
    return NextResponse.json({ success: true, data: getPaymentGatewayStatus() });
  }

  if (action === 'hotels') {
    return NextResponse.json({ success: true, data: HOTEL_PAYMENT_CONFIGS });
  }

  if (action === 'transactions') {
    return NextResponse.json({ success: true, data: PAYMENT_TRANSACTIONS });
  }

  if (action === 'hotel-stats' && hotelId) {
    return NextResponse.json({ success: true, data: getHotelPaymentStats(hotelId) });
  }

  // Default: return full status
  return NextResponse.json({
    success: true,
    data: {
      gateway: getPaymentGatewayStatus(),
      hotels: HOTEL_PAYMENT_CONFIGS,
      recentTransactions: PAYMENT_TRANSACTIONS.slice(0, 5),
      config: {
        wechat: WECHAT_PAY_CONFIG,
        alipay: ALIPAY_CONFIG,
      },
    },
  });
}
