'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Clock, User, DollarSign, FileText, AlertCircle, CheckCircle2,
  Printer, ArrowRight, ArrowLeft, Plus, Calendar, Hash
} from 'lucide-react';

interface ShiftRecord {
  id: string;
  shiftNo: string;
  operator: string;
  startTime: string;
  endTime: string | null;
  status: 'ongoing' | 'closed';
  cashReceived: number;
  cashPaid: number;
  wechatReceived: number;
  alipayReceived: number;
  totalOrders: number;
  checkIns: number;
  checkOuts: number;
  notes: string;
}

const mockShifts: ShiftRecord[] = [
  {
    id: '1', shiftNo: 'SH-20250710-001', operator: '张经理',
    startTime: '2025-07-10 08:00', endTime: null, status: 'ongoing',
    cashReceived: 3580, cashPaid: 200, wechatReceived: 8960, alipayReceived: 4520,
    totalOrders: 28, checkIns: 12, checkOuts: 8, notes: '302房间客人延迟退房至14:00'
  },
  {
    id: '2', shiftNo: 'SH-20250709-002', operator: '李主管',
    startTime: '2025-07-09 16:00', endTime: '2025-07-10 08:00', status: 'closed',
    cashReceived: 2840, cashPaid: 150, wechatReceived: 6720, alipayReceived: 3280,
    totalOrders: 22, checkIns: 10, checkOuts: 15, notes: '夜班无异常'
  },
  {
    id: '3', shiftNo: 'SH-20250709-001', operator: '张经理',
    startTime: '2025-07-09 08:00', endTime: '2025-07-09 16:00', status: 'closed',
    cashReceived: 4200, cashPaid: 300, wechatReceived: 9840, alipayReceived: 5600,
    totalOrders: 35, checkIns: 18, checkOuts: 12, notes: 'VIP客人王先生入住801套房'
  },
];

