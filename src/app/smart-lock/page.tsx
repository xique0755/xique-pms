'use client';

import { useState } from 'react';
import { Lock, Key, Shield, Wifi, WifiOff, Clock, User, DoorOpen, Send, RefreshCw, Plus, AlertCircle } from 'lucide-react';

interface SmartLock {
  id: string;
  roomNumber: string;
  floor: string;
  model: string;
  battery: number;
  status: 'online' | 'offline' | 'low_battery' | 'error';
  lastAction: string;
  lastActionTime: string;
}

interface PasswordRecord {
  id: string;
  room: string;
  type: 'check-in' | 'temporary' | 'cleaning';
  password: string;
  issuedTo: string;
  issuedBy: string;
  issuedAt: string;
  expireAt: string;
  status: 'active' | 'expired' | 'revoked';
}

const locks: SmartLock[] = [
  { id: 'L001', roomNumber: '301', floor: '3F', model: 'HK-300Pro', battery: 92, status: 'online', lastAction: '密码开门', lastActionTime: '14:30' },
  { id: 'L002', roomNumber: '302', floor: '3F', model: 'HK-300Pro', battery: 85, status: 'online', lastAction: '密码开门', lastActionTime: '13:15' },
  { id: 'L003', roomNumber: '303', floor: '3F', model: 'HK-300Pro', battery: 45, status: 'low_battery', lastAction: '密码开门', lastActionTime: '11:20' },
  { id: 'L004', roomNumber: '305', floor: '3F', model: 'HK-500Elite', battery: 78, status: 'online', lastAction: '远程开门', lastActionTime: '10:45' },
  { id: 'L005', roomNumber: '501', floor: '5F', model: 'HK-500Elite', battery: 96, status: 'online', lastAction: '密码开门', lastActionTime: '15:02' },
  { id: 'L006', roomNumber: '502', floor: '5F', model: 'HK-500Elite', battery: 0, status: 'offline', lastAction: '设备离线', lastActionTime: '09:30' },
  { id: 'L007', roomNumber: '601', floor: '6F', model: 'HK-300Pro', battery: 67, status: 'online', lastAction: '密码开门', lastActionTime: '14:50' },
  { id: 'L008', roomNumber: '602', floor: '6F', model: 'HK-300Pro', battery: 88, status: 'online', lastAction: '密码开门', lastActionTime: '12:10' },
];

const passwordRecords: PasswordRecord[] = [
  { id: 'P001', room: '301', type: 'check-in', password: '8826#', issuedTo: '张先生（住客）', issuedBy: '李前台', issuedAt: '07-09 14:00', expireAt: '07-11 12:00', status: 'active' },
  { id: 'P002', room: '501', type: 'check-in', password: '5513#', issuedTo: '王女士（住客）', issuedBy: '李前台', issuedAt: '07-09 15:00', expireAt: '07-12 12:00', status: 'active' },
  { id: 'P003', room: '302', type: 'cleaning', password: '7741#', issuedTo: '赵阿姨（保洁）', issuedBy: '张主管', issuedAt: '07-09 09:00', expireAt: '07-09 11:00', status: 'expired' },
  { id: 'P004', room: '303', type: 'temporary', password: '3398#', issuedTo: '工程部维修', issuedBy: '张主管', issuedAt: '07-09 10:30', expireAt: '07-09 12:30', status: 'active' },
  { id: 'P005', room: '601', type: 'check-in', password: '1156#', issuedTo: '陈先生（住客）', issuedBy: '系统自动', issuedAt: '07-09 08:00', expireAt: '07-10 12:00', status: 'active' },
];

