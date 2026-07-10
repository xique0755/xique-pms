'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Building2, Users, Calendar, DollarSign, Plus,
  CheckCircle2, Clock, Edit, Eye
} from 'lucide-react';

interface BuildingOrder {
  id: string;
  name: string;
  building: string;
  rooms: string[];
  guestName: string;
  checkIn: string;
  checkOut: string;
  totalAmount: number;
  status: 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
  purpose: string;
  contactPhone: string;
}

const mockOrders: BuildingOrder[] = [
  {
    id: '1', name: '团建包栋-A栋', building: 'A栋', rooms: ['A101', 'A102', 'A103', 'A201', 'A202', 'A203'],
    guestName: '深圳科技有限公司', checkIn: '2025-07-12', checkOut: '2025-07-14',
    totalAmount: 28800, status: 'confirmed', purpose: '公司团建', contactPhone: '138****5678'
  },
  {
    id: '2', name: '家庭聚会-别墅', building: '湖景别墅', rooms: ['V01', 'V02', 'V03', 'V04', 'V05'],
    guestName: '王先生', checkIn: '2025-07-10', checkOut: '2025-07-12',
    totalAmount: 15600, status: 'ongoing', purpose: '家庭聚会', contactPhone: '139****1234'
  },
  {
    id: '3', name: '婚礼包栋-B栋', building: 'B栋', rooms: ['B101', 'B102', 'B103', 'B201', 'B202', 'B203', 'B301'],
    guestName: '李小姐', checkIn: '2025-07-15', checkOut: '2025-07-17',
    totalAmount: 42000, status: 'confirmed', purpose: '婚礼接待', contactPhone: '136****9876'
  },
];

export default function WholeBuildingPage() {
  const [orders] = useState<BuildingOrder[]>(mockOrders);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">包栋管理</h1>
          <p className="text-sm text-[#6B7280] mt-1">整栋/多层打包售卖，适用于团建、婚礼、家庭聚会</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white">
          <Plus className="w-4 h-4 mr-2" /> 新建包栋订单
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">进行中</div>
            <div className="text-2xl font-bold text-[#10B981]">{orders.filter(o => o.status === 'ongoing').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">已确认</div>
            <div className="text-2xl font-bold text-[#3B82F6]">{orders.filter(o => o.status === 'confirmed').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总房间数</div>
            <div className="text-2xl font-bold">{orders.reduce((sum, o) => sum + o.rooms.length, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="text-sm text-[#6B7280]">总营收</div>
            <div className="text-2xl font-bold text-[#D4A853]">¥{orders.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* 订单列表 */}
      <div className="space-y-4">
        {orders.map(order => (
          <Card key={order.id}>
            <CardContent className="pt-4">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  order.status === 'ongoing' ? 'bg-[#10B981]/10' :
                  order.status === 'confirmed' ? 'bg-[#3B82F6]/10' : 'bg-gray-100'
                }`}>
                  <Building2 className={`w-6 h-6 ${
                    order.status === 'ongoing' ? 'text-[#10B981]' :
                    order.status === 'confirmed' ? 'text-[#3B82F6]' : 'text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-[#1A1F2E] text-lg">{order.name}</span>
                    <Badge className={
                      order.status === 'ongoing' ? 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20' :
                      order.status === 'confirmed' ? 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20' :
                      'bg-gray-100 text-gray-500'
                    }>
                      {order.status === 'ongoing' ? '进行中' : order.status === 'confirmed' ? '已确认' : '已完成'}
                    </Badge>
                  </div>
                  <div className="text-sm text-[#6B7280] space-y-1">
                    <div className="flex items-center gap-4">
                      <span><Building2 className="w-3 h-3 inline mr-1" />{order.building}</span>
                      <span><Users className="w-3 h-3 inline mr-1" />{order.guestName}</span>
                      <span><Calendar className="w-3 h-3 inline mr-1" />{order.checkIn} ~ {order.checkOut}</span>
                    </div>
                    <div>用途：{order.purpose} · 联系电话：{order.contactPhone}</div>
                    <div className="flex items-center gap-1 flex-wrap">
                      <span>包含房间：</span>
                      {order.rooms.map(room => (
                        <Badge key={room} variant="outline" className="text-xs">{room}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-[#D4A853]">¥{order.totalAmount.toLocaleString()}</div>
                  <div className="text-xs text-[#6B7280]">{order.rooms.length} 间房</div>
                  <div className="flex gap-2 mt-2">
                    <Button size="sm" variant="outline"><Eye className="w-3 h-3" /></Button>
                    <Button size="sm" variant="outline"><Edit className="w-3 h-3" /></Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 新建弹窗 */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">新建包栋订单</h3>
            <div className="space-y-4">
              <div><label className="text-sm text-[#6B7280]">订单名称</label><input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" placeholder="如：团建包栋-A栋" /></div>
              <div><label className="text-sm text-[#6B7280]">选择楼栋</label><select className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg"><option>A栋（7间）</option><option>B栋（7间）</option><option>湖景别墅（5间）</option></select></div>
              <div><label className="text-sm text-[#6B7280]">客人姓名</label><input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
              <div><label className="text-sm text-[#6B7280]">联系电话</label><input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-sm text-[#6B7280]">入住日期</label><input type="date" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
                <div><label className="text-sm text-[#6B7280]">退房日期</label><input type="date" className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" /></div>
              </div>
              <div><label className="text-sm text-[#6B7280]">用途</label><input className="w-full mt-1 px-3 py-2 border border-gray-200 rounded-lg" placeholder="团建/婚礼/聚会等" /></div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="outline" className="flex-1" onClick={() => setShowCreate(false)}>取消</Button>
              <Button className="flex-1 bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white" onClick={() => setShowCreate(false)}>确认创建</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
