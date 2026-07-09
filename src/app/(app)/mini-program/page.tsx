'use client';

import { useState, useEffect } from 'react';
import { Smartphone, Calendar, Users, MapPin, Star, ChevronRight, CreditCard, Check, ArrowLeft, Wifi, Coffee, Car, Dumbbell, Crown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RoomType {
  id: string;
  name: string;
  size: string;
  bed: string;
  price: number;
  memberPrice: number;
  image: string;
  amenities: string[];
  available: number;
  maxGuests: number;
}

const roomTypes: RoomType[] = [
  { id: 'RT01', name: '豪华大床房', size: '35㎡', bed: '1.8m大床', price: 688, memberPrice: 588, image: '🛏️', amenities: ['免费WiFi', '迷你吧', '浴缸', '城景'], available: 8, maxGuests: 2 },
  { id: 'RT02', name: '豪华双床房', size: '38㎡', bed: '1.2m×2', price: 728, memberPrice: 618, image: '🛏️', amenities: ['免费WiFi', '迷你吧', '淋浴', '城景'], available: 5, maxGuests: 3 },
  { id: 'RT03', name: '行政套房', size: '55㎡', bed: '1.8m大床', price: 1288, memberPrice: 1088, image: '🏨', amenities: ['免费WiFi', '行政酒廊', '浴缸', '江景', '客厅'], available: 3, maxGuests: 2 },
  { id: 'RT04', name: '家庭亲子房', size: '45㎡', bed: '1.8m+1.2m', price: 988, memberPrice: 838, image: '👨‍👩‍👧', amenities: ['免费WiFi', '儿童设施', '浴缸', '花园景'], available: 4, maxGuests: 4 },
  { id: 'RT05', name: '总统套房', size: '120㎡', bed: '1.8m大床', price: 3888, memberPrice: 3288, image: '👑', amenities: ['免费WiFi', '行政酒廊', '私人阳台', '全景江景', '管家服务', '厨房'], available: 1, maxGuests: 2 },
];

const hotelInfo = {
  name: '喜雀酒店·滨江店',
  address: '滨江新区·望江路188号',
  rating: 4.8,
  reviewCount: 2856,
  tags: ['豪华型', '江景', '亲子友好'],
  facilities: [
    { icon: Wifi, label: '免费WiFi' },
    { icon: Coffee, label: '早餐' },
    { icon: Car, label: '免费停车' },
    { icon: Dumbbell, label: '健身中心' },
  ],
};

type BookingStep = 'select' | 'guest' | 'payment' | 'success';

export default function MiniProgramPage() {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<BookingStep>('select');
  const [checkIn] = useState('2024-02-01');
  const [checkOut] = useState('2024-02-03');
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  const [isMember, setIsMember] = useState(true);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const nights = Math.max(1, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white sticky top-0 z-10 border-b border-gray-100">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          {step !== 'select' && step !== 'success' ? (
            <button onClick={() => setStep(step === 'payment' ? 'guest' : 'select')} className="p-1">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
          ) : <div className="w-7" />}
          <h1 className="text-base font-semibold text-foreground">
            {step === 'select' ? '在线预订' : step === 'guest' ? '填写信息' : step === 'payment' ? '确认支付' : '预订成功'}
          </h1>
          <div className="w-7" />
        </div>
      </div>

      <div className="max-w-md mx-auto">
        {step === 'select' && (
          <div className="pb-6">
            {/* Hotel Info */}
            <div className="bg-white px-4 py-4 mb-3">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-foreground">{hotelInfo.name}</h2>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium text-foreground">{hotelInfo.rating}</span>
                    <span className="text-xs text-muted-foreground">({hotelInfo.reviewCount}条评价)</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{hotelInfo.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    {hotelInfo.tags.map((tag) => (
                      <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] bg-[#D4A853]/10 text-[#D4A853]">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="text-3xl">🏨</div>
              </div>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                {hotelInfo.facilities.map((f) => (
                  <div key={f.label} className="flex items-center gap-1">
                    <f.icon className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div className="bg-white px-4 py-3 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">入住</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">{checkIn.slice(5)}</p>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xs text-[#D4A853] font-medium">{nights}晚</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">退房</p>
                  <p className="text-sm font-medium text-foreground mt-0.5">{checkOut.slice(5)}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-foreground">1间</span>
              </div>
            </div>

            {/* Member Toggle */}
            <div className="bg-white px-4 py-3 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-[#D4A853]" />
                <span className="text-sm text-foreground">会员价</span>
              </div>
              <button
                onClick={() => setIsMember(!isMember)}
                className={cn('w-10 h-5 rounded-full transition-colors relative', isMember ? 'bg-[#D4A853]' : 'bg-gray-200')}
              >
                <div className={cn('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform', isMember ? 'translate-x-5' : 'translate-x-0.5')} />
              </button>
            </div>

            {/* Room List */}
            <div className="px-3 space-y-3">
              {roomTypes.map((room) => (
                <div key={room.id} className="bg-white rounded-xl overflow-hidden shadow-sm">
                  <div className="flex">
                    <div className="w-24 h-24 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-3xl flex-shrink-0">
                      {room.image}
                    </div>
                    <div className="flex-1 p-3">
                      <h3 className="text-sm font-semibold text-foreground">{room.name}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{room.size} · {room.bed} · 最多{room.maxGuests}人</p>
                      <div className="flex items-center gap-1.5 mt-1.5">
                        {room.amenities.slice(0, 3).map((a) => (
                          <span key={a} className="px-1 py-0.5 rounded text-[10px] bg-gray-50 text-muted-foreground">{a}</span>
                        ))}
                      </div>
                      <div className="flex items-end justify-between mt-2">
                        <div>
                          <span className="text-lg font-bold text-[#D4A853]">¥{isMember ? room.memberPrice : room.price}</span>
                          <span className="text-xs text-muted-foreground">/晚</span>
                          {isMember && <p className="text-[10px] text-[#D4A853]">会员价</p>}
                        </div>
                        <button
                          onClick={() => { setSelectedRoom(room); setStep('guest'); }}
                          className="px-3 py-1.5 rounded-lg bg-[#D4A853] text-white text-xs font-medium hover:bg-[#C49B48] transition-colors"
                        >
                          预订
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 'guest' && selectedRoom && (
          <div className="px-4 py-4 space-y-4">
            <div className="bg-white rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-2xl">{selectedRoom.image}</div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{selectedRoom.name}</h3>
                  <p className="text-xs text-muted-foreground">{checkIn} 至 {checkOut} · {nights}晚</p>
                  <p className="text-sm font-medium text-[#D4A853] mt-1">¥{isMember ? selectedRoom.memberPrice : selectedRoom.price}/晚</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 space-y-3">
              <h3 className="text-sm font-semibold text-foreground mb-3">入住人信息</h3>
              <div>
                <label className="text-xs text-muted-foreground">姓名</label>
                <input type="text" placeholder="请输入入住人姓名" className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">手机号</label>
                <input type="tel" placeholder="请输入手机号" className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground">特殊要求</label>
                <textarea placeholder="如：高楼层、远离电梯等" className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30 resize-none h-16" />
              </div>
            </div>

            <button
              onClick={() => setStep('payment')}
              className="w-full py-3 rounded-xl bg-[#D4A853] text-white font-medium text-sm hover:bg-[#C49B48] transition-colors"
            >
              下一步
            </button>
          </div>
        )}

        {step === 'payment' && selectedRoom && (
          <div className="px-4 py-4 space-y-4">
            <div className="bg-white rounded-xl p-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">订单详情</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{selectedRoom.name} × {nights}晚</span>
                  <span className="text-foreground">¥{(isMember ? selectedRoom.memberPrice : selectedRoom.price) * nights}</span>
                </div>
                {isMember && (
                  <div className="flex justify-between text-[#D4A853]">
                    <span>会员优惠</span>
                    <span>-¥{(selectedRoom.price - selectedRoom.memberPrice) * nights}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-gray-100 pt-2 mt-2">
                  <span className="font-medium text-foreground">合计</span>
                  <span className="font-bold text-[#D4A853] text-lg">¥{(isMember ? selectedRoom.memberPrice : selectedRoom.price) * nights}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">支付方式</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-2 rounded-lg border border-[#D4A853] bg-[#D4A853]/5 cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold">微</div>
                  <span className="text-sm text-foreground flex-1">微信支付</span>
                  <div className="w-4 h-4 rounded-full bg-[#D4A853] flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                </label>
                <label className="flex items-center gap-3 p-2 rounded-lg border border-gray-200 cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">支</div>
                  <span className="text-sm text-foreground flex-1">支付宝</span>
                  <div className="w-4 h-4 rounded-full border border-gray-300" />
                </label>
              </div>
            </div>

            <button
              onClick={() => setStep('success')}
              className="w-full py-3 rounded-xl bg-[#D4A853] text-white font-medium text-sm hover:bg-[#C49B48] transition-colors"
            >
              确认支付 ¥{(isMember ? selectedRoom.memberPrice : selectedRoom.price) * nights}
            </button>
          </div>
        )}

        {step === 'success' && (
          <div className="px-4 py-12 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-foreground">预订成功</h2>
            <p className="text-sm text-muted-foreground mt-2">订单号: ORD20240201001</p>
            <p className="text-sm text-muted-foreground">确认短信已发送至您的手机</p>
            <button
              onClick={() => { setStep('select'); setSelectedRoom(null); }}
              className="mt-6 px-6 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              返回首页
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