export default function ShiftHandoverPage() {
  const [shifts, setShifts] = useState<ShiftRecord[]>(mockShifts);
  const [showNewShift, setShowNewShift] = useState(false);
  const [selectedShift, setSelectedShift] = useState<ShiftRecord | null>(null);

  const ongoingShift = shifts.find(s => s.status === 'ongoing');
  const closedShifts = shifts.filter(s => s.status === 'closed');

  const handleStartShift = () => {
    const newShift: ShiftRecord = {
      id: String(shifts.length + 1),
      shiftNo: `SH-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(shifts.length + 1).padStart(3, '0')}`,
      operator: '当前操作员',
      startTime: new Date().toISOString().slice(0, 16).replace('T', ' '),
      endTime: null,
      status: 'ongoing',
      cashReceived: 0, cashPaid: 0, wechatReceived: 0, alipayReceived: 0,
      totalOrders: 0, checkIns: 0, checkOuts: 0, notes: ''
    };
    setShifts([newShift, ...shifts]);
    setShowNewShift(false);
  };

  const handleCloseShift = (shift: ShiftRecord) => {
    setShifts(shifts.map(s =>
      s.id === shift.id
        ? { ...s, status: 'closed' as const, endTime: new Date().toISOString().slice(0, 16).replace('T', ' ') }
        : s
    ));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">前台交接班</h1>
          <p className="text-sm text-[#6B7280] mt-1">班次管理、收银汇总、交接记录</p>
        </div>
        {!ongoingShift && (
          <Button onClick={() => setShowNewShift(true)} className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
            <Plus className="w-4 h-4 mr-2" /> 开始新班次
          </Button>
        )}
      </div>

      {/* 当前班次 */}
      {ongoingShift && (
        <Card className="mb-6 border-[#D4A853]/30 bg-gradient-to-r from-[#D4A853]/5 to-transparent">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#10B981]/10 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#10B981] animate-pulse" />
                </div>
                <div>
                  <CardTitle className="text-lg">当前班次</CardTitle>
                  <p className="text-sm text-[#6B7280]">{ongoingShift.shiftNo} · {ongoingShift.operator}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge className="bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20">
                  <Clock className="w-3 h-3 mr-1" /> 进行中
                </Badge>
                <Button variant="outline" size="sm" onClick={() => handleCloseShift(ongoingShift)}>
                  结束班次
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">开始时间</div>
                <div className="font-bold text-[#1A1F2E]">{ongoingShift.startTime}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">已处理订单</div>
                <div className="font-bold text-[#1A1F2E]">{ongoingShift.totalOrders} 笔</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">办理入住</div>
                <div className="font-bold text-[#10B981]">{ongoingShift.checkIns} 间</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">办理退房</div>
                <div className="font-bold text-[#3B82F6]">{ongoingShift.checkOuts} 间</div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">现金收入</div>
                <div className="font-bold text-[#1A1F2E]">¥{ongoingShift.cashReceived.toLocaleString()}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">微信收入</div>
                <div className="font-bold text-[#07C160]">¥{ongoingShift.wechatReceived.toLocaleString()}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">支付宝收入</div>
                <div className="font-bold text-[#1677FF]">¥{ongoingShift.alipayReceived.toLocaleString()}</div>
              </div>
              <div className="bg-white rounded-xl p-4 border border-gray-100">
                <div className="text-sm text-[#6B7280] mb-1">现金支出</div>
                <div className="font-bold text-[#EF4444]">¥{ongoingShift.cashPaid.toLocaleString()}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 历史班次 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">历史班次记录</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {closedShifts.map(shift => (
              <div
                key={shift.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 hover:bg-[#D4A853]/5 transition-colors cursor-pointer"
                onClick={() => setSelectedShift(shift)}
              >
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-[#6B7280]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#1A1F2E]">{shift.shiftNo}</span>
                    <Badge variant="outline" className="text-xs">{shift.operator}</Badge>
                  </div>
                  <div className="text-sm text-[#6B7280] mt-1">
                    {shift.startTime} → {shift.endTime}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-[#1A1F2E]">
                    ¥{(shift.cashReceived + shift.wechatReceived + shift.alipayReceived).toLocaleString()}
                  </div>
                  <div className="text-xs text-[#6B7280]">{shift.totalOrders} 笔订单</div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 班次详情弹窗 */}
      {selectedShift && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedShift(null)}>
          <div className="bg-white rounded-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">班次详情 - {selectedShift.shiftNo}</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-sm text-[#6B7280]">操作员：</span><span className="font-medium">{selectedShift.operator}</span></div>
                <div><span className="text-sm text-[#6B7280]">状态：</span><Badge>{selectedShift.status === 'closed' ? '已交接' : '进行中'}</Badge></div>
                <div><span className="text-sm text-[#6B7280]">开始：</span><span>{selectedShift.startTime}</span></div>
                <div><span className="text-sm text-[#6B7280]">结束：</span><span>{selectedShift.endTime || '-'}</span></div>
              </div>
              <hr />
              <div className="grid grid-cols-2 gap-3">
                <div><span className="text-sm text-[#6B7280]">现金收入：</span><span className="font-medium">¥{selectedShift.cashReceived.toLocaleString()}</span></div>
                <div><span className="text-sm text-[#6B7280]">微信收入：</span><span className="font-medium">¥{selectedShift.wechatReceived.toLocaleString()}</span></div>
                <div><span className="text-sm text-[#6B7280]">支付宝收入：</span><span className="font-medium">¥{selectedShift.alipayReceived.toLocaleString()}</span></div>
                <div><span className="text-sm text-[#6B7280]">现金支出：</span><span className="font-medium text-[#EF4444]">¥{selectedShift.cashPaid.toLocaleString()}</span></div>
              </div>
              <hr />
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center"><div className="text-2xl font-bold">{selectedShift.totalOrders}</div><div className="text-xs text-[#6B7280]">订单数</div></div>
                <div className="text-center"><div className="text-2xl font-bold text-[#10B981]">{selectedShift.checkIns}</div><div className="text-xs text-[#6B7280]">入住</div></div>
                <div className="text-center"><div className="text-2xl font-bold text-[#3B82F6]">{selectedShift.checkOuts}</div><div className="text-xs text-[#6B7280]">退房</div></div>
              </div>
              {selectedShift.notes && (
                <div className="p-3 bg-[#F8F7F4] rounded-lg">
                  <span className="text-sm text-[#6B7280]">备注：</span>
                  <span className="text-sm">{selectedShift.notes}</span>
                </div>
              )}
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setSelectedShift(null)}>关闭</Button>
              <Button className="flex-1 bg-[#1A1F2E] text-white"><Printer className="w-4 h-4 mr-2" />打印交接单</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
