'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Building2, Plus, Search, Filter, RefreshCw, ChevronRight,
  CheckCircle2, Clock, AlertCircle, FileText, X, Upload,
  Globe, Lock, CreditCard, Shield, Radio, Star, BookOpen,
  Users, Zap, BrainCircuit, MessageSquare, TrendingUp,
  Phone, Mail, MapPin, Calendar, ArrowRight, Eye,
  ChevronDown, Check, Circle, Hotel,
} from 'lucide-react';

// --- Types ---
type OnboardingStatus = 'pending' | 'docs_collecting' | 'docs_review' | 'initializing' | 'channel_connecting' | 'training' | 'trial' | 'completed';

interface HotelApplication {
  id: string;
  hotelName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  province: string;
  city: string;
  address: string;
  roomCount: number;
  roomTypes: string[];
  starLevel: string;
  brand?: string;
  status: OnboardingStatus;
  createdAt: string;
  updatedAt: string;
  docs: Record<string, boolean>;
  channels: Record<string, boolean>;
  aiFeatures: string[];
  package: string;
  progress: { step: string; label: string; done: boolean; time?: string; note?: string }[];
  adminAccount?: { username: string; password: string; role: string };
}

interface StepDef {
  key: OnboardingStatus;
  label: string;
  desc: string;
}

// --- Constants ---
const STATUS_CONFIG: Record<OnboardingStatus, { label: string; color: string; bg: string; icon: React.ComponentType<{ className?: string; size?: number }> }> = {
  pending: { label: '待提交', color: 'text-gray-400', bg: 'bg-gray-500/10', icon: Clock },
  docs_collecting: { label: '资料收集', color: 'text-blue-400', bg: 'bg-blue-500/10', icon: FileText },
  docs_review: { label: '资料审核', color: 'text-amber-400', bg: 'bg-amber-500/10', icon: Eye },
  initializing: { label: '系统初始化', color: 'text-purple-400', bg: 'bg-purple-500/10', icon: Zap },
  channel_connecting: { label: '渠道对接', color: 'text-cyan-400', bg: 'bg-cyan-500/10', icon: Globe },
  training: { label: '培训上线', color: 'text-indigo-400', bg: 'bg-indigo-500/10', icon: Users },
  trial: { label: '试运行', color: 'text-emerald-400', bg: 'bg-emerald-500/10', icon: CheckCircle2 },
  completed: { label: '已开通', color: 'text-green-400', bg: 'bg-green-500/10', icon: CheckCircle2 },
};

const DOC_LIST = [
  { key: 'businessLicense', label: '营业执照', required: true },
  { key: 'specialPermit', label: '特种行业许可证', required: true },
  { key: 'hygieneLicense', label: '卫生许可证', required: true },
  { key: 'legalIdCard', label: '法人身份证', required: true },
  { key: 'bankInfo', label: '对公银行信息', required: true },
];

const CHANNEL_LIST = [
  { key: 'ctrip', label: '携程', icon: Globe },
  { key: 'meituan', label: '美团', icon: Globe },
  { key: 'fliggy', label: '飞猪', icon: Globe },
  { key: 'douyin', label: '抖音', icon: Radio },
  { key: 'xiaohongshu', label: '小红书', icon: Star },
  { key: 'directBooking', label: '直销渠道', icon: BookOpen },
  { key: 'smartLock', label: '智能门锁', icon: Lock },
  { key: 'payment', label: '支付通道', icon: CreditCard },
  { key: 'police', label: '公安系统', icon: Shield },
];

const AI_FEATURE_LIST = [
  { key: 'ai-workbench', label: 'AI 工作台', icon: BrainCircuit },
  { key: 'ai-assistant', label: 'AI 助手', icon: MessageSquare },
  { key: 'ai-review', label: 'AI 智能评价', icon: Star },
  { key: 'ai-pricing', label: '智能定价', icon: TrendingUp },
  { key: 'ai-xiaohongshu', label: '小红书运营', icon: BookOpen },
  { key: 'ai-live', label: 'AI 直播', icon: Radio },
  { key: 'ai-forecast', label: '营收预测', icon: TrendingUp },
  { key: 'ai-digital-human', label: '数字人', icon: Users },
];

const PACKAGE_OPTIONS = [
  { id: 'trial', name: '体验版', price: '免费', credits: '1,000算力值' },
  { id: 'basic', name: '基础版', price: '¥2,999/年', credits: '5,000算力值/月' },
  { id: 'pro', name: '专业版', price: '¥6,999/年', credits: '15,000算力值/月' },
  { id: 'premium', name: '旗舰版', price: '¥12,999/年', credits: '35,000算力值/月' },
];