export default function SmartLockPage() {
  const [view, setView] = useState<'devices' | 'passwords'>('devices');

  const statusConfig = {
    online: { label: '在线', color: 'bg-emerald-50 text-emerald-700', icon: Wifi },
    offline: { label: '离线', color: 'bg-rose-50 text-rose-700', icon: WifiOff },
    low_battery: { label: '低电量', color: 'bg-amber-50 text-amber-700', icon: AlertCircle },
    error: { label: '故障', color: 'bg-rose-50 text-rose-700', icon: AlertCircle },
  };

  const pwdTypeLabels = { 'check-in': '入住密码', temporary: '临时密码', cleaning: '保洁密码' };
  const pwdStatusColors = { active: 'bg-emerald-50 text-emerald-700', expired: 'bg-slate-50 text-slate-600', revoked: 'bg-rose-50 text-rose-700' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-foreground">智能门锁</h1>
          <p className="text-sm text-muted-foreground mt-0.5">门锁管理、密码下发、远程开门</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" /> 发放临时密码
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: '门锁总数', value: locks.length.toString(), icon: Lock, color: 'text-blue-600 bg-blue-50' },
          { label: '在线', value: locks.filter((l) => l.status === 'online').length.toString(), icon: Wifi, color: 'text-emerald-600 bg-emerald-50' },
          { label: '低电量', value: locks.filter((l) => l.status === 'low_battery').length.toString(), icon: AlertCircle, color: 'text-amber-600 bg-amber-50' },
          { label: '离线/故障', value: locks.filter((l) => l.status === 'offline' || l.status === 'error').length.toString(), icon: WifiOff, color: 'text-rose-600 bg-rose-50' },
        ].map((item) => (
          <div key={item.label} className="bg-card rounded-xl p-4 border border-border/50">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${item.color}`}>
                <item.icon className="h-4 w-4" />
              </div>
            </div>
            <p className="text-2xl font-semibold text-foreground mt-2 tabular-nums">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 rounded-lg p-1 w-fit">
        <button onClick={() => setView('devices')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${view === 'devices' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>
          设备列表
        </button>
        <button onClick={() => setView('passwords')} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${view === 'passwords' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'}`}>
          密码记录
        </button>
      </div>

      {view === 'devices' && (
        <div className="grid grid-cols-2 gap-3">
          {locks.map((lock) => {
            const cfg = statusConfig[lock.status];
            const Icon = cfg.icon;
            return (
              <div key={lock.id} className="bg-card rounded-xl border border-border/50 p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Lock className="h-5 w-5 text-slate-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{lock.roomNumber} 号房</p>
                      <p className="text-xs text-muted-foreground">{lock.model} · {lock.floor}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${cfg.color}`}>
                    <Icon className="h-3 w-3" /> {cfg.label}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <span className={`inline-block w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden`}>
                        <span className={`block h-full rounded-full ${lock.battery > 50 ? 'bg-emerald-500' : lock.battery > 20 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${lock.battery}%` }} />
                      </span>
                      {lock.battery}%
                    </span>
                    <span>{lock.lastAction} {lock.lastActionTime}</span>
                  </div>
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded-md hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors" title="远程开门">
                      <DoorOpen className="h-3.5 w-3.5" />
                    </button>
                    <button className="p-1.5 rounded-md hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors" title="刷新状态">
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === 'passwords' && (
        <div className="bg-card rounded-xl border border-border/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50 bg-muted/30">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">房间</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">类型</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">密码</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">发放给</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">操作人</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">发放时间</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">过期时间</th>
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">状态</th>
                </tr>
              </thead>
              <tbody>
                {passwordRecords.map((pwd) => (
                  <tr key={pwd.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-medium text-foreground">{pwd.room}</td>
                    <td className="px-4 py-3 text-foreground/70">{pwdTypeLabels[pwd.type]}</td>
                    <td className="px-4 py-3 font-mono text-foreground font-medium">{pwd.password}</td>
                    <td className="px-4 py-3 text-foreground/80">{pwd.issuedTo}</td>
                    <td className="px-4 py-3 text-foreground/70">{pwd.issuedBy}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{pwd.issuedAt}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{pwd.expireAt}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${pwdStatusColors[pwd.status]}`}>
                        {pwd.status === 'active' ? '有效' : pwd.status === 'expired' ? '已过期' : '已撤销'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
