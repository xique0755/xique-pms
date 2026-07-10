'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Heart, Eye, MessageCircle, Share2, TrendingUp, Users,
  RefreshCw, Settings, BarChart3, Plus, Filter, Download,
  ExternalLink, Wifi, BookOpen, Sparkles, Image, Edit3,
  ThumbsUp, Star, Calendar
} from 'lucide-react';

export default function XiaohongshuConnectPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'orders' | 'bump'>('overview');
  const [connected, setConnected] = useState(true);

  const stats = [
    { label: '笔记总数', value: '156', change: '+12', icon: BookOpen, color: 'text-red-500' },
    { label: '总浏览量', value: '89.5K', change: '+15%', icon: Eye, color: 'text-blue-500' },
    { label: '总点赞数', value: '12.3K', change: '+8%', icon: Heart, color: 'text-pink-500' },
    { label: '本月订单', value: '67', change: '+23%', icon: TrendingUp, color: 'text-emerald-500' },
  ];

  const notes = [
    { id: 1, title: '这家酒店美到失语！落地窗看日落绝了', likes: 2340, comments: 186, collects: 890, views: 45000, date: '2026-07-09', status: '已发布', tags: ['酒店推荐', '度假', '海景'] },
    { id: 2, title: '周末带娃去哪？这家亲子酒店太香了', likes: 1890, comments: 145, collects: 670, views: 38000, date: '2026-07-08', status: '已发布', tags: ['亲子游', '周末好去处'] },
    { id: 3, title: '情侣约会圣地！这个无边泳池太浪漫了', likes: 3200, comments: 234, collects: 1200, views: 62000, date: '2026-07-07', status: '已发布', tags: ['情侣', '网红打卡', '泳池'] },
    { id: 4, title: '人均500住进山景套房，值不值？', likes: 1560, comments: 98, collects: 450, views: 28000, date: '2026-07-06', status: '已发布', tags: ['性价比', '山景', '测评'] },
    { id: 5, title: '早餐自助太丰盛了！吃货必看', likes: 980, comments: 67, collects: 320, views: 18000, date: '2026-07-05', status: '草稿', tags: ['美食', '早餐', '自助'] },
  ];

  const orders = [
    { id: 'XHS20260710001', guest: '小红薯用户A', product: '海景大床房 2晚', amount: 1580, status: '已核销', date: '2026-07-10', source: '笔记种草' },
    { id: 'XHS20260710002', guest: '小红薯用户B', product: '亲子房 1晚+早餐', amount: 1080, status: '待入住', date: '2026-07-10', source: '店铺下单' },
    { id: 'XHS20260709003', guest: '小红薯用户C', product: '山景套房 1晚', amount: 880, status: '已核销', date: '2026-07-09', source: '笔记种草' },
    { id: 'XHS20260709004', guest: '小红薯用户D', product: '豪华大床房 1晚', amount: 680, status: '已取消', date: '2026-07-09', source: '直播下单' },
  ];

  const bumpData = {
    totalScans: 2847,
    todayScans: 156,
    totalPublishes: 89,
    todayPublishes: 5,
    conversionRate: 12.5,
  };

  const statusColor = (status: string) => {
    switch (status) {
      case '已发布': return 'bg-green-100 text-green-700';
      case '草稿': return 'bg-gray-100 text-gray-600';
      case '已核销': return 'bg-green-100 text-green-700';
      case '待入住': return 'bg-amber-100 text-amber-700';
      case '已取消': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">小红书直连</h1>
          <p className="text-sm text-gray-500 mt-1">小红书店铺管理、笔记运营、碰一碰种草</p>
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
          <Button size="sm" className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600">
            <Settings className="w-4 h-4 mr-2" />
            连接设置
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 w-fit">
        {[
          { key: 'overview', label: '数据概览', icon: BarChart3 },
          { key: 'notes', label: '笔记管理', icon: BookOpen },
          { key: 'orders', label: '店铺订单', icon: TrendingUp },
          { key: 'bump', label: '碰一碰', icon: Sparkles },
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
                  <p className="text-xs text-green-600 mt-1">{stat.change}</p>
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
                <TrendingUp className="w-4 h-4 text-red-500" />
                近7日笔记数据
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-end gap-2">
                {[45, 52, 38, 65, 58, 72, 68].map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-red-500 to-pink-400"
                      style={{ height: `${val * 2.2}px` }}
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
                <Heart className="w-4 h-4 text-pink-500" />
                热门笔记 TOP3
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {notes.slice(0, 3).map((note, idx) => (
                <div key={note.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                    idx === 0 ? 'bg-red-500' : idx === 1 ? 'bg-orange-500' : 'bg-amber-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{note.title}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {note.likes}</span>
                      <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {(note.views / 1000).toFixed(1)}K</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'notes' && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">笔记管理</CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-1" />筛选</Button>
                <Button size="sm" className="bg-gradient-to-r from-red-500 to-pink-500">
                  <Plus className="w-4 h-4 mr-1" />发布笔记
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">标题</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">点赞</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">评论</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">收藏</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">浏览</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">状态</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">日期</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">操作</th>
                </tr>
              </thead>
              <tbody>
                {notes.map((note) => (
                  <tr key={note.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-2">
                      <p className="text-sm font-medium text-gray-900 truncate max-w-[200px]">{note.title}</p>
                      <div className="flex gap-1 mt-1">
                        {note.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-xs text-red-600 bg-red-50 px-1.5 py-0.5 rounded">#{tag}</span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-700 flex items-center gap-1">
                      <Heart className="w-3 h-3 text-pink-500" /> {note.likes.toLocaleString()}
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-700">{note.comments}</td>
                    <td className="py-3 px-2 text-sm text-gray-700">{note.collects}</td>
                    <td className="py-3 px-2 text-sm text-gray-700">{(note.views / 1000).toFixed(1)}K</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(note.status)}`}>
                        {note.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-500">{note.date}</td>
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

      {activeTab === 'orders' && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">店铺订单</CardTitle>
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
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">来源</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">状态</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">日期</th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-gray-500">操作</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="py-3 px-2 text-sm font-mono text-gray-600">{order.id}</td>
                    <td className="py-3 px-2 text-sm text-gray-900">{order.guest}</td>
                    <td className="py-3 px-2 text-sm text-gray-700">{order.product}</td>
                    <td className="py-3 px-2 text-sm font-medium text-gray-900">¥{order.amount}</td>
                    <td className="py-3 px-2">
                      <span className="text-xs px-2 py-0.5 rounded bg-red-50 text-red-600">{order.source}</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-gray-500">{order.date}</td>
                    <td className="py-3 px-2">
                      <Button size="sm" variant="ghost">详情</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {activeTab === 'bump' && (
        <div className="space-y-6">
          <Card className="border-0 shadow-sm bg-gradient-to-br from-red-50 to-pink-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-red-500" />
                    碰一碰 · 到店种草
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">客人到店扫码，自动生成小红书笔记，实现口碑传播</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-red-600">{bumpData.todayScans}</p>
                  <p className="text-sm text-gray-500">今日碰一碰</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-4 gap-4">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{bumpData.totalScans.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">累计碰一碰</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{bumpData.totalPublishes}</p>
                <p className="text-sm text-gray-500 mt-1">自动发布笔记</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{bumpData.conversionRate}%</p>
                <p className="text-sm text-gray-500 mt-1">转化率</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-4 text-center">
                <Button className="w-full bg-gradient-to-r from-red-500 to-pink-500">
                  <Download className="w-4 h-4 mr-2" />
                  下载二维码
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">碰一碰设置</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">自动发布笔记</p>
                  <p className="text-sm text-gray-500">客人扫码后自动生成并发布小红书笔记</p>
                </div>
                <div className="w-12 h-6 bg-red-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">植入门店信息</p>
                  <p className="text-sm text-gray-500">笔记中自动植入门店名称、地址、特色</p>
                </div>
                <div className="w-12 h-6 bg-red-500 rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">每日刷新限制</p>
                  <p className="text-sm text-gray-500">每人每日最多生成笔记数量</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">2 篇/人/日</span>
                  <Button variant="outline" size="sm">修改</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