// --- Components ---
function StatusBadge({ status }: { status: OnboardingStatus }) {
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${config.color} ${config.bg}`}>
      <Icon size={12} />
      {config.label}
    </span>
  );
}

function StatsCard({ icon: Icon, label, value, color, sub }: {
  icon: React.ComponentType<{ className?: string; size?: number }>;
  label: string; value: string | number; color: string; sub?: string;
}) {
  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[var(--text-secondary)]">{label}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          {sub && <p className="text-xs text-[var(--text-secondary)] mt-1">{sub}</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

// Application Form Modal
function ApplicationFormModal({ onClose, onSuccess }: {
  onClose: () => void;
  onSuccess: (app: HotelApplication) => void;
}) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    hotelName: '', contactName: '', contactPhone: '', contactEmail: '',
    province: '', city: '', address: '', roomCount: 0, starLevel: '', brand: '',
    roomTypes: '', package: 'basic',
    aiFeatures: [] as string[],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/hotel-onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create',
          ...form,
          roomTypes: form.roomTypes.split(/[,，\n]/).map(s => s.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (data.success) {
        onSuccess(data.data);
      }
    } catch (error) {
      console.error('创建失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const steps = ['基本信息', '房型配置', '功能选择'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card rounded-2xl p-6 w-full max-w-2xl mx-4 border border-white/10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">新增酒店开通申请</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">
            <X size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                i <= step ? 'bg-blue-500 text-white' : 'bg-white/10 text-[var(--text-secondary)]'
              }`}>
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-sm ${i <= step ? 'text-white' : 'text-[var(--text-secondary)]'}`}>{s}</span>
              {i < steps.length - 1 && <ChevronRight size={14} className="text-[var(--text-secondary)] mx-1" />}
            </div>
          ))}
        </div>

        {/* Step 0: Basic Info */}
        {step === 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">酒店名称 *</label>
                <input
                  type="text" value={form.hotelName}
                  onChange={e => setForm({ ...form, hotelName: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                  placeholder="如：杭州西湖悦酒店"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">品牌/集团</label>
                <input
                  type="text" value={form.brand}
                  onChange={e => setForm({ ...form, brand: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                  placeholder="如：悦酒店集团"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">联系人 *</label>
                <input
                  type="text" value={form.contactName}
                  onChange={e => setForm({ ...form, contactName: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                  placeholder="姓名"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">联系电话 *</label>
                <input
                  type="text" value={form.contactPhone}
                  onChange={e => setForm({ ...form, contactPhone: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                  placeholder="手机号"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-[var(--text-secondary)] mb-1 block">邮箱</label>
              <input
                type="email" value={form.contactEmail}
                onChange={e => setForm({ ...form, contactEmail: e.target.value })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                placeholder="email@example.com"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">省份</label>
                <input
                  type="text" value={form.province}
                  onChange={e => setForm({ ...form, province: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                  placeholder="浙江"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">城市</label>
                <input
                  type="text" value={form.city}
                  onChange={e => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                  placeholder="杭州"
                />
              </div>
              <div>
                <label className="text-sm text-[var(--text-secondary)] mb-1 block">星级/类型</label>
                <select
                  value={form.starLevel}
                  onChange={e => setForm({ ...form, starLevel: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500/50"
                >
                  <option value="" className="bg-gray-900">请选择</option>
                  <option value="五星" className="bg-gray-900">五星级</option>
                  <option value="四星" className="bg-gray-900">四星级</option>
                  <option value="三星" className="bg-gray-900">三星级</option>
                  <option value="精品" className="bg-gray-900">精品酒店</option>
                  <option value="民宿" className="bg-gray-900">民宿</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm text-[var(--text-secondary)] mb-1 block">详细地址</label>
              <input
                type="text" value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                placeholder="详细地址"
              />
            </div>
          </div>
        )}

        {/* Step 1: Room Config */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-[var(--text-secondary)] mb-1 block">房间总数</label>
              <input
                type="number" value={form.roomCount || ''}
                onChange={e => setForm({ ...form, roomCount: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50"
                placeholder="如：120"
              />
            </div>
            <div>
              <label className="text-sm text-[var(--text-secondary)] mb-1 block">房型列表（每行一个）</label>
              <textarea
                value={form.roomTypes}
                onChange={e => setForm({ ...form, roomTypes: e.target.value })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50 h-32 resize-none"
                placeholder={"标准大床房\n豪华大床房\n山景套房\n总统套房"}
              />
            </div>
            <div>
              <label className="text-sm text-[var(--text-secondary)] mb-1 block">软件套餐</label>
              <div className="grid grid-cols-2 gap-3">
                {PACKAGE_OPTIONS.map(pkg => (
                  <button
                    key={pkg.id}
                    onClick={() => setForm({ ...form, package: pkg.id })}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      form.package === pkg.id
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                    }`}
                  >
                    <p className="text-sm font-medium text-white">{pkg.name}</p>
                    <p className="text-xs text-[#D4A853] mt-1">{pkg.price}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{pkg.credits}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: AI Features */}
        {step === 2 && (
          <div className="space-y-4">
            <p className="text-sm text-[var(--text-secondary)]">选择酒店需要开通的 AI 功能：</p>
            <div className="grid grid-cols-2 gap-3">
              {AI_FEATURE_LIST.map(feat => {
                const selected = form.aiFeatures.includes(feat.key);
                const Icon = feat.icon;
                return (
                  <button
                    key={feat.key}
                    onClick={() => {
                      setForm({
                        ...form,
                        aiFeatures: selected
                          ? form.aiFeatures.filter(f => f !== feat.key)
                          : [...form.aiFeatures, feat.key],
                      });
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      selected
                        ? 'border-blue-500 bg-blue-500/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      selected ? 'bg-blue-500/20' : 'bg-white/5'
                    }`}>
                      <Icon size={16} className={selected ? 'text-blue-400' : 'text-[var(--text-secondary)]'} />
                    </div>
                    <span className="text-sm text-white">{feat.label}</span>
                    {selected && <Check size={14} className="text-blue-400 ml-auto" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
          <Button
            variant="ghost"
            onClick={() => step > 0 ? setStep(step - 1) : onClose()}
            className="text-[var(--text-secondary)]"
          >
            {step > 0 ? '上一步' : '取消'}
          </Button>
          {step < 2 ? (
            <Button
              onClick={() => setStep(step + 1)}
              className="bg-gradient-to-r from-blue-500 to-[#D4A853] text-white"
            >
              下一步 <ChevronRight size={14} className="ml-1" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={loading || !form.hotelName || !form.contactName}
              className="bg-gradient-to-r from-blue-500 to-[#D4A853] text-white disabled:opacity-50"
            >
              {loading ? '提交中...' : '提交申请'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// Detail Modal
function DetailModal({ app, onClose, onStatusChange }: {
  app: HotelApplication;
  onClose: () => void;
  onStatusChange: () => void;
}) {
  const [showAdvance, setShowAdvance] = useState(false);
  const nextStep = app.progress.find(p => !p.done);
  const currentStepIdx = app.progress.findIndex(p => !p.done);

  const handleAdvance = async () => {
    if (!nextStep) return;
    try {
      await fetch('/api/hotel-onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'updateStatus', id: app.id, status: nextStep.step }),
      });
      onStatusChange();
    } catch (error) {
      console.error('推进失败:', error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="glass-card rounded-2xl p-6 w-full max-w-3xl mx-4 border border-white/10 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white">{app.hotelName}</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1">{app.id} | {app.starLevel} | {app.roomCount}间房</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={app.status} />
            <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg">
              <X size={18} className="text-[var(--text-secondary)]" />
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="flex items-center gap-2 p-3 bg-white/5 rounded-lg">
            <Users size={14} className="text-blue-400" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">联系人</p>
              <p className="text-sm text-white">{app.contactName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-white/5 rounded-lg">
            <Phone size={14} className="text-green-400" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">电话</p>
              <p className="text-sm text-white">{app.contactPhone}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-3 bg-white/5 rounded-lg">
            <MapPin size={14} className="text-amber-400" />
            <div>
              <p className="text-xs text-[var(--text-secondary)]">地址</p>
              <p className="text-sm text-white truncate">{app.city} {app.address ? `- ${app.address}` : ''}</p>
            </div>
          </div>
        </div>

        {/* Progress Timeline */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-white mb-4">开通进度</h4>
          <div className="relative">
            {app.progress.map((p, i) => {
              const isCurrent = !p.done && (i === 0 || app.progress[i - 1].done);
              return (
                <div key={p.step} className="flex items-start gap-4 mb-4 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      p.done ? 'bg-emerald-500/20' : isCurrent ? 'bg-blue-500/20 ring-2 ring-blue-500/50' : 'bg-white/5'
                    }`}>
                      {p.done ? (
                        <Check size={14} className="text-emerald-400" />
                      ) : (
                        <Circle size={14} className={isCurrent ? 'text-blue-400' : 'text-[var(--text-secondary)]'} />
                      )}
                    </div>
                    {i < app.progress.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 ${p.done ? 'bg-emerald-500/30' : 'bg-white/10'}`} />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-medium ${p.done ? 'text-white' : isCurrent ? 'text-blue-400' : 'text-[var(--text-secondary)]'}`}>
                        {p.label}
                      </span>
                      {p.time && (
                        <span className="text-xs text-[var(--text-secondary)]">{p.time}</span>
                      )}
                    </div>
                    {p.note && (
                      <p className="text-xs text-[var(--text-secondary)] mt-1 bg-white/5 px-2 py-1 rounded">{p.note}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Docs Status */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-white mb-3">资质文件</h4>
          <div className="flex flex-wrap gap-2">
            {DOC_LIST.map(doc => (
              <span key={doc.key} className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs ${
                app.docs[doc.key]
                  ? 'bg-emerald-500/10 text-emerald-400'
                  : 'bg-red-500/10 text-red-400'
              }`}>
                {app.docs[doc.key] ? <Check size={12} /> : <AlertCircle size={12} />}
                {doc.label} {doc.required && '*'}
              </span>
            ))}
          </div>
        </div>

        {/* Channels */}
        {Object.keys(app.channels).length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-white mb-3">渠道对接</h4>
            <div className="flex flex-wrap gap-2">
              {CHANNEL_LIST.filter(ch => app.channels[ch.key] !== undefined).map(ch => (
                <span key={ch.key} className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs ${
                  app.channels[ch.key]
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-amber-500/10 text-amber-400'
                }`}>
                  {app.channels[ch.key] ? <Check size={12} /> : <Clock size={12} />}
                  {ch.label}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Admin Account */}
        {app.adminAccount && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-white mb-3">管理员账号</h4>
            <div className="p-3 bg-white/5 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">用户名</p>
                  <p className="text-white font-mono">{app.adminAccount.username}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">初始密码</p>
                  <p className="text-white font-mono">{app.adminAccount.password}</p>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-secondary)]">角色</p>
                  <p className="text-white">{app.adminAccount.role}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Advance Button */}
        {nextStep && app.status !== 'completed' && (
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div className="text-sm text-[var(--text-secondary)]">
              下一步: <span className="text-blue-400">{nextStep.label}</span>
            </div>
            <Button
              onClick={handleAdvance}
              className="bg-gradient-to-r from-blue-500 to-[#D4A853] text-white"
            >
              推进到 {nextStep.label} <ArrowRight size={14} className="ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main Page ---
export default function HotelOnboardingPage() {
  const [applications, setApplications] = useState<HotelApplication[]>([]);
  const [stats, setStats] = useState<{ total: number; completed: number; inProgress: number; pending: number; statusCounts: Record<string, number> } | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [selectedApp, setSelectedApp] = useState<HotelApplication | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');

  const fetchData = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.set('status', statusFilter);
      if (searchQuery) params.set('search', searchQuery);

      const [appsRes, statsRes] = await Promise.all([
        fetch(`/api/hotel-onboarding?${params}`),
        fetch('/api/hotel-onboarding?action=stats'),
      ]);

      const appsData = await appsRes.json();
      const statsData = await statsRes.json();

      if (appsData.success) setApplications(appsData.data);
      if (statsData.success) setStats(statsData.data);
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">酒店开通管理</h1>
          <p className="text-[var(--text-secondary)] mt-1">管理新酒店入驻申请、资料审核、系统初始化与渠道对接</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={fetchData}>
            <RefreshCw size={14} className="mr-2" />
            刷新
          </Button>
          <Button
            size="sm"
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-blue-500 to-[#D4A853] text-white"
          >
            <Plus size={14} className="mr-2" />
            新增申请
          </Button>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatsCard icon={Building2} label="总申请" value={stats.total} color="text-blue-400" sub={`${stats.pending} 待处理`} />
          <StatsCard icon={Clock} label="进行中" value={stats.inProgress} color="text-amber-400" sub="资料审核~试运行" />
          <StatsCard icon={CheckCircle2} label="已开通" value={stats.completed} color="text-emerald-400" sub="正式运营" />
          <StatsCard icon={TrendingUp} label="本月新增" value={stats.total} color="text-purple-400" sub="持续拓展中" />
        </div>
      )}

      {/* Filters & View Toggle */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
            <input
              type="text"
              placeholder="搜索酒店名/联系人/编号..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-blue-500/50 w-64"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500/50"
          >
            <option value="" className="bg-gray-900">全部状态</option>
            {Object.entries(STATUS_CONFIG).map(([key, config]) => (
              <option key={key} value={key} className="bg-gray-900">{config.label}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1 p-1 bg-white/5 rounded-lg">
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1.5 rounded-md text-sm ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-[var(--text-secondary)]'}`}
          >
            列表
          </button>
          <button
            onClick={() => setViewMode('kanban')}
            className={`px-3 py-1.5 rounded-md text-sm ${viewMode === 'kanban' ? 'bg-white/10 text-white' : 'text-[var(--text-secondary)]'}`}
          >
            看板
          </button>
        </div>
      </div>

      {/* List View */}
      {viewMode === 'list' && (
        <div className="glass-card rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-white/[0.03]">
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">酒店</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">联系人</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">城市</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">房间数</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">套餐</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">状态</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">更新时间</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">操作</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id} className="border-t border-white/5 hover:bg-white/[0.02] cursor-pointer" onClick={() => setSelectedApp(app)}>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-white">{app.hotelName}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{app.id}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{app.contactName}</td>
                  <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{app.city}</td>
                  <td className="px-4 py-3 text-sm text-white">{app.roomCount}</td>
                  <td className="px-4 py-3">
                    <span className="text-xs px-2 py-0.5 rounded bg-[#D4A853]/10 text-[#D4A853]">
                      {PACKAGE_OPTIONS.find(p => p.id === app.package)?.name || app.package}
                    </span>
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={app.status} /></td>
                  <td className="px-4 py-3 text-sm text-[var(--text-secondary)]">{app.updatedAt}</td>
                  <td className="px-4 py-3">
                    <Button size="sm" variant="ghost" onClick={e => { e.stopPropagation(); setSelectedApp(app); }}>
                      详情 <ChevronRight size={14} className="ml-1" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Kanban View */}
      {viewMode === 'kanban' && (
        <div className="flex gap-3 overflow-x-auto pb-4">
          {Object.entries(STATUS_CONFIG).map(([statusKey, config]) => {
            const apps = applications.filter(a => a.status === statusKey);
            const Icon = config.icon;
            return (
              <div key={statusKey} className="min-w-[240px] flex-shrink-0">
                <div className={`flex items-center gap-2 px-3 py-2 rounded-t-xl ${config.bg}`}>
                  <Icon size={14} className={config.color} />
                  <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
                  <span className="text-xs text-[var(--text-secondary)] ml-auto">{apps.length}</span>
                </div>
                <div className="space-y-2 mt-2">
                  {apps.map(app => (
                    <div
                      key={app.id}
                      onClick={() => setSelectedApp(app)}
                      className="glass-card rounded-xl p-3 cursor-pointer hover:border-white/20 transition-colors"
                    >
                      <p className="text-sm font-medium text-white truncate">{app.hotelName}</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-1">{app.city} | {app.roomCount}间</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-[var(--text-secondary)]">{app.contactName}</span>
                        <span className="text-xs px-1.5 py-0.5 rounded bg-[#D4A853]/10 text-[#D4A853]">
                          {PACKAGE_OPTIONS.find(p => p.id === app.package)?.name}
                        </span>
                      </div>
                    </div>
                  ))}
                  {apps.length === 0 && (
                    <div className="text-center py-8 text-xs text-[var(--text-secondary)]">暂无</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showForm && (
        <ApplicationFormModal
          onClose={() => setShowForm(false)}
          onSuccess={(app) => {
            setShowForm(false);
            setSelectedApp(app);
            fetchData();
          }}
        />
      )}
      {selectedApp && (
        <DetailModal
          app={selectedApp}
          onClose={() => setSelectedApp(null)}
          onStatusChange={() => {
            fetchData();
            // Refresh selected app
            fetch(`/api/hotel-onboarding?id=${selectedApp.id}`)
              .then(r => r.json())
              .then(d => { if (d.success) setSelectedApp(d.data); });
          }}
        />
      )}
    </div>
  );
}
