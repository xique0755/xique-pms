import { NextRequest, NextResponse } from 'next/server';
import {
  getCustomers,
  getCustomerById,
  getTickets,
  getTicketsByCustomer,
  getInspections,
  getExpiryRemindersList,
  getCustomerStats,
} from '@/lib/customer-ops-service';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');
  const customerId = searchParams.get('customerId');

  try {
    switch (action) {
      case 'stats':
        return NextResponse.json({ success: true, data: getCustomerStats() });
      case 'inspections':
        return NextResponse.json({ success: true, data: getInspections() });
      case 'reminders':
        return NextResponse.json({ success: true, data: getExpiryRemindersList() });
      case 'tickets':
        if (customerId) {
          return NextResponse.json({ success: true, data: getTicketsByCustomer(customerId) });
        }
        return NextResponse.json({ success: true, data: getTickets() });
      case 'detail':
        if (customerId) {
          const customer = getCustomerById(customerId);
          if (!customer) {
            return NextResponse.json({ success: false, error: '客户不存在' }, { status: 404 });
          }
          return NextResponse.json({ success: true, data: customer });
        }
        return NextResponse.json({ success: true, data: getCustomers() });
      default:
        return NextResponse.json({ success: true, data: getCustomers() });
    }
  } catch (error) {
    console.error('Customer ops API error:', error);
    return NextResponse.json({ success: false, error: '服务器错误' }, { status: 500 });
  }
}
