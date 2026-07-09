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
      { href: '/reservations', label: '预订管理', icon: CalendarCheck },
      { href: '/check-in', label: '入住/退房', icon: LogIn },
    ],
  },
  {
    title: '宾客服务',
    items: [
      { href: '/guests', label: '宾客中心', icon: Users },
      { href: '/housekeeping', label: '管家服务', icon: SprayCan },
    ],
  },
  {
    title: '财务数据',
    items: [
      { href: '/finance', label: '财务收银', icon: Wallet },
      { href: '/reports', label: '报表中心', icon: BarChart3 },
      { href: '/night-audit', label: '日结/夜审', icon: Moon },
    ],
  },
  {
    title: '渠道营销',
    items: [
      { href: '/ota', label: 'OTA渠道', icon: Globe },
      { href: '/marketing', label: '营销管理', icon: Megaphone },
    ],
  },
  {
    title: '资源管理',
    items: [
      { href: '/inventory', label: '库存管理', icon: Package },
      { href: '/meeting-room', label: '会议室', icon: Presentation },
    ],
  },
  {
    title: '智能',
    items: [
      { href: '/ai-assistant', label: 'AI 助手', icon: Sparkles },
    ],
  },
];

export function Sidebar() {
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
        'flex flex-col h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 ease-out',
        collapsed ? 'w-[68px]' : 'w-[240px]'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 border-b border-sidebar-border shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#B8860B] flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-sm">喜</span>
        </div>
        {!collapsed && (
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-white tracking-wide truncate">喜雀 AIPMS</span>
            <span className="text-[10px] text-sidebar-foreground/50 truncate">智能酒店管理系统</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-2 px-3 overflow-y-auto scrollbar-thin">
        {navGroups.map((group) => {
          const isExpanded = expandedGroups[group.title] !== false;
          return (
            <div key={group.title} className="mb-1">
              {!collapsed && (
                <button
                  onClick={() => toggleGroup(group.title)}
                  className="flex items-center justify-between w-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-sidebar-foreground/40 hover:text-sidebar-foreground/60 transition-colors"
                >
                  <span>{group.title}</span>
                  <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', !isExpanded && '-rotate-90')} />
                </button>
              )}
              {(isExpanded || collapsed) && (
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group relative',
                          isActive
                            ? 'bg-sidebar-accent text-white font-medium'
                            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white'
                        )}
                      >
                        {isActive && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-[#D4A853]" />
                        )}
                        <item.icon className={cn('w-[18px] h-[18px] shrink-0', isActive && 'text-[#D4A853]')} />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-sidebar-border px-3 py-3 space-y-1">
        <Link
          href="/settings"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200',
            pathname === '/settings'
              ? 'bg-sidebar-accent text-white font-medium'
              : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white'
          )}
        >
          <Settings className={cn('w-[18px] h-[18px] shrink-0', pathname === '/settings' && 'text-[#D4A853]')} />
          {!collapsed && <span className="truncate">系统设置</span>}
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/50 hover:bg-sidebar-accent/50 hover:text-white transition-all duration-200 w-full"
        >
          {collapsed ? (
            <ChevronRight className="w-[18px] h-[18px] shrink-0" />
          ) : (
            <>
              <ChevronLeft className="w-[18px] h-[18px] shrink-0" />
              <span className="truncate">收起菜单</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
