'use client';

import { useEffect, useState } from 'react';
import { Settings as SettingsIcon, Building2, Bell, Shield, Palette } from 'lucide-react';

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">系统设置</h1>
        <p className="text-sm text-muted-foreground mt-1">配置酒店基本信息与系统参数</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hotel Info */}
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#D4A853]" />
            <h2 className="text-base font-semibold text-foreground">酒店信息</h2>
          </div>
          <div className="space-y-3">
            <SettingField label="酒店名称" value="喜雀酒店 · 旗舰店" />
            <SettingField label="地址" value="上海市浦东新区陆家嘴环路1000号" />
            <SettingField label="联系电话" value="021-8888-6666" />
            <SettingField label="星级" value="五星级" />
            <SettingField label="总房间数" value="80 间" />
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#D4A853]" />
            <h2 className="text-base font-semibold text-foreground">通知设置</h2>
          </div>
          <div className="space-y-3">
            <ToggleSetting label="新预订通知" description="收到新预订时发送通知" defaultChecked />
            <ToggleSetting label="入住提醒" description="宾客预计到达前30分钟提醒" defaultChecked />
            <ToggleSetting label="退房提醒" description="宾客退房日早晨提醒" defaultChecked />
            <ToggleSetting label="房态变更通知" description="房间状态变化时通知" />
          </div>
        </div>

        {/* Security */}
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#D4A853]" />
            <h2 className="text-base font-semibold text-foreground">安全设置</h2>
          </div>
          <div className="space-y-3">
            <ToggleSetting label="双重认证" description="登录时需要额外验证" defaultChecked />
            <ToggleSetting label="操作日志" description="记录所有关键操作" defaultChecked />
            <ToggleSetting label="自动锁屏" description="15分钟无操作自动锁定" defaultChecked />
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-card rounded-xl border border-border p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#D4A853]" />
            <h2 className="text-base font-semibold text-foreground">外观设置</h2>
          </div>
          <div className="space-y-3">
            <SettingField label="主题" value="浅色模式" />
            <SettingField label="语言" value="简体中文" />
            <SettingField label="时区" value="Asia/Shanghai (UTC+8)" />
            <SettingField label="日期格式" value="YYYY-MM-DD" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingField({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

function ToggleSetting({ label, description, defaultChecked = false }: { label: string; description: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-2 border-b border-border/50">
      <div>
        <div className="text-sm font-medium text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <button
        onClick={() => setChecked(!checked)}
        className={`relative w-10 h-5.5 rounded-full transition-colors duration-200 ${checked ? 'bg-[#D4A853]' : 'bg-gray-300'}`}
      >
        <div
          className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0.5'}`}
        />
      </button>
    </div>
  );
}
