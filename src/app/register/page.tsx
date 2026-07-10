'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Building2, ArrowRight, Check, Star, Crown, Gem, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const plans = [
  { id: 'free', name: '免费版', price: '0', icon: Zap, color: '#6B7280' },
  { id: 'basic', name: '基础版', price: '2,980/年', icon: Star, color: '#3B82F6' },
  { id: 'pro', name: '专业版', price: '6,980/年', icon: Crown, color: '#D4A853', popular: true },
  { id: 'premium', name: '旗舰版', price: '12,980/年', icon: Gem, color: '#8B5CF6' },
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState('free');
  const [formData, setFormData] = useState({
    hotelName: '',
    city: '',
    contactName: '',
    phone: '',
    email: '',
    roomCount: '',
    password: '',
    confirmPassword: '',
  });
  const [agreed, setAgreed] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Simulate registration
    alert('注册成功！正在跳转到登录页面...');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#060a14] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#D4A853]/10 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/landing" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#D4A853] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">喜雀AIPMS</h1>
              <p className="text-[10px] text-white/40">智能酒店管理系统</p>
            </div>
          </Link>
          <Link href="/login">
            <Button variant="ghost" className="text-white/70 hover:text-white">
              已有账号？立即登录
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {[
              { num: 1, label: '选择套餐' },
              { num: 2, label: '填写信息' },
              { num: 3, label: '完成注册' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step >= s.num
                        ? 'bg-gradient-to-r from-[#1E40AF] to-[#D4A853] text-white'
                        : 'bg-white/10 text-white/40'
                    }`}
                  >
                    {step > s.num ? <Check className="w-4 h-4" /> : s.num}
                  </div>
                  <span className={`text-sm ${step >= s.num ? 'text-white' : 'text-white/40'}`}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && <div className="w-16 h-px bg-white/20 mx-4" />}
              </div>
            ))}
          </div>

          {/* Step 1: Select Plan */}
          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold text-center mb-8">选择适合您的套餐</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {plans.map((plan) => (
                  <Card
                    key={plan.id}
                    className={`cursor-pointer transition-all ${
                      selectedPlan === plan.id
                        ? 'bg-white/[0.08] border-white/30 scale-105'
                        : 'bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.06]'
                    } ${plan.popular ? 'ring-2 ring-[#D4A853]/50' : ''}`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    <CardContent className="p-5 text-center">
                      {plan.popular && (
                        <div className="text-xs text-[#D4A853] font-bold mb-2">推荐</div>
                      )}
                      <div
                        className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                        style={{ backgroundColor: `${plan.color}20` }}
                      >
                        <plan.icon className="w-6 h-6" style={{ color: plan.color }} />
                      </div>
                      <h3 className="font-bold text-white mb-1">{plan.name}</h3>
                      <p className="text-lg font-bold text-white">
                        ¥{plan.price}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center">
                <Button
                  onClick={() => setStep(2)}
                  className="bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90 text-white px-8 py-6 text-lg"
                >
                  下一步
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Fill Information */}
          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold text-center mb-8">填写酒店信息</h2>
              <Card className="bg-white/[0.04] border-white/[0.08] max-w-2xl mx-auto">
                <CardContent className="p-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">酒店名称 *</label>
                      <Input
                        value={formData.hotelName}
                        onChange={(e) => handleInputChange('hotelName', e.target.value)}
                        placeholder="请输入酒店名称"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">所在城市 *</label>
                      <Input
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        placeholder="请输入城市"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">联系人姓名 *</label>
                      <Input
                        value={formData.contactName}
                        onChange={(e) => handleInputChange('contactName', e.target.value)}
                        placeholder="请输入联系人姓名"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">联系电话 *</label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="请输入联系电话"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">邮箱</label>
                      <Input
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="请输入邮箱"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">房间数量 *</label>
                      <Input
                        value={formData.roomCount}
                        onChange={(e) => handleInputChange('roomCount', e.target.value)}
                        placeholder="请输入房间数量"
                        type="number"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">设置密码 *</label>
                      <Input
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        placeholder="请输入密码"
                        type="password"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-white/60 mb-2 block">确认密码 *</label>
                      <Input
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        placeholder="请再次输入密码"
                        type="password"
                        className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="agree"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="rounded"
                    />
                    <label htmlFor="agree" className="text-sm text-white/60">
                      我已阅读并同意《服务协议》和《隐私政策》
                    </label>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <Button
                      variant="ghost"
                      onClick={() => setStep(1)}
                      className="text-white/60 hover:text-white"
                    >
                      上一步
                    </Button>
                    <Button
                      onClick={() => {
                        // Save registered hotel to localStorage
                        const newHotel = {
                          id: `REG${Date.now()}`,
                          name: formData.hotelName,
                          city: formData.city,
                          contact: formData.contactName,
                          phone: formData.phone,
                          rooms: parseInt(formData.roomCount) || 50,
                          plan: selectedPlan,
                          password: formData.password,
                        };
                        const existing = JSON.parse(localStorage.getItem('registeredHotels') || '[]');
                        existing.push(newHotel);
                        localStorage.setItem('registeredHotels', JSON.stringify(existing));
                        setStep(3);
                      }}
                      disabled={!agreed}
                      className="bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90 text-white px-8"
                    >
                      下一步
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Step 3: Complete */}
          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#1E40AF] to-[#D4A853] flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">注册成功！</h2>
              <p className="text-white/50 mb-8">
                您的酒店「{formData.hotelName}」已开通
                <br />
                请使用以下信息登录系统
              </p>
              
              {/* Login Credentials */}
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-6 max-w-md mx-auto mb-6">
                <p className="text-sm text-white/40 mb-4">您的登录信息</p>
                <div className="space-y-3 text-left">
                  <div className="flex items-center justify-between bg-white/[0.04] rounded-lg px-4 py-3">
                    <span className="text-white/60 text-sm">登录酒店</span>
                    <span className="text-white font-bold">{formData.hotelName}</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/[0.04] rounded-lg px-4 py-3">
                    <span className="text-white/60 text-sm">登录手机号</span>
                    <span className="text-white font-bold font-mono">{formData.phone || '未填写'}</span>
                  </div>
                  <div className="flex items-center justify-between bg-white/[0.04] rounded-lg px-4 py-3">
                    <span className="text-white/60 text-sm">登录密码</span>
                    <span className="text-white font-bold font-mono">{formData.password || '未设置'}</span>
                  </div>
                </div>
              </div>

              {/* Authorization Code */}
              <div className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-6 max-w-md mx-auto mb-8">
                <p className="text-sm text-white/40 mb-2">您的授权码（请妥善保管）</p>
                <p className="text-2xl font-mono font-bold text-[#D4A853]">
                  XQ-{Math.random().toString(36).substring(2, 6).toUpperCase()}-{Math.random().toString(36).substring(2, 6).toUpperCase()}
                </p>
              </div>

              <div className="flex items-center justify-center gap-4">
                <Link href="/login">
                  <Button className="bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90 text-white px-8 py-6 text-lg">
                    立即登录
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/landing">
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg">
                    返回首页
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
