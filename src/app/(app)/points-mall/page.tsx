'use client';

import { useState, useEffect } from 'react';
import { Gift, Star, ShoppingBag, Coffee, UtensilsCrossed, Sparkles, Search, ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PointsProduct {
  id: string;
  name: string;
  category: 'room' | 'dining' | 'spa' | 'gift' | 'merchandise';
  categoryLabel: string;
  points: number;
  originalPrice: number;
  image: string;
  stock: number;
  redeemed: number;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const products: PointsProduct[] = [
  { id: 'P001', name: '豪华房免费升级券', category: 'room', categoryLabel: '客房', points: 5000, originalPrice: 500, image: '🏨', stock: 50, redeemed: 128, description: '标准房免费升级至豪华房，有效期30天', icon: Star },
  { id: 'P002', name: '双人自助晚餐券', category: 'dining', categoryLabel: '餐饮', points: 3000, originalPrice: 398, image: '🍽️', stock: 100, redeemed: 256, description: '西餐厅双人自助晚餐，含酒水', icon: UtensilsCrossed },
  { id: 'P003', name: '60分钟SPA体验券', category: 'spa', categoryLabel: '水疗', points: 8000, originalPrice: 980, image: '💆', stock: 30, redeemed: 45, description: '经典瑞典式按摩60分钟', icon: Sparkles },
  { id: 'P004', name: '精品咖啡兑换券', category: 'dining', categoryLabel: '餐饮', points: 500, originalPrice: 48, image: '☕', stock: 500, redeemed: 1200, description: '大堂吧任意精品咖啡一杯', icon: Coffee },
  { id: 'P005', name: '喜雀定制香氛', category: 'merchandise', categoryLabel: '周边', points: 2000, originalPrice: 268, image: '🕯️', stock: 80, redeemed: 65, description: '酒店同款定制香氛蜡烛', icon: Gift },
  { id: 'P006', name: '延迟退房至16:00券', category: 'room', categoryLabel: '客房', points: 1500, originalPrice: 150, image: '🕐', stock: 200, redeemed: 380, description: '延迟退房至下午4点', icon: Clock },
  { id: 'P007', name: '行政酒廊下午茶', category: 'dining', categoryLabel: '餐饮', points: 2500, originalPrice: 328, image: '🫖', stock: 60, redeemed: 92, description: '行政酒廊双人下午茶套餐', icon: UtensilsCrossed },
  { id: 'P008', name: '喜雀定制浴袍', category: 'merchandise', categoryLabel: '周边', points: 4000, originalPrice: 498, image: '👘', stock: 40, redeemed: 28, description: '五星级酒店同款定制浴袍', icon: Gift },
  { id: 'P009', name: '健身房日卡', category: 'spa', categoryLabel: '水疗', points: 800, originalPrice: 120, image: '🏋️', stock: 150, redeemed: 210, description: '健身中心单日使用', icon: Sparkles },
  { id: 'P010', name: '机场接送券', category: 'gift', categoryLabel: '服务', points: 6000, originalPrice: 680, image: '🚗', stock: 25, redeemed: 38, description: '单程机场专车接送', icon: Star },
];

const categories = [
  { key: null, label: '全部', icon: ShoppingBag },
  { key: 'room', label: '客房', icon: Star },
  { key: 'dining', label: '餐饮', icon: UtensilsCrossed },
  { key: 'spa', label: '水疗', icon: Sparkles },
  { key: 'gift', label: '服务', icon: Gift },
  { key: 'merchandise', label: '周边', icon: ShoppingBag },
];

export default function PointsMallPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const filtered = products.filter((p) => {
    const matchCat = !selectedCategory || p.category === selectedCategory;
    const matchSearch = !searchQuery || p.name.includes(searchQuery);
    return matchCat && matchSearch;
  });

  const totalRedeemed = products.reduce((s, p) => s + p.redeemed, 0);
  const totalPointsValue = products.reduce((s, p) => s + p.points * p.redeemed, 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Gift className="w-6 h-6 text-[#D4A853]" />
            积分商城
          </h1>
          <p className="text-sm text-muted-foreground mt-1">会员积分兑换、礼品卡管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
          <ShoppingBag className="w-4 h-4" />
          添加商品
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-4 h-4 text-[#D4A853]" />
            <span className="text-xs text-muted-foreground">可兑换商品</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{products.length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-muted-foreground">累计兑换</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalRedeemed}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-muted-foreground">积分消耗</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{totalPointsValue.toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-muted-foreground">节省成本</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">¥{Math.floor(totalPointsValue / 100).toLocaleString()}</div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="搜索商品..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A853]/30"
          />
        </div>
        <div className="flex items-center gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.key || 'all'}
                onClick={() => setSelectedCategory(cat.key)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                  selectedCategory === cat.key ? 'bg-[#D4A853] text-white' : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {filtered.map((product) => {
          const Icon = product.icon;
          return (
            <div key={product.id} className="bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-md transition-all hover:-translate-y-0.5 group">
              <div className="h-28 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-4xl relative">
                {product.image}
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] font-medium bg-white/80 text-foreground/70">{product.categoryLabel}</span>
              </div>
              <div className="p-3">
                <h4 className="text-sm font-medium text-foreground truncate">{product.name}</h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <span className="text-lg font-bold text-[#D4A853] tabular-nums">{product.points.toLocaleString()}</span>
                    <span className="text-xs text-[#D4A853] ml-0.5">积分</span>
                  </div>
                  <span className="text-xs text-muted-foreground line-through">¥{product.originalPrice}</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[10px] text-muted-foreground">已兑{product.redeemed}件</span>
                  <button className="px-2.5 py-1 rounded-md bg-[#D4A853]/10 text-[#D4A853] text-xs font-medium hover:bg-[#D4A853]/20 transition-colors flex items-center gap-1">
                    兑换 <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
