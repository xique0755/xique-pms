'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Video, Play, TrendingUp, Eye, Heart, ShoppingBag,
  RefreshCw, Settings, BarChart3, Users, DollarSign,
  Calendar, Package, CheckCircle2, AlertCircle, Clock,
  Plus, Filter, Download, ExternalLink, Wifi, WifiOff
} from 'lucide-react';

export default function DouyinConnectPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'live' | 'content'>('overview');
  const [connected, setConnected] = useState(true);

  const stats = [
    { label: '今日订单', value: '47', change: '+12%', icon: ShoppingBag, color: 'text-blue-500' },
    { label: '今日核销', value: '38', change: '+8%', icon: CheckCircle2, color: 'text-green-500' },
    { label: '待核销', value: '12', change: '-3%', icon: Clock, color: 'text-amber-500' },
    { label: '今日营收', value: '¥18,560', change: '+15%', icon: DollarSign, color: 'text-emerald-500' },
  ];

  const orders = [
    { id: 'DY20260710001', guest: '张明', product: '豪华大床房 2晚', amount: 1280, status: '已核销', date: '2026-07-10', phone: '138****5678' },
    { id: 'DY20260710002', guest: '李婷', product: '山景套房 1晚', amount: 880, status: '待核销', date: '2026-07-10', phone: '139****2345' },
    { id: 'DY20260710003', guest: '王强', product: '亲子房 1晚+早餐', amount: 1080, status: '待核销', date: '2026-07-10', phone: '136****7890' },
    { id: 'DY20260709004', guest: '赵雪', product: '标准双床房 3晚', amount: 1560, status: '已核销', date: '2026-07-09', phone: '137****4567' },
    { id: 'DY20260709005', guest: '陈浩', product: '豪华大床房 1晚', amount: 680, status: '已取消', date: '2026-07-09', phone: '135****8901' },
    { id: 'DY20260708006', guest: '刘芳', product: '总统套房 2晚', amount: 3680, status: '已核销', date: '2026-07-08', phone: '133****1234' },
  ];

  const liveSessions = [
    { id: 1, title: '暑期特惠 | 海景房限时抢购', host: '小喜', status: '直播中', viewers: 1256, orders: 23, duration: '02:15:30', startTime: '10:00' },
    { id: 2, title: '周末亲子游 | 家庭房套餐', host: 'AI数字人', status: '排队中', viewers: 0, orders: 0, duration: '--', startTime: '14:00' },
    { id: 3, title: '七夕浪漫之旅 | 情侣套房', host: '小雀', status: '已结束', viewers: 3420, orders: 45, duration: '03:00:00', startTime: '昨日 19:00' },
    { id: 4, title: '商务出差 | 标准间优惠', host: 'AI数字人', status: '已结束', viewers: 890, orders: 12, duration: '02:30:00', startTime: '昨日 14:00' },
  ];

  const products = [
    { id: 1, name: '豪华大床房 1晚', price: 680, originalPrice: 880, stock: 50, sold: 32, status: '上架中' },
    { id: 2, name: '山景套房 1晚', price: 880, originalPrice: 1080, stock: 20, sold: 15, status: '上架中' },
    { id: 3, name: '亲子房 1晚+早餐', price: 1080, originalPrice: 1280, stock: 15, sold: 12, status: '上架中' },
    { id: 4, name: '总统套房 2晚', price: 3680, originalPrice: 4680, stock: 5, sold: 3, status: '上架中' },
    { id: 5, name: '标准双床房 3晚', price: 1560, originalPrice: 2040, stock: 30, sold: 8, status: '已售罄' },
  ];

  const statusColor = (status: string) => {
    switch (status) {
      case '已核销': return 'bg-green-100 text-green-700';
      case '待核销': return 'bg-amber-100 text-amber-700';
      case '已取消': return 'bg-red-100 text-red-700';
      case '直播中': return 'bg-red-100 text-red-700';
      case '排队中': return 'bg-blue-100 text-blue-700';
      case '已结束': return 'bg-gray-100 text-gray-600';
      case '上架中': return 'bg-green-100 text-green-700';
      case '已售罄': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">抖音直连</h1>
          <p className="text-sm text-gray-500 mt-1">抖音团购核销、直播带房、内容管理</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-50 border border-green-200">
            <Wifi className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-700 font-medium">已连接</span>
          </div>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            同步数据
          </Button>
          <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Settings className="w-4 h-4 mr-2" />
            连接设置
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { key: 'overview', label: '数据概览', icon: BarChart3 },
          { key: 'orders', label: '团购订单', icon: ShoppingBag },
          { key: 'live', label: '直播管理', icon: Video },
          { key: 'content', label: '商品管理', icon: Package },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-xs mt-1 ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} 较昨日
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-2 gap-6">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                近7日订单趋势
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-end gap-2">
                {[35, 42, 38, 55, 47, 52, 47].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-purple-500"
                      style={{ height: `${val * 2.5}px` }}
                    />
                    <span className="text-xs text-gray-500">
                      {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Video className="w-4 h-4 text-red-500" />
                直播数据
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="font-medium text-gray-900">正在直播</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> 1,256</span>
                  <span className="flex items-center gap-1"><ShoppingBag className="w-4 h-4" /> 23单</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">5</p>
                  <p className="text-xs text-gray-500">本月场次</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">80</p>
                  <p className="text-xs text-gray-500">成交订单</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">¥52K</p>
                  <p className="text-xs text-gray-500">直播营收</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'orders' && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">团购订单</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-1" />筛选</Button>
                <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />导出</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">订单号</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">客人</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">商品</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">金额</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">状态</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">日期</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">操作</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm font-mono text-gray-600">{order.id}</td>
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{order.guest}</p>
                        <p className="text-xs text-gray-500">{order.phone}</p>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-700">{order.product}</td>
                    <td className="py-3 px-2 text-sm font-medium text-gray-900">¥{order.amount}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-500">{order.date}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        {order.status === '待核销' && (
                          <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">
                            核销
                          </Button>
                        )}
                        <Button size="sm" variant="ghost">详情</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {activeTab === 'live' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">直播管理</h3>
            <Button className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600">
              <Plus className="w-4 h-4 mr-2" />
              创建直播
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {liveSessions.map((session) => (
              <Card key={session.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{session.title}</h4>
                      <p className="text-sm text-gray-500 mt-1">主播: {session.host} | 开始: {session.startTime}</p>
                    </div>
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(session.status)}`}>
                      {session.status === '直播中' && <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1 animate-pulse" />}
                      {session.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {session.viewers.toLocaleString()}</span>
                    <span className="flex items-center gap-1"><ShoppingBag className="w-4 h-4" /> {session.orders}单</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {session.duration}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">团购商品</CardTitle>
              <Button size="sm"><Plus className="w-4 h-4 mr-1" />新增商品</Button>
            </div>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">商品名称</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">团购价</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">原价</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">库存</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">已售</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">状态</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">操作</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm font-medium text-gray-900">{product.name}</td>
                    <td className="py-3 px-2 text-sm font-bold text-red-600">¥{product.price}</td>
                    <td className="py-3 px-2 text-sm text-gray-400 line-through">¥{product.originalPrice}</td>
                    <td className="py-3 px-2 text-sm text-gray-700">{product.stock}</td>
                    <td className="py-3 px-2 text-sm text-gray-700">{product.sold}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(product.status)}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost">编辑</Button>
                        <Button size="sm" variant="ghost">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
