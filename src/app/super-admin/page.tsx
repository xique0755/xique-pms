'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Building2, Shield, Clock, AlertTriangle, CheckCircle2, XCircle,
  Plus, Search, Filter, MoreVertical, Key, Calendar, CreditCard,
  TrendingUp, Users, Crown, Edit, Trash2, RefreshCw, Eye, Copy,
  ArrowRight, Zap, Star
} from 'lucide-react';

// ==================== 类型定义 ====================

interface Hotel {
  id: string;
  name: string;
  brand: string;
  contact: string;
  phone: string;
  city: string;
  rooms: number;
  plan: 'trial' | 'basic' | 'pro' | 'flagship';
  status: 'active' | 'expiring' | 'expired' | 'frozen';
  authCode: string;
  startDate: string;
  endDate: string;
  maxRooms: number;
  maxUsers: number;
  currentUsers: number;
  revenue: number;
  lastActive: string;
}

// ==================== 模拟数据 ====================

const initialHotels: Hotel[] = [
  {
    id: 'H001', name: '喜雀国际酒店', brand: '喜雀', contact: '张总', phone: '13928457233',
    city: '深圳', rooms: 320, plan: 'flagship', status: 'active',
    authCode: 'XQ-2025-FLG-0001', startDate: '2025-01-01', endDate: '2026-12-31',
    maxRooms: 500, maxUsers: 50, currentUsers: 28, revenue: 298000, lastActive: '2分钟前'
  },
  {
    id: 'H002', name: '喜雀商务酒店', brand: '喜雀', contact: '李总', phone: '13800138001',
    city: '广州', rooms: 180, plan: 'pro', status: 'active',
    authCode: 'XQ-2025-PRO-0002', startDate: '2025-03-01', endDate: '2026-02-28',
    maxRooms: 200, maxUsers: 20, currentUsers: 12, revenue: 128000, lastActive: '5分钟前'
  },
  {
    id: 'H003', name: '喜雀海景度假村', brand: '喜雀', contact: '王总', phone: '13700137002',
    city: '三亚', rooms: 450, plan: 'flagship', status: 'expiring',
    authCode: 'XQ-2025-FLG-0003', startDate: '2025-01-01', endDate: '2025-07-15',
    maxRooms: 500, maxUsers: 50, currentUsers: 35, revenue: 456000, lastActive: '1分钟前'
  },
  {
    id: 'H004', name: '云端精品民宿', brand: '合作', contact: '陈总', phone: '13600136003',
    city: '丽江', rooms: 28, plan: 'basic', status: 'active',
    authCode: 'XQ-2025-BAS-0004', startDate: '2025-04-01', endDate: '2026-03-31',
    maxRooms: 50, maxUsers: 5, currentUsers: 3, revenue: 28000, lastActive: '1小时前'
  },
  {
    id: 'H005', name: '都市连锁酒店', brand: '合作', contact: '赵总', phone: '13500135004',
    city: '上海', rooms: 520, plan: 'pro', status: 'expiring',
    authCode: 'XQ-2025-PRO-0005', startDate: '2025-01-01', endDate: '2025-07-08',
    maxRooms: 600, maxUsers: 30, currentUsers: 22, revenue: 380000, lastActive: '30分钟前'
  },
  {
    id: 'H006', name: '山水温泉酒店', brand: '合作', contact: '刘总', phone: '13400134005',
    city: '杭州', rooms: 150, plan: 'trial', status: 'expired',
    authCode: 'XQ-2025-TRL-0006', startDate: '2025-01-01', endDate: '2025-03-31',
    maxRooms: 200, maxUsers: 10, currentUsers: 0, revenue: 0, lastActive: '90天前'
  },
  {
    id: 'H007', name: '喜雀城市花园酒店', brand: '喜雀', contact: '周总', phone: '13300133006',
    city: '北京', rooms: 260, plan: 'pro', status: 'active',
    authCode: 'XQ-2025-PRO-0007', startDate: '2025-05-01', endDate: '2026-04-30',
    maxRooms: 300, maxUsers: 25, currentUsers: 18, revenue: 195000, lastActive: '10分钟前'
  },
  {
    id: 'H008', name: '古镇文化客栈', brand: '合作', contact: '吴总', phone: '13200132007',
    city: '苏州', rooms: 45, plan: 'basic', status: 'frozen',
    authCode: 'XQ-2024-BAS-0008', startDate: '2024-06-01', endDate: '2025-05-31',
    maxRooms: 50, maxUsers: 5, currentUsers: 0, revenue: 0, lastActive: '30天前'
  },
];

