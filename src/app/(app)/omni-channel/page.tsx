'use client';

import { useState } from 'react';
import { Layers, Globe, Smartphone, Store, RefreshCw, Search, Filter, Calendar, Users as UsersIcon, DollarSign, TrendingUp, TrendingDown, CheckCircle2, AlertCircle, Clock, ArrowUpDown, Eye, Edit3, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock data
const channelOverview = [
  { id: 'ctrip', name: '携程', icon: Globe, color: 'bg-blue-500', status: 'connected', todayOrders: 12, todayRevenue: 8640, monthOrders: 342, monthRevenue: 245800, syncStatus: 'realtime' },
  { id: 'meituan', name: '美团', icon: Globe, color: 'bg-yellow-500', status: 'connected', todayOrders: 8, todayRevenue: 4800, monthOrders: 256, monthRevenue: 153600, syncStatus: 'realtime' },
  { id: 'booking', name: 'Booking', icon: Globe, color: 'bg-indigo-500', status: 'connected', todayOrders: 5, todayRevenue: 6500, monthOrders: 178, monthRevenue: 234000, syncStatus: 'realtime' },
  { id: 'fliggy', name: '飞猪', icon: Globe, color: 'bg-orange-500', status: 'connected', todayOrders: 4, todayRevenue: 2400, monthOrders: 134, monthRevenue: 80400, syncStatus: 'delayed' },
  { id: 'miniapp', name: '小程序', icon: Smartphone, color: 'bg-amber-500', status: 'connected', todayOrders: 6, todayRevenue: 3600, monthOrders: 189, monthRevenue: 113400, syncStatus: 'realtime' },
  { id: 'douyin', name: '抖音', icon: Store, color: 'bg-pink-500', status: 'connected', todayOrders: 3, todayRevenue: 1800, monthOrders: 98, monthRevenue: 58800, syncStatus: 'realtime' },
  { id: 'xiaohongshu', name: '小红书', icon: Store, color: 'bg-red-500', status: 'connected', todayOrders: 2, todayRevenue: 1400, monthOrders: 67, monthRevenue: 46900, syncStatus: 'realtime' },
  { id: 'offline', name: '线下散客', icon: UsersIcon, color: 'bg-slate-500', status: 'local', todayOrders: 4, todayRevenue: 2400, monthOrders: 120, monthRevenue: 72000, syncStatus: 'local' },
];

const unifiedOrders = [
  { id: 'ORD-001', guestName: '王明', roomType: '豪华大床房', checkIn: '2026-07-09', checkOut: '2026-07-11', amount: 1360, channel: '携程', status: 'confirmed', platformOrderId: 'CT-20260709-001' },
  { id: 'ORD-002', guestName: 'John Smith', roomType: '行政套房', checkIn: '2026-07-10', checkOut: '2026-07-13', amount: 3840, channel: 'Booking', status: 'confirmed', platformOrderId: 'BK-887234' },
  { id: 'ORD-003', guestName: '李华', roomType: '标准双床房', checkIn: '2026-07-09', checkOut: '2026-07-10', amount: 480, channel: '美团', status: 'checked_in', platformOrderId: 'MT-556789' },
  { id: 'ORD-004', guestName: '张芳', roomType: '豪华双床房', checkIn: '2026-07-11', checkOut: '2026-07-13', amount: 1440, channel: '小程序', status: 'pending', platformOrderId: 'MP-20260709-004' },
  { id: 'ORD-005', guestName: 'Emma Wilson', roomType: '大床房', checkIn: '2026-07-09', checkOut: '2026-07-12', amount: 2160, channel: '飞猪', status: 'confirmed', platformOrderId: 'FZ-998877' },
  { id: 'ORD-006', guestName: '陈伟', roomType: '商务大床房', checkIn: '2026-07-10', checkOut: '2026-07-11', amount: 580, channel: '抖音', status: 'pending', platformOrderId: 'DY-20260709-006' },
  { id: 'ORD-007', guestName: '刘洋', roomType: '家庭房', checkIn: '2026-07-12', checkOut: '2026-07-14', amount: 1760, channel: '携程', status: 'confirmed', platformOrderId: 'CT-20260709-007' },
  { id: 'ORD-008', guestName: '赵敏', roomType: '豪华大床房', checkIn: '2026-07-09', checkOut: '2026-07-10', amount: 680, channel: '线下', status: 'checked_in', platformOrderId: '-' },
];

const roomPriceMatrix = [
  { roomType: '标准大床房', basePrice: 380, ctrip: 420, meituan: 399, booking: 450, fliggy: 408, miniapp: 360, douyin: 388, xiaohongshu: 398 },
  { roomType: '标准双床房', basePrice: 380, ctrip: 420, meituan: 399, booking: 450, fliggy: 408, miniapp: 360, douyin: 388, xiaohongshu: 398 },
  { roomType: '豪华大床房', basePrice: 580, ctrip: 640, meituan: 618, booking: 680, fliggy: 628, miniapp: 560, douyin: 598, xiaohongshu: 618 },
  { roomType: '豪华双床房', basePrice: 580, ctrip: 640, meituan: 618, booking: 680, fliggy: 628, miniapp: 560, douyin: 598, xiaohongshu: 618 },
  { roomType: '行政套房', basePrice: 980, ctrip: 1080, meituan: 1050, booking: 1180, fliggy: 1060, miniapp: 950, douyin: 998, xiaohongshu: 1050 },
  { roomType: '商务大床房', basePrice: 480, ctrip: 528, meituan: 508, booking: 560, fliggy: 518, miniapp: 460, douyin: 488, xiaohongshu: 508 },
];

export default function OmniChannelPage() {
  const [selectedTab, setSelectedTab] = useState<'orders' | 'prices' | 'sync'>('orders');
  const [searchTerm, setSearchTerm] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSyncAll = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 2000);
  };

  const filteredOrders = unifiedOrders.filter(order => {
    const matchesSearch = order.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesChannel = channelFilter === 'all' || order.channel === channelFilter;
    return matchesSearch && matchesChannel;
  });

  const todayTotal = channelOverview.reduce((sum, ch) => sum + ch.todayRevenue, 0);
  const todayOrders = channelOverview.reduce((sum, ch) => sum + ch.todayOrders, 0);
  const monthTotal = channelOverview.reduce((sum, ch) => sum + ch.monthRevenue, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1A1F2E]">全渠道管理中心</h1>
          <p className="text-sm text-gray-500 mt-1">一个平台管理所有渠道的订单、房态、价格</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSyncAll}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
              isSyncing
                ? 'bg-gray-100 text-gray-500'
                : 'bg-[#D4A853] text-white hover:bg-[#C49A45]'
            )}
          >
            <RefreshCw className={cn('h-4 w-4', isSyncing && 'animate-spin')} />
            {isSyncing ? '全渠道同步中...' : '全渠道同步'}
          </button>
        </div>
      </div>

      {/* Channel Status Bar */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[#1A1F2E] flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#D4A853]" />
            渠道连接状态
          </h3>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-gray-500">今日订单: <span className="font-bold text-[#1A1F2E]">{todayOrders}</span></span>
            <span className="text-gray-500">今日营收: <span className="font-bold text-emerald-600">¥{todayTotal.toLocaleString()}</span></span>
            <span className="text-gray-500">本月累计: <span className="font-bold text-[#1A1F2E]">¥{monthTotal.toLocaleString()}</span></span>
          </div>
        </div>
        <div className="grid grid-cols-8 gap-3">
          {channelOverview.map((channel) => {
            const Icon = channel.icon;
            return (
              <div key={channel.id} className="relative group">
                <div className={cn(
                  'rounded-lg p-3 border transition-all cursor-pointer',
                  channel.status === 'connected' ? 'border-gray-200 hover:border-[#D4A853] hover:shadow-sm' : 'border-gray-100 bg-gray-50'
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={cn('w-6 h-6 rounded-md flex items-center justify-center', channel.color)}>
                      <Icon className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-[#1A1F2E]">{channel.name}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    今日 {channel.todayOrders} 单
                  </div>
                  <div className="text-xs font-medium text-emerald-600">
                    ¥{channel.todayRevenue.toLocaleString()}
                  </div>
                  {/* Sync status indicator */}
                  <div className={cn(
                    'absolute top-2 right-2 w-2 h-2 rounded-full',
                    channel.syncStatus === 'realtime' ? 'bg-emerald-500' :
                    channel.syncStatus === 'delayed' ? 'bg-amber-500' : 'bg-gray-400'
                  )} />
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                  <div className="bg-[#1A1F2E] text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                    <div className="font-medium mb-1">{channel.name}</div>
                    <div>本月: {channel.monthOrders} 单 / ¥{channel.monthRevenue.toLocaleString()}</div>
                    <div className="mt-1">
                      {channel.syncStatus === 'realtime' ? '实时同步' :
                       channel.syncStatus === 'delayed' ? '延迟同步' : '本地数据'}
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1A1F2E]" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { key: 'orders', label: '统一订单' },
          { key: 'prices', label: '价格管理' },
          { key: 'sync', label: '同步日志' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSelectedTab(tab.key as 'orders' | 'prices' | 'sync')}
            className={cn(
              'px-4 py-2 rounded-md text-sm font-medium transition-all',
              selectedTab === tab.key
                ? 'bg-white text-[#1A1F2E] shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {selectedTab === 'orders' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索客人姓名或订单号..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/20 focus:border-[#D4A853]"
                />
              </div>
              <select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value)}
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/20 focus:border-[#D4A853]"
              >
                <option value="all">全部渠道</option>
                <option value="携程">携程</option>
                <option value="美团">美团</option>
                <option value="Booking">Booking</option>
                <option value="飞猪">飞猪</option>
                <option value="小程序">小程序</option>
                <option value="抖音">抖音</option>
                <option value="线下">线下</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                <ArrowUpDown className="h-3 w-3" /> 排序
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#D4A853] border border-[#D4A853] rounded-lg hover:bg-[#FFF9ED]">
                <Zap className="h-3 w-3" /> 批量操作
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">订单号</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">客人</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">房型</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">入住/退房</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">金额</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-gray-500 uppercase">渠道</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-gray-500 uppercase">状态</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-gray-500 uppercase">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3">
                      <div className="font-mono text-sm text-[#1A1F2E]">{order.id}</div>
                      <div className="text-xs text-gray-400 font-mono">{order.platformOrderId}</div>
                    </td>
                    <td className="px-4 py-3 font-medium text-[#1A1F2E]">{order.guestName}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{order.roomType}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      <div>{order.checkIn}</div>
                      <div className="text-xs text-gray-400">至 {order.checkOut}</div>
                    </td>
                    <td className="px-4 py-3 text-right font-medium text-[#1A1F2E]">¥{order.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn(
                        'inline-flex px-2 py-0.5 rounded text-xs font-medium',
                        order.channel === '携程' ? 'bg-blue-50 text-blue-700' :
                        order.channel === '美团' ? 'bg-yellow-50 text-yellow-700' :
                        order.channel === 'Booking' ? 'bg-indigo-50 text-indigo-700' :
                        order.channel === '飞猪' ? 'bg-orange-50 text-orange-700' :
                        order.channel === '小程序' ? 'bg-amber-50 text-amber-700' :
                        order.channel === '抖音' ? 'bg-pink-50 text-pink-700' :
                        'bg-slate-50 text-slate-700'
                      )}>
                        {order.channel}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium',
                        order.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' :
                        order.status === 'checked_in' ? 'bg-blue-50 text-blue-700' :
                        'bg-amber-50 text-amber-700'
                      )}>
                        {order.status === 'confirmed' && <CheckCircle2 className="h-3 w-3" />}
                        {order.status === 'checked_in' && <UsersIcon className="h-3 w-3" />}
                        {order.status === 'pending' && <Clock className="h-3 w-3" />}
                        {order.status === 'confirmed' ? '已确认' :
                         order.status === 'checked_in' ? '已入住' : '待确认'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 text-gray-400 hover:text-[#D4A853] hover:bg-[#FFF9ED] rounded">
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button className="p-1.5 text-gray-400 hover:text-[#D4A853] hover:bg-[#FFF9ED] rounded">
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Prices Tab */}
      {selectedTab === 'prices' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-[#1A1F2E]">全渠道价格矩阵</h3>
              <p className="text-xs text-gray-500 mt-1">一处调价，全渠道同步生效</p>
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-[#D4A853] rounded-lg hover:bg-[#C49A45]">
              <Zap className="h-3 w-3" /> 批量调价
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase sticky left-0 bg-gray-50">房型</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">底价</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-blue-600 uppercase">携程</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-yellow-600 uppercase">美团</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-indigo-600 uppercase">Booking</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-orange-600 uppercase">飞猪</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-amber-600 uppercase">小程序</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-pink-600 uppercase">抖音</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-red-600 uppercase">小红书</th>
                </tr>
              </thead>
              <tbody>
                {roomPriceMatrix.map((row, index) => (
                  <tr key={index} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="px-4 py-3 font-medium text-[#1A1F2E] sticky left-0 bg-white">{row.roomType}</td>
                    <td className="px-4 py-3 text-right text-gray-500">¥{row.basePrice}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-sm font-mono cursor-pointer hover:bg-blue-100">
                        ¥{row.ctrip}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-yellow-50 text-yellow-700 rounded text-sm font-mono cursor-pointer hover:bg-yellow-100">
                        ¥{row.meituan}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded text-sm font-mono cursor-pointer hover:bg-indigo-100">
                        ¥{row.booking}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-orange-50 text-orange-700 rounded text-sm font-mono cursor-pointer hover:bg-orange-100">
                        ¥{row.fliggy}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-amber-50 text-amber-700 rounded text-sm font-mono cursor-pointer hover:bg-amber-100">
                        ¥{row.miniapp}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-pink-50 text-pink-700 rounded text-sm font-mono cursor-pointer hover:bg-pink-100">
                        ¥{row.douyin}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 rounded text-sm font-mono cursor-pointer hover:bg-red-100">
                        ¥{row.xiaohongshu}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t border-gray-100 bg-gray-50/50">
            <p className="text-xs text-gray-500">
              💡 点击价格可快速编辑，修改后自动同步到对应渠道。批量调价可按比例或固定金额调整所有渠道价格。
            </p>
          </div>
        </div>
      )}

      {/* Sync Log Tab */}
      {selectedTab === 'sync' && (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-[#1A1F2E]">同步日志</h3>
            <p className="text-xs text-gray-500 mt-1">记录各渠道数据同步状态</p>
          </div>
          <div className="divide-y divide-gray-50">
            {[
              { time: '14:30:05', channel: '携程', action: '订单同步', detail: '新增 2 笔订单', status: 'success' },
              { time: '14:28:12', channel: '美团', action: '房态同步', detail: '已更新 45 间房态', status: 'success' },
              { time: '14:25:33', channel: 'Booking', action: '价格同步', detail: '已更新 6 个房型价格', status: 'success' },
              { time: '14:20:18', channel: '飞猪', action: '订单同步', detail: '同步延迟，正在重试...', status: 'warning' },
              { time: '14:15:45', channel: '小程序', action: '库存同步', detail: '已更新可售房量', status: 'success' },
              { time: '14:10:22', channel: '抖音', action: '订单同步', detail: '新增 1 笔订单', status: 'success' },
              { time: '14:05:11', channel: '小红书', action: '商品同步', detail: '已同步 3 个套餐', status: 'success' },
              { time: '13:58:30', channel: '携程', action: '评价同步', detail: '新增 2 条客人评价', status: 'success' },
            ].map((log, index) => (
              <div key={index} className="px-5 py-3 flex items-center gap-4 hover:bg-gray-50/50">
                <span className="text-xs text-gray-400 font-mono w-16">{log.time}</span>
                <span className={cn(
                  'w-2 h-2 rounded-full',
                  log.status === 'success' ? 'bg-emerald-500' : 'bg-amber-500'
                )} />
                <span className="text-sm font-medium text-[#1A1F2E] w-16">{log.channel}</span>
                <span className="text-sm text-gray-600 w-20">{log.action}</span>
                <span className="text-sm text-gray-500 flex-1">{log.detail}</span>
                <span className={cn(
                  'text-xs px-2 py-0.5 rounded',
                  log.status === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                )}>
                  {log.status === 'success' ? '成功' : '警告'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
