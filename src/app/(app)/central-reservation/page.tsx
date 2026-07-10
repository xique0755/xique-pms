'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Building2, Plus, Calendar, Users, DollarSign,
  CheckCircle2, Clock, Edit, Eye, Phone, Globe
} from 'lucide-react';

interface CentralBooking {
  id: string;
  guestName: string;
  phone: string;
  hotel: string;
  roomType: string;
  roomNo: string;
  checkIn: string;
  checkOut: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  source: string;
  notes: string;
}

const mockBookings: CentralBooking[] = [
  { id: '1', guestName: '王建国', phone: '138****5678', hotel: '喜雀国际酒店·深圳', roomType: '豪华大床房', roomNo: '801', checkIn: '2025-07-12', checkOut: '2025-07-15', amount: 2064, status: 'confirmed', source: '官网', notes: '需要高楼层' },
  { id: '2', guestName: '李小红', phone: '139****1234', hotel: '喜雀商务酒店·广州', roomType: '标准双床房', roomNo: '302', checkIn: '2025-07-10', checkOut: '2025-07-12', amount: 716, status: 'confirmed', source: '小程序', notes: '' },
  { id: '3', guestName: '张明', phone: '136****9876', hotel: '喜雀海景度假村·三亚', roomType: '海景套房', roomNo: '505', checkIn: '2025-07-15', checkOut: '2025-07-18', amount: 3564, status: 'pending', source: '电话', notes: '蜜月旅行，需要布置' },
  { id: '4', guestName: '陈伟', phone: '135****4321', hotel: '喜雀国际酒店·深圳', roomType: '商务套房', roomNo: '1201', checkIn: '2025-07-08', checkOut: '2025-07-10', amount: 1976, status: 'cancelled', source: '官网', notes: '行程变更取消' },
];

export default function CentralReservationPage() {
  const [bookings] = useState<CentralBooking[]>(mockBookings);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">中央预订</h1>
          <p className="text-sm text-[#6B7280] mt-1">集团统一预订中心，跨酒店预订管理</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 新建预订
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总预订</div>
            <div className="text-2xl font-bold">{bookings.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">已确认</div>
            <div className="text-2xl font-bold text-[#10B981]">{bookings.filter(b => b.status === 'confirmed').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">待确认</div>
            <div className="text-2xl font-bold text-[#F59E0B]">{bookings.filter(b => b.status === 'pending').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总营收</div>
            <div className="text-2xl font-bold text-[#D4A853]">¥{bookings.filter(b => b.status !== 'cancelled').reduce((sum, b) => sum + b.amount, 0).toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* 预订列表 */}
      <Card>
        <CardContent className="pt-4">
          <div className="space-y-3">
            {bookings.map(booking => (
              <div key={booking.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-colors">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  booking.status === 'confirmed' ? 'bg-[#10B981]/10' :
                  booking.status === 'pending' ? 'bg-[#F59E0B]/10' : 'bg-gray-100'
                }`}>
                  {booking.status === 'confirmed' ? <CheckCircle2 className="w-5 h-5 text-[#10B981]" /> :
                   booking.status === 'pending' ? <Clock className="w-5 h-5 text-[#F59E0B]" /> :
                   <Building2 className="w-5 h-5 text-gray-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#1A1F2E]">{booking.guestName}</span>
                    <Badge variant="outline" className="text-xs">{booking.hotel}</Badge>
                    <Badge className={
                      booking.status === 'confirmed' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      booking.status === 'pending' ? 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {booking.status === 'confirmed' ? '已确认' : booking.status === 'pending' ? '待确认' : '已取消'}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1 flex items-center gap-3">
                    <span>{booking.roomType} {booking.roomNo}</span>
                    <span>{booking.checkIn} ~ {booking.checkOut}</span>
                    <span>来源：{booking.source}</span>
                    {booking.notes && <span className="text-[#F59E0B]">备注：{booking.notes}</span>}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#D4A853]">¥{booking.amount.toLocaleString()}</div>
                  <div className="text-xs text-[#6B7280]">{booking.phone}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 新建弹窗 */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">新建中央预订</h3>
            <div className="space-y-4">
              <div><label className="text-sm text-[#6B7280]">客人姓名</label><input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
              <div><label className="text-sm text-[#6B7280]">联系电话</label><input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
              <div><label className="text-sm text-[#6B7280]">选择酒店</label><select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg"><option>喜雀国际酒店·深圳</option><option>喜雀商务酒店·广州</option><option>喜雀海景度假村·三亚</option></select></div>
              <div><label className="text-sm text-[#6B7280]">房型</label><select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg"><option>豪华大床房</option><option>标准双床房</option><option>海景套房</option><option>商务套房</option></select></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm text-[#6B7280]">入住日期</label><input type="date" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
                <div><label className="text-sm text-[#6B7280]">退房日期</label><input type="date" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
              </div>
              <div><label className="text-sm text-[#6B7280]">备注</label><textarea className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" rows={2} /></div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setShowCreate(false)}>取消</Button>
              <Button className="flex-1 bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white" onClick={() => setShowCreate(false)}>确认预订</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
