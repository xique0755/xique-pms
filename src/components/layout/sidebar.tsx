'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  DoorOpen,
  CalendarCheck,
  Sparkles,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogIn,
  BarChart3,
  SprayCan,
  Wallet,
  Moon,
  Globe,
  Package,
  Megaphone,
  Presentation,
  ChevronDown,
  TrendingUp,
  Building2,
  UtensilsCrossed,
  Lock,
  MessageSquare,
  Share2,
  Ticket,
  Smartphone,
  Monitor,
  Crown,
  Gift,
  ShoppingBag,
  Store,
  FileCheck,
  Layers,
  BrainCircuit,
  ArrowLeftRight,
  FileText,
  Radio,
  MessageCircleMore,
  UserCog,
  Share,
  Grid3X3,
  Coffee,
  Home,
  UserCheck,
  Star,
  Radar,
  Tag,
  BookOpen,
  Globe2,
  Zap,
  QrCode,
  Code2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: '核心运营',
    items: [
      { href: '/', label: '运营总览', icon: LayoutDashboard },
      { href: '/rooms', label: '房态管理', icon: DoorOpen },
      { href: '/room-availability', label: '房情表', icon: Grid3X3 },
      { href: '/room-share', label: '房态分享', icon: Share },
      { href: '/reservations', label: '预订管理', icon: CalendarCheck },
      { href: '/central-reservation', label: '中央预订', icon: BookOpen },
      { href: '/check-in', label: '入住/退房', icon: LogIn },
      { href: '/shift-handover', label: '前台交接班', icon: ArrowLeftRight },
      { href: '/whole-building', label: '包栋管理', icon: Home },
    ],
  },
  {
    title: '宾客服务',
    items: [
      { href: '/guests', label: '宾客中心', icon: Users },
      { href: '/member-center', label: '会员中心', icon: Crown },
      { href: '/housekeeping', label: '管家服务', icon: SprayCan },
      { href: '/butler', label: '管家分配', icon: UserCheck },
      { href: '/food-beverage', label: '餐饮管理', icon: UtensilsCrossed },
      { href: '/breakfast', label: '早餐管理', icon: Coffee },
    ],
  },
  {
    title: '财务数据',
    items: [
      { href: '/finance', label: '财务收银', icon: Wallet },
      { href: '/invoice', label: '发票管理', icon: FileText },
      { href: '/reports', label: '报表中心', icon: BarChart3 },
      { href: '/reconciliation', label: '自动对账', icon: FileCheck },
      { href: '/night-audit', label: '日结/夜审', icon: Moon },
      { href: '/data-screen', label: '数据大屏', icon: Monitor },
      { href: '/data-radar', label: '数据雷达', icon: Radar },
    ],
  },
  {
    title: '渠道营销',
    items: [
      { href: '/omni-channel', label: '全渠道管理', icon: Layers },
      { href: '/ota', label: 'OTA渠道', icon: Globe },
      { href: '/ota-connect', label: 'OTA直连', icon: Globe2 },
      { href: '/direct-channel', label: '直销渠道', icon: Smartphone },
      { href: '/mini-program', label: '小程序预订', icon: Store },
      { href: '/douyin', label: '抖音直连', icon: Radio },
      { href: '/xiaohongshu', label: '小红书直连', icon: Star },
      { href: '/revenue', label: '收益管理', icon: TrendingUp },
      { href: '/marketing', label: '营销管理', icon: Megaphone },
      { href: '/distribution', label: '分销系统', icon: Share2 },
      { href: '/live-code', label: '活码获客', icon: QrCode },
    ],
  },
  {
    title: '商城',
    items: [
      { href: '/points-mall', label: '积分商城', icon: Gift },
      { href: '/hotel-shop', label: '酒店商城', icon: ShoppingBag },
      { href: '/pre-sale', label: '预售券', icon: Tag },
    ],
  },
  {
    title: '客户资源',
    items: [
      { href: '/corporate', label: '企业客户', icon: Building2 },
      { href: '/tickets', label: '门票娱乐', icon: Ticket },
      { href: '/inventory', label: '库存管理', icon: Package },
      { href: '/meeting-room', label: '会议室', icon: Presentation },
    ],
  },
  {
    title: '智能硬件',
    items: [
      { href: '/smart-lock', label: '智能门锁', icon: Lock },
      { href: '/charging', label: '智能充电桩', icon: Zap },
      { href: '/message-center', label: '消息中心', icon: MessageSquare },
      { href: '/im-messages', label: 'IM消息聚合', icon: MessageCircleMore },
    ],
  },
  {
    title: 'AI 产品矩阵',
    items: [
      { href: '/ai-master', label: 'AI 满房大师', icon: BrainCircuit },
      { href: '/ai-assistant', label: 'AI 助手', icon: Sparkles },
      { href: '/ai-review', label: 'AI 智能评价', icon: Star },
      { href: '/ai-live', label: 'AI 直播/数字人', icon: Radio },
      { href: '/scrm', label: '企微 SCRM', icon: UserCog },
      { href: '/group-site', label: '集团微官网', icon: Globe2 },
      { href: '/price-board', label: '电子房价牌', icon: Tag },
      { href: '/open-platform', label: '开放平台', icon: Code2 },
      { href: '/settings', label: '系统设置', icon: Settings },
    ],
  },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    navGroups.forEach((g) => { initial[g.title] = true; });
    return initial;
  });

  const toggleGroup = (title: string) => {
    setExpandedGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <aside
      className={cn(
        'flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border/30 transition-all duration-300 ease-out h-screen sticky top-0',
        collapsed ? 'w-[60px]' : 'w-[240px]'
      )}
    >
      {/* Brand */}
      <div className="flex h-[60px] items-center gap-2.5 px-4 border-b border-sidebar-border/30 shrink-0">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/70 text-sidebar-accent font-bold text-sm shadow-sm">
          喜
        </div>
        {!collapsed && (
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold tracking-wide text-sidebar-primary truncate">喜雀 AIPMS</span>
            <span className="text-[10px] text-sidebar-foreground/40 tracking-wider">智能酒店管理系统</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2 scrollbar-thin">
        {navGroups.map((group) => (
          <div key={group.title} className="mb-1">
            {!collapsed && (
              <button
                onClick={() => toggleGroup(group.title)}
                className="flex w-full items-center justify-between px-2 py-1.5 text-[10px] font-medium uppercase tracking-wider text-sidebar-foreground/40 hover:text-sidebar-foreground/60 transition-colors"
              >
                {group.title}
                <ChevronDown
                  className={cn(
                    'h-3 w-3 transition-transform duration-200',
                    expandedGroups[group.title] && 'rotate-180'
                  )}
                />
              </button>
            )}
            {(collapsed || expandedGroups[group.title]) && (
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] transition-all duration-200 ease-out group relative',
                        isActive
                          ? 'bg-sidebar-accent/10 text-sidebar-primary font-medium'
                          : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/5 hover:text-sidebar-foreground'
                      )}
                      title={collapsed ? item.label : undefined}
                    >
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[3px] rounded-r-full bg-primary" />
                      )}
                      <Icon className={cn('h-4 w-4 shrink-0', isActive && 'text-primary')} />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Super Admin Link */}
      {!collapsed && (
        <div className="px-3 pb-2">
          <Link
            href="/super-admin"
            className="flex items-center gap-2 rounded-lg border border-brand-gold/20 bg-brand-gold/5 px-3 py-2 text-xs text-brand-gold hover:bg-brand-gold/10 transition-all"
          >
            <Crown className="h-3.5 w-3.5" />
            <span>超级管理后台</span>
          </Link>
        </div>
      )}

      {/* Collapse Toggle */}
      <div className="flex h-10 items-center justify-center border-t border-sidebar-border/30 shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex h-7 w-7 items-center justify-center rounded-md text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/10 transition-colors"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>
    </aside>
  );
}
