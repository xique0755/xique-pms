'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Ticket, Plus, QrCode, Clock, DollarSign,
  CheckCircle2, AlertCircle, Calendar, Eye, Copy, Share2
} from 'lucide-react';

interface Voucher {
  id: string;
  name: string;
  type: '住宿券' | '餐饮券' | 'SPA券' | '通用券';
  faceValue: number;
  sellPrice: number;
  totalStock: number;
  sold: number;
  used: number;
  validDays: number;
  status: 'active' | 'paused' | 'expired';
  expiryDate: string;
}

const mockVouchers: Voucher[] = [
  { id: '1', name: '豪华大床房1晚住宿券', type: '住宿券', faceValue: 688, sellPrice: 499, totalStock: 200, sold: 156, used: 89, validDays: 90, status: 'active', expiryDate: '2025-10-10' },
  { id: '2', name: '双人自助晚餐券', type: '餐饮券', faceValue: 398, sellPrice: 268, totalStock: 500, sold: 342, used: 198, validDays: 60, status: 'active', expiryDate: '2025-09-10' },
  { id: '3', name: 'SPA 90分钟体验券', type: 'SPA券', faceValue: 588, sellPrice: 388, totalStock: 100, sold: 67, used: 34, validDays: 30, status: 'active', expiryDate: '2025-08-10' },
  { id: '4', name: '满500减100通用券', type: '通用券', faceValue: 100, sellPrice: 80, totalStock: 1000, sold: 789, used: 567, validDays: 15, status: 'paused', expiryDate: '2025-07-25' },
];

export default function PreSalePage() {
  const [vouchers] = useState<Voucher[]>(mockVouchers);

  const totalRevenue = vouchers.reduce((sum, v) => sum + v.sold * v.sellPrice, 0);
  const totalUsed = vouchers.reduce((sum, v) => sum + v.used, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">预售券</h1>
          <p className="text-sm text-[#6B7280] mt-1">提前售卖住宿券、餐饮券、体验券，锁定未来收入</p>
        </div>
        <Button className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 创建预售券
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">预售收入</div>
            <div className="text-2xl font-bold text-[#D4A853]">¥{totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总售出</div>
            <div className="text-2xl font-bold text-[#3B82F6]">{vouchers.reduce((sum, v) => sum + v.sold, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">已核销</div>
            <div className="text-2xl font-bold text-[#10B981]">{totalUsed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">核销率</div>
            <div className="text-2xl font-bold">{((totalUsed / vouchers.reduce((sum, v) => sum + v.sold, 0)) * 100).toFixed(1)}%</div>
          </CardContent>
        </Card>
      </div>

      {/* 券列表 */}
      <div className="space-y-4">
        {vouchers.map(voucher => (
          <Card key={voucher.id}>
            <CardContent className="pt-4">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  voucher.type === '住宿券' ? 'bg-[#3B82F6]/10' :
                  voucher.type === '餐饮券' ? 'bg-[#F59E0B]/10' :
                  voucher.type.includes('SPA') ? 'bg-[#8B5CF6]/10' : 'bg-[#10B981]/10'
                }`}>
                  <Ticket className={`w-7 h-7 ${
                    voucher.type === '住宿券' ? 'text-[#3B82F6]' :
                    voucher.type === '餐饮券' ? 'text-[#F59E0B]' :
                    voucher.type.includes('SPA') ? 'text-[#8B5CF6]' : 'text-[#10B981]'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-[#1A1F2E] text-lg">{voucher.name}</span>
                    <Badge className={
                      voucher.status === 'active' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {voucher.status === 'active' ? '售卖中' : '已暂停'}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 text-sm">
                    <div>
                      <div className="text-[#6B7280]">面值 / 售价</div>
                      <div className="font-bold">
                        <span className="text-[#6B7280] line-through mr-2">¥{voucher.faceValue}</span>
                        <span className="text-[#D4A853] text-lg">¥{voucher.sellPrice}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">库存 / 已售</div>
                      <div className="font-bold">{voucher.totalStock} / <span className="text-[#3B82F6]">{voucher.sold}</span></div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">已核销</div>
                      <div className="font-bold text-[#10B981]">{voucher.used}</div>
                    </div>
                    <div>
                      <div className="text-[#6B7280]">有效期</div>
                      <div className="font-bold">{voucher.validDays}天</div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline"><QrCode className="w-3 h-3 mr-1" />二维码</Button>
                    <Button size="sm" variant="outline"><Share2 className="w-3 h-3 mr-1" />分享</Button>
                    <Button size="sm" variant="outline"><Eye className="w-3 h-3 mr-1" />核销记录</Button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#6B7280]">销售收入</div>
                  <div className="text-xl font-bold text-[#D4A853]">¥{(voucher.sold * voucher.sellPrice).toLocaleString()}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
