'use client';

import { Bell, Menu, Search, User } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  return (
    <header
      className="h-14 md:h-16 flex items-center justify-between px-4 md:px-6 shrink-0 sticky top-0 z-10"
      style={{
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      <div className="flex items-center gap-3 flex-1 max-w-md">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 rounded-lg transition-colors -ml-2"
          style={{ background: 'rgba(0, 0, 0, 0.04)' }}
        >
          <Menu className="w-5 h-5" style={{ color: '#6B7280' }} />
        </button>
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: '#9CA3AF' }} />
          <input
            type="text"
            placeholder="搜索功能、预订、宾客..."
            className="w-full pl-9 pr-4 py-2 rounded-lg text-sm transition-all focus:outline-none"
            style={{
              background: 'rgba(0, 0, 0, 0.03)',
              border: '1px solid rgba(0, 0, 0, 0.06)',
              color: '#1A1F2E',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212, 168, 83, 0.4)';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212, 168, 83, 0.1)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.06)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg transition-colors" style={{ background: 'transparent' }}>
          <Bell className="w-[18px] h-[18px]" style={{ color: '#6B7280' }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: '#EF4444', boxShadow: '0 0 4px rgba(239, 68, 68, 0.5)' }} />
        </button>
        <div className="flex items-center gap-2.5 pl-4" style={{ borderLeft: '1px solid rgba(0, 0, 0, 0.08)' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #D4A853 0%, #E8C87A 100%)', boxShadow: '0 2px 8px rgba(212, 168, 83, 0.3)' }}>
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-tight" style={{ color: '#1A1F2E' }}>前台管理员</span>
            <span className="text-[11px] leading-tight" style={{ color: '#9CA3AF' }}>喜雀酒店 · 旗舰店</span>
          </div>
        </div>
      </div>
    </header>
  );
}