const planConfig = {
  trial: { name: '试用版', color: 'bg-gray-500', price: 0, maxRooms: 50 },
  basic: { name: '基础版', color: 'bg-blue-500', price: 2980, maxRooms: 100 },
  pro: { name: '专业版', color: 'bg-amber-500', price: 6980, maxRooms: 300 },
  flagship: { name: '旗舰版', color: 'bg-purple-500', price: 12980, maxRooms: 999 },
};

const statusConfig = {
  active: { name: '正常', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: CheckCircle2 },
  expiring: { name: '即将到期', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: AlertTriangle },
  expired: { name: '已过期', color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: XCircle },
  frozen: { name: '已冻结', color: 'bg-gray-500/20 text-gray-400 border-gray-500/30', icon: XCircle },
};

// ==================== 工具函数 ====================

function getDaysRemaining(endDate: string): number {
  const end = new Date(endDate);
  const now = new Date();
  return Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }).format(amount);
}

// ==================== 主组件 ====================

export default function SuperAdminPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [planFilter, setPlanFilter] = useState<string>('all');
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [showNewHotel, setShowNewHotel] = useState(false);
  const [newHotelForm, setNewHotelForm] = useState({
    name: '',
    city: '',
    contact: '',
    phone: '',
    rooms: '',
    plan: 'basic' as Hotel['plan'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });
  const [hotels, setHotels] = useState<Hotel[]>(initialHotels);

  const handleCreateHotel = () => {
    if (!newHotelForm.name || !newHotelForm.city || !newHotelForm.contact || !newHotelForm.phone || !newHotelForm.rooms) {
      return;
    }
    const newHotel: Hotel = {
      id: `h${hotels.length + 1}`,
      name: newHotelForm.name,
      brand: '喜雀酒店',
      contact: newHotelForm.contact,
      phone: newHotelForm.phone,
      city: newHotelForm.city,
      rooms: parseInt(newHotelForm.rooms),
      plan: newHotelForm.plan,
      status: 'active',
      authCode: `XQ-${Date.now().toString(36).toUpperCase().slice(-4)}-${Math.random().toString(36).toUpperCase().slice(2, 6)}`,
      startDate: newHotelForm.startDate,
      endDate: newHotelForm.endDate,
      maxRooms: planConfig[newHotelForm.plan].maxRooms,
      maxUsers: 10,
      currentUsers: 1,
      revenue: 0,
      lastActive: new Date().toISOString().split('T')[0],
    };
    setHotels([newHotel, ...hotels]);
    setShowNewHotel(false);
    setNewHotelForm({
      name: '',
      city: '',
      contact: '',
      phone: '',
      rooms: '',
      plan: 'basic',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
  };
  const [view, setView] = useState<'list' | 'cards'>('list');

  const filteredHotels = hotels.filter(h => {
    if (searchQuery && !h.name.includes(searchQuery) && !h.contact.includes(searchQuery) && !h.city.includes(searchQuery)) return false;
    if (statusFilter !== 'all' && h.status !== statusFilter) return false;
    if (planFilter !== 'all' && h.plan !== planFilter) return false;
    return true;
  });

  // 统计数据
  const totalHotels = hotels.length;
  const activeHotels = hotels.filter(h => h.status === 'active').length;
  const expiringHotels = hotels.filter(h => h.status === 'expiring').length;
  const expiredHotels = hotels.filter(h => h.status === 'expired' || h.status === 'frozen').length;
  const totalRevenue = hotels.reduce((sum, h) => sum + h.revenue, 0);
  const totalRooms = hotels.reduce((sum, h) => sum + h.rooms, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部状态栏 */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-30">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-gold to-amber-600 flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-foreground">喜雀超级管理后台</h1>
              <p className="text-xs text-muted-foreground">酒店授权与租户管理中心</p>
            </div>
          </div>
          <Button onClick={() => setShowNewHotel(true)} className="bg-gradient-to-r from-brand-gold to-amber-600 text-white hover:opacity-90">
            <Plus className="w-4 h-4 mr-2" />
            开通新酒店
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-muted-foreground">总酒店数</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{totalHotels}</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-muted-foreground">正常运行</span>
              </div>
              <p className="text-2xl font-bold text-emerald-400">{activeHotels}</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="text-xs text-muted-foreground">即将到期</span>
              </div>
              <p className="text-2xl font-bold text-amber-400">{expiringHotels}</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="w-4 h-4 text-red-400" />
                <span className="text-xs text-muted-foreground">已过期/冻结</span>
              </div>
              <p className="text-2xl font-bold text-red-400">{expiredHotels}</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="w-4 h-4 text-brand-gold" />
                <span className="text-xs text-muted-foreground">累计营收</span>
              </div>
              <p className="text-lg font-bold text-foreground">{formatCurrency(totalRevenue)}</p>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-muted-foreground">总房间数</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{totalRooms.toLocaleString()}</p>
            </CardContent>
          </Card>
        </div>

        {/* 筛选栏 */}
        <Card className="border-border/50 bg-card/50">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="搜索酒店名称、联系人、城市..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50"
              >
                <option value="all">全部状态</option>
                <option value="active">正常</option>
                <option value="expiring">即将到期</option>
                <option value="expired">已过期</option>
                <option value="frozen">已冻结</option>
              </select>
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50"
              >
                <option value="all">全部套餐</option>
                <option value="trial">试用版</option>
                <option value="basic">基础版</option>
                <option value="pro">专业版</option>
                <option value="flagship">旗舰版</option>
              </select>
              <div className="flex items-center gap-1 border border-border/50 rounded-lg p-1">
                <button
                  onClick={() => setView('list')}
                  className={`px-3 py-1 rounded text-xs ${view === 'list' ? 'bg-brand-gold/20 text-brand-gold' : 'text-muted-foreground'}`}
                >
                  列表
                </button>
                <button
                  onClick={() => setView('cards')}
                  className={`px-3 py-1 rounded text-xs ${view === 'cards' ? 'bg-brand-gold/20 text-brand-gold' : 'text-muted-foreground'}`}
                >
                  卡片
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 酒店列表 */}
        {view === 'list' ? (
          <Card className="border-border/50 bg-card/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 text-xs text-muted-foreground">
                    <th className="text-left p-4 font-medium">酒店信息</th>
                    <th className="text-left p-4 font-medium">套餐</th>
                    <th className="text-left p-4 font-medium">授权时间</th>
                    <th className="text-left p-4 font-medium">剩余天数</th>
                    <th className="text-left p-4 font-medium">状态</th>
                    <th className="text-left p-4 font-medium">营收</th>
                    <th className="text-left p-4 font-medium">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHotels.map((hotel) => {
                    const daysLeft = getDaysRemaining(hotel.endDate);
                    const status = statusConfig[hotel.status];
                    const plan = planConfig[hotel.plan];
                    const StatusIcon = status.icon;

                    return (
                      <tr
                        key={hotel.id}
                        className="border-b border-border/30 hover:bg-accent/5 transition-colors cursor-pointer"
                        onClick={() => setSelectedHotel(hotel)}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg ${hotel.brand === '喜雀' ? 'bg-gradient-to-br from-brand-gold/20 to-amber-600/20 border border-brand-gold/30' : 'bg-blue-500/10 border border-blue-500/30'} flex items-center justify-center`}>
                              <Building2 className={`w-5 h-5 ${hotel.brand === '喜雀' ? 'text-brand-gold' : 'text-blue-400'}`} />
                            </div>
                            <div>
                              <p className="font-medium text-foreground text-sm">{hotel.name}</p>
                              <p className="text-xs text-muted-foreground">{hotel.city} · {hotel.contact} · {hotel.rooms}间</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs text-white ${plan.color}`}>
                            {plan.name}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="text-xs text-foreground">{hotel.startDate}</div>
                          <div className="text-xs text-muted-foreground">至 {hotel.endDate}</div>
                        </td>
                        <td className="p-4">
                          <span className={`text-sm font-bold ${daysLeft <= 0 ? 'text-red-400' : daysLeft <= 30 ? 'text-amber-400' : 'text-emerald-400'}`}>
                            {daysLeft > 0 ? `${daysLeft}天` : '已过期'}
                          </span>
                        </td>
                        <td className="p-4">
                          <Badge variant="outline" className={`${status.color} text-xs`}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {status.name}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <span className="text-sm font-medium text-foreground">{formatCurrency(hotel.revenue)}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={(e) => { e.stopPropagation(); setSelectedHotel(hotel); }}
                              className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                              title="查看详情"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); }}
                              className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                              title="续期"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); }}
                              className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
                              title="更多"
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHotels.map((hotel) => {
              const daysLeft = getDaysRemaining(hotel.endDate);
              const status = statusConfig[hotel.status];
              const plan = planConfig[hotel.plan];
              const StatusIcon = status.icon;
              const progress = Math.max(0, Math.min(100, (daysLeft / 365) * 100));

              return (
                <Card
                  key={hotel.id}
                  className="border-border/50 bg-card/50 hover:border-brand-gold/30 transition-all cursor-pointer group"
                  onClick={() => setSelectedHotel(hotel)}
                >
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-xl ${hotel.brand === '喜雀' ? 'bg-gradient-to-br from-brand-gold/20 to-amber-600/20 border border-brand-gold/30' : 'bg-blue-500/10 border border-blue-500/30'} flex items-center justify-center`}>
                          <Building2 className={`w-6 h-6 ${hotel.brand === '喜雀' ? 'text-brand-gold' : 'text-blue-400'}`} />
                        </div>
                        <div>
                          <p className="font-bold text-foreground group-hover:text-brand-gold transition-colors">{hotel.name}</p>
                          <p className="text-xs text-muted-foreground">{hotel.city} · {hotel.rooms}间客房</p>
                        </div>
                      </div>
                      <Badge variant="outline" className={`${status.color} text-xs`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {status.name}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">套餐</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs text-white ${plan.color}`}>{plan.name}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">授权码</span>
                        <span className="text-xs font-mono text-foreground">{hotel.authCode}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">剩余天数</span>
                        <span className={`font-bold ${daysLeft <= 0 ? 'text-red-400' : daysLeft <= 30 ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {daysLeft > 0 ? `${daysLeft}天` : '已过期'}
                        </span>
                      </div>
                      {/* 进度条 */}
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${daysLeft <= 0 ? 'bg-red-500' : daysLeft <= 30 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{hotel.startDate}</span>
                        <span>{hotel.endDate}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">累计营收</p>
                        <p className="text-sm font-bold text-foreground">{formatCurrency(hotel.revenue)}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="outline" className="text-xs h-7" onClick={(e) => { e.stopPropagation(); }}>
                          <RefreshCw className="w-3 h-3 mr-1" />
                          续期
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs h-7" onClick={(e) => { e.stopPropagation(); setSelectedHotel(hotel); }}>
                          <Eye className="w-3 h-3 mr-1" />
                          详情
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* 酒店详情侧滑面板 */}
        {selectedHotel && (
          <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setSelectedHotel(null)}>
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <div
              className="relative w-full max-w-lg bg-card border-l border-border shadow-2xl overflow-y-auto animate-in slide-in-from-right"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 头部 */}
              <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${selectedHotel.brand === '喜雀' ? 'bg-gradient-to-br from-brand-gold/20 to-amber-600/20 border border-brand-gold/30' : 'bg-blue-500/10 border border-blue-500/30'} flex items-center justify-center`}>
                      <Building2 className={`w-6 h-6 ${selectedHotel.brand === '喜雀' ? 'text-brand-gold' : 'text-blue-400'}`} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-foreground">{selectedHotel.name}</h2>
                      <p className="text-xs text-muted-foreground">{selectedHotel.city} · {selectedHotel.contact} · {selectedHotel.phone}</p>
                    </div>
                  </div>
                  <button onClick={() => setSelectedHotel(null)} className="p-2 rounded-lg hover:bg-accent text-muted-foreground">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* 授权信息 */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Key className="w-4 h-4 text-brand-gold" />
                    授权信息
                  </h3>
                  <div className="bg-muted/30 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">授权码</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-foreground">{selectedHotel.authCode}</span>
                        <button className="p-1 rounded hover:bg-accent text-muted-foreground">
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">套餐类型</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs text-white ${planConfig[selectedHotel.plan].color}`}>
                        {planConfig[selectedHotel.plan].name}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">授权周期</span>
                      <span className="text-xs text-foreground">{selectedHotel.startDate} 至 {selectedHotel.endDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">剩余天数</span>
                      <span className={`text-sm font-bold ${getDaysRemaining(selectedHotel.endDate) <= 0 ? 'text-red-400' : getDaysRemaining(selectedHotel.endDate) <= 30 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {getDaysRemaining(selectedHotel.endDate) > 0 ? `${getDaysRemaining(selectedHotel.endDate)}天` : '已过期'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">房间配额</span>
                      <span className="text-xs text-foreground">{selectedHotel.rooms} / {selectedHotel.maxRooms} 间</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">账号配额</span>
                      <span className="text-xs text-foreground">{selectedHotel.currentUsers} / {selectedHotel.maxUsers} 个</span>
                    </div>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-brand-gold" />
                    快捷操作
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="justify-start h-10">
                      <RefreshCw className="w-4 h-4 mr-2 text-emerald-400" />
                      续期授权
                    </Button>
                    <Button variant="outline" className="justify-start h-10">
                      <TrendingUp className="w-4 h-4 mr-2 text-blue-400" />
                      升级套餐
                    </Button>
                    <Button variant="outline" className="justify-start h-10">
                      <Edit className="w-4 h-4 mr-2 text-amber-400" />
                      编辑信息
                    </Button>
                    <Button variant="outline" className="justify-start h-10">
                      <Calendar className="w-4 h-4 mr-2 text-purple-400" />
                      查看日志
                    </Button>
                    <Button variant="outline" className="justify-start h-10 col-span-2 border-red-500/30 text-red-400 hover:bg-red-500/10">
                      <XCircle className="w-4 h-4 mr-2" />
                      冻结酒店
                    </Button>
                  </div>
                </div>

                {/* 营收统计 */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-brand-gold" />
                    营收统计
                  </h3>
                  <div className="bg-gradient-to-br from-brand-gold/10 to-amber-600/10 border border-brand-gold/20 rounded-xl p-4">
                    <p className="text-xs text-muted-foreground mb-1">累计授权营收</p>
                    <p className="text-2xl font-bold text-brand-gold">{formatCurrency(selectedHotel.revenue)}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                      <span>月均 {formatCurrency(selectedHotel.revenue / 12)}</span>
                      <span>日均 {formatCurrency(selectedHotel.revenue / 365)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 开通新酒店弹窗 */}
        {showNewHotel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={() => setShowNewHotel(false)}>
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <div
              className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-border">
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Plus className="w-5 h-5 text-brand-gold" />
                  开通新酒店
                </h2>
                <p className="text-xs text-muted-foreground mt-1">填写酒店信息并选择授权套餐</p>
              </div>
              <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">酒店名称 *</label>
                    <input value={newHotelForm.name} onChange={(e) => setNewHotelForm({...newHotelForm, name: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" placeholder="请输入酒店名称" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">所在城市 *</label>
                    <input value={newHotelForm.city} onChange={(e) => setNewHotelForm({...newHotelForm, city: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" placeholder="请输入城市" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">联系人 *</label>
                    <input value={newHotelForm.contact} onChange={(e) => setNewHotelForm({...newHotelForm, contact: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" placeholder="联系人姓名" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">联系电话 *</label>
                    <input value={newHotelForm.phone} onChange={(e) => setNewHotelForm({...newHotelForm, phone: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" placeholder="手机号码" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">房间数量 *</label>
                  <input type="number" value={newHotelForm.rooms} onChange={(e) => setNewHotelForm({...newHotelForm, rooms: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" placeholder="请输入房间数量" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-2 block">选择套餐 *</label>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(planConfig).map(([key, config]) => (
                      <div
                        key={key}
                        onClick={() => setNewHotelForm({...newHotelForm, plan: key as Hotel['plan']})}
                        className={`p-3 rounded-xl border cursor-pointer transition-all group ${
                          newHotelForm.plan === key
                            ? 'border-brand-gold bg-brand-gold/10 ring-1 ring-brand-gold/30'
                            : 'border-border/50 hover:border-brand-gold/50'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-3 h-3 rounded-full ${config.color}`} />
                          <span className="text-sm font-medium text-foreground">{config.name}</span>
                          {newHotelForm.plan === key && <CheckCircle2 className="w-4 h-4 text-brand-gold ml-auto" />}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {config.price === 0 ? '免费试用30天' : `${formatCurrency(config.price)}/年`}
                        </p>
                        <p className="text-xs text-muted-foreground">最多 {config.maxRooms} 间房</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">授权开始日期 *</label>
                    <input type="date" value={newHotelForm.startDate} onChange={(e) => setNewHotelForm({...newHotelForm, startDate: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1 block">授权到期日期 *</label>
                    <input type="date" value={newHotelForm.endDate} onChange={(e) => setNewHotelForm({...newHotelForm, endDate: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-background border border-border/50 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-brand-gold/50" />
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-border flex items-center justify-end gap-3">
                <Button variant="outline" onClick={() => setShowNewHotel(false)}>取消</Button>
                <Button className="bg-gradient-to-r from-brand-gold to-amber-600 text-white hover:opacity-90" onClick={handleCreateHotel}>
                  <Key className="w-4 h-4 mr-2" />
                  生成授权并开通
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
