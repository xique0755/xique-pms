'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Filter, Plus, ShoppingCart, Star, Tag, Package, Coffee, UtensilsCrossed, Sparkles, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ShopProduct {
  id: string;
  name: string;
  category: 'specialty' | 'dining' | 'spa' | 'gift' | 'seasonal';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  stock: number;
  sold: number;
  rating: number;
  description: string;
  tags: string[];
}

const shopProducts: ShopProduct[] = [
  { id: 'S001', name: '本地特产礼盒', category: 'specialty', categoryLabel: '特产', price: 298, originalPrice: 398, image: '🎁', stock: 120, sold: 86, rating: 4.8, description: '精选本地特色小吃、茶叶组合礼盒', tags: ['热销', '伴手礼'] },
  { id: 'S002', name: '精品茶叶·龙井', category: 'specialty', categoryLabel: '特产', price: 168, image: '🍵', stock: 200, sold: 145, rating: 4.9, description: '明前龙井，250g精装', tags: ['产地直供'] },
  { id: 'S003', name: '双人浪漫晚餐', category: 'dining', categoryLabel: '餐饮', price: 688, originalPrice: 888, image: '🥂', stock: 50, sold: 32, rating: 4.7, description: '法式双人晚餐，含红酒一瓶', tags: ['限时优惠'] },
  { id: 'S004', name: '下午茶套餐', category: 'dining', categoryLabel: '餐饮', price: 198, image: '🫖', stock: 100, sold: 78, rating: 4.6, description: '英式三层下午茶，含精选茶品', tags: ['网红打卡'] },
  { id: 'S005', name: '经典SPA套餐', category: 'spa', categoryLabel: '水疗', price: 880, originalPrice: 1280, image: '💆', stock: 30, sold: 21, rating: 4.9, description: '90分钟全身精油SPA', tags: ['会员专享'] },
  { id: 'S006', name: '温泉体验券', category: 'spa', categoryLabel: '水疗', price: 328, image: '♨️', stock: 80, sold: 56, rating: 4.5, description: '天然温泉单人体验', tags: ['热销'] },
  { id: 'S007', name: '喜雀定制香薰套装', category: 'gift', categoryLabel: '礼品', price: 458, image: '🕯️', stock: 60, sold: 38, rating: 4.8, description: '酒店同款香薰蜡烛+精油', tags: ['独家定制'] },
  { id: 'S008', name: '品牌浴袍', category: 'gift', categoryLabel: '礼品', price: 598, image: '👘', stock: 40, sold: 18, rating: 4.7, description: '五星级酒店同款纯棉浴袍', tags: ['品质之选'] },
  { id: 'S009', name: '春节年货大礼包', category: 'seasonal', categoryLabel: '季节', price: 888, originalPrice: 1288, image: '🧧', stock: 50, sold: 42, rating: 4.6, description: '年糕、坚果、酒水组合', tags: ['限时', '送礼首选'] },
  { id: 'S010', name: '亲子烘焙体验', category: 'seasonal', categoryLabel: '季节', price: 268, image: '🧁', stock: 20, sold: 15, rating: 4.8, description: '亲子DIY蛋糕烘焙体验课', tags: ['亲子活动'] },
];

const shopCategories = [
  { key: null, label: '全部商品', icon: ShoppingBag },
  { key: 'specialty', label: '本地特产', icon: Package },
  { key: 'dining', label: '餐饮券', icon: UtensilsCrossed },
  { key: 'spa', label: '水疗养生', icon: Sparkles },
  { key: 'gift', label: '礼品周边', icon: Gift },
  { key: 'seasonal', label: '季节限定', icon: Tag },
];

export default function HotelShopPage() {
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<{ id: string; qty: number }[]>([]);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const filtered = shopProducts.filter((p) => {
    const matchCat = !selectedCategory || p.category === selectedCategory;
    const matchSearch = !searchQuery || p.name.includes(searchQuery) || p.description.includes(searchQuery);
    return matchCat && matchSearch;
  });

  const totalSales = shopProducts.reduce((s, p) => s + p.price * p.sold, 0);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const addToCart = (id: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (existing) return prev.map((c) => c.id === id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id, qty: 1 }];
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-[#D4A853]" />
            酒店商城
          </h1>
          <p className="text-sm text-muted-foreground mt-1">特产、餐饮券、水疗、礼品在线售卖</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-sm hover:bg-secondary transition-colors">
              <ShoppingCart className="w-4 h-4" />
              购物车
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#D4A853] text-white text-xs flex items-center justify-center">{cartCount}</span>
              )}
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D4A853] text-white text-sm font-medium hover:bg-[#C49B48] transition-colors">
            <Plus className="w-4 h-4" />
            上架商品
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-muted-foreground">在售商品</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{shopProducts.length}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-muted-foreground">累计销量</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{shopProducts.reduce((s, p) => s + p.sold, 0)}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-[#D4A853]" />
            <span className="text-xs text-muted-foreground">累计收入</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">¥{totalSales.toLocaleString()}</div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-muted-foreground">平均评分</span>
          </div>
          <div className="text-2xl font-bold text-foreground tabular-nums">{(shopProducts.reduce((s, p) => s + p.rating, 0) / shopProducts.length).toFixed(1)}</div>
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
          {shopCategories.map((cat) => {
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
        {filtered.map((product) => (
          <div key={product.id} className="bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-md transition-all hover:-translate-y-0.5 group">
            <div className="h-28 bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center text-4xl relative">
              {product.image}
              {product.originalPrice && (
                <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-medium bg-red-500 text-white">
                  省¥{product.originalPrice - product.price}
                </span>
              )}
              <div className="absolute top-2 left-2 flex gap-1">
                {product.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-white/80 text-foreground/70">{tag}</span>
                ))}
              </div>
            </div>
            <div className="p-3">
              <h4 className="text-sm font-medium text-foreground truncate">{product.name}</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{product.description}</p>
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs text-foreground tabular-nums">{product.rating}</span>
                <span className="text-xs text-muted-foreground">· 已售{product.sold}</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-[#D4A853] tabular-nums">¥{product.price}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">¥{product.originalPrice}</span>
                  )}
                </div>
                <button
                  onClick={() => addToCart(product.id)}
                  className="w-7 h-7 rounded-full bg-[#D4A853] text-white flex items-center justify-center hover:bg-[#C49B48] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
