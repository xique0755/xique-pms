'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, User, Phone, Sparkles, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

export default function LoginPage() {
  const router = useRouter();
  const [loginType, setLoginType] = useState<'account' | 'phone'>('account');
  const [account, setAccount] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedHotel, setSelectedHotel] = useState('H001');
  const [hotelSearch, setHotelSearch] = useState('');
  const [showHotelDropdown, setShowHotelDropdown] = useState(false);

  // Get registered hotels from localStorage
  const getRegisteredHotels = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('registeredHotels');
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  };

  const registeredHotels = getRegisteredHotels();

  const hotelList = [
    { id: 'super', name: '超级管理后台', brand: '喜雀总部' },
    { id: 'H001', name: '喜雀国际酒店', brand: '深圳' },
    { id: 'H002', name: '喜雀商务酒店', brand: '广州' },
    { id: 'H003', name: '喜雀海景度假村', brand: '三亚' },
    ...registeredHotels.map((h: { id: string; name: string; city: string }, i: number) => ({
      id: h.id || `REG${i}`,
      name: h.name,
      brand: h.city || '注册酒店',
    })),
  ];

  // Filter hotels based on search input
  const filteredHotels = hotelSearch
    ? hotelList.filter(h => 
        h.name.includes(hotelSearch) || 
        h.brand.includes(hotelSearch) || 
        `${h.name}·${h.brand}`.includes(hotelSearch)
      )
    : hotelList;

  const selectedHotelObj = hotelList.find(h => h.id === selectedHotel);
  const selectedHotelLabel = selectedHotelObj ? `${selectedHotelObj.name} · ${selectedHotelObj.brand}` : hotelSearch;

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    // Simulate login
    await new Promise(resolve => setTimeout(resolve, 800));

    const isValidAccount = loginType === 'account' && account === 'admin' && password === 'xq123456';
    const isValidPhone = loginType === 'phone' && phone === '13928457233' && password === 'xq123456';
    
    // Check if it's a registered hotel login
    const isRegisteredHotel = selectedHotel.startsWith('REG') || registeredHotels.some((h: { name: string }) => h.name === hotelList.find(h => h.id === selectedHotel)?.name);
    const isValidRegisteredHotel = isRegisteredHotel && loginType === 'phone' && password.length >= 6;

    if (isValidAccount || isValidPhone || isValidRegisteredHotel) {
      if (selectedHotel === 'super') {
        router.push('/super-admin');
      } else {
        router.push('/');
      }
    } else {
      setError('账号或密码错误');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0a0e1a]">
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Deep space gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0f1729] to-[#0a0e1a]" />
        {/* Blue glow */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/20 rounded-full blur-[150px]" />
        {/* Gold glow */}
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4A853]/10 rounded-full blur-[120px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo area */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4A853] to-[#b8912e] flex items-center justify-center shadow-lg shadow-[#D4A853]/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold text-white tracking-wide">喜雀 AIPMS</h1>
              <p className="text-xs text-[#94A3B8] tracking-wider">智能酒店管理系统</p>
            </div>
          </div>
          <p className="text-[#64748B] text-sm">AI 驱动 · 让每一间房都不空置</p>
        </div>

        {/* Login form card */}
        <Card className="bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] shadow-2xl">
          <CardContent className="p-8">
            {/* Hotel selector - supports both selection and manual input */}
            <div className="relative mb-4">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B] z-10" />
              <input
                type="text"
                placeholder="输入或选择酒店名称"
                value={showHotelDropdown ? hotelSearch : selectedHotelLabel}
                onChange={(e) => {
                  setHotelSearch(e.target.value);
                  setShowHotelDropdown(true);
                  setSelectedHotel('');
                }}
                onFocus={() => {
                  setShowHotelDropdown(true);
                  setHotelSearch('');
                }}
                onBlur={() => {
                  // Delay to allow click on dropdown item
                  setTimeout(() => setShowHotelDropdown(false), 200);
                }}
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white/[0.06] border border-white/[0.08] text-white text-sm placeholder:text-[#64748B] focus:outline-none focus:border-[#D4A853]/40 focus:ring-1 focus:ring-[#D4A853]/10"
              />
              <button
                type="button"
                onClick={() => {
                  setShowHotelDropdown(!showHotelDropdown);
                  if (!showHotelDropdown) setHotelSearch('');
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white transition-colors"
              >
                <svg className={`w-4 h-4 transition-transform ${showHotelDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown list */}
              {showHotelDropdown && (
                <div className="absolute z-50 w-full mt-1 py-1 bg-[#1a1f2e] border border-white/[0.1] rounded-lg shadow-2xl max-h-60 overflow-y-auto">
                  {filteredHotels.length > 0 ? (
                    filteredHotels.map((hotel) => (
                      <button
                        key={hotel.id}
                        type="button"
                        onClick={() => {
                          setSelectedHotel(hotel.id);
                          setHotelSearch('');
                          setShowHotelDropdown(false);
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm hover:bg-white/[0.06] transition-colors flex items-center justify-between ${
                          selectedHotel === hotel.id ? 'text-[#D4A853]' : 'text-white'
                        }`}
                      >
                        <span>{hotel.name}</span>
                        <span className="text-[#64748B] text-xs">{hotel.brand}</span>
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-[#64748B] text-center">
                      未找到匹配酒店，将使用输入的名称
                    </div>
                  )}
                  {hotelSearch && !hotelList.some(h => h.name === hotelSearch) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedHotel(`custom_${Date.now()}`);
                        setShowHotelDropdown(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-[#D4A853] hover:bg-white/[0.06] transition-colors border-t border-white/[0.06]"
                    >
                      + 使用「{hotelSearch}」
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Login type tabs */}
            <div className="flex gap-1 p-1 bg-white/[0.04] rounded-lg mb-6">
              <button
                onClick={() => setLoginType('account')}
                className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all ${
                  loginType === 'account'
                    ? 'bg-gradient-to-r from-[#1E40AF]/40 to-[#D4A853]/20 text-white shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                账号登录
              </button>
              <button
                onClick={() => setLoginType('phone')}
                className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-all ${
                  loginType === 'phone'
                    ? 'bg-gradient-to-r from-[#1E40AF]/40 to-[#D4A853]/20 text-white shadow-sm'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                手机号登录
              </button>
            </div>

            {/* Form fields */}
            <div className="space-y-4">
              {loginType === 'account' ? (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <Input
                    type="text"
                    placeholder="请输入账号"
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    className="pl-10 bg-white/[0.06] border-white/[0.08] text-white placeholder:text-[#64748B] h-11 focus:border-[#D4A853]/40 focus:ring-[#D4A853]/10"
                  />
                </div>
              ) : (
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                  <Input
                    type="tel"
                    placeholder="请输入手机号"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="pl-10 bg-white/[0.06] border-white/[0.08] text-white placeholder:text-[#64748B] h-11 focus:border-[#D4A853]/40 focus:ring-[#D4A853]/10"
                  />
                </div>
              )}

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="请输入密码"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-white/[0.06] border-white/[0.08] text-white placeholder:text-[#64748B] h-11 focus:border-[#D4A853]/40 focus:ring-[#D4A853]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center gap-2 text-sm text-[#94A3B8] cursor-pointer">
                <input type="checkbox" className="w-3.5 h-3.5 rounded border-white/20 bg-white/5" />
                记住登录
              </label>
              <button className="text-sm text-[#D4A853] hover:text-[#E5C07A] transition-colors">
                忘记密码？
              </button>
            </div>

            {/* Login button */}
            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full h-11 mt-6 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:from-[#1E40AF]/90 hover:to-[#D4A853]/90 text-white font-medium border-0 shadow-lg shadow-[#D4A853]/10 transition-all"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  登录中...
                </span>
              ) : (
                '登 录'
              )}
            </Button>

            {/* Demo credentials */}
            <div className="mt-6 p-4 bg-white/[0.03] border border-white/[0.06] rounded-lg">
              <p className="text-[#94A3B8] text-xs mb-2">演示账号：</p>
              <div className="space-y-1">
                <p className="text-[#64748B] text-xs">
                  账号：<span className="text-[#D4A853]">admin</span>
                </p>
                <p className="text-[#64748B] text-xs">
                  手机：<span className="text-[#D4A853]">13928457233</span>
                </p>
                <p className="text-[#64748B] text-xs">
                  密码：<span className="text-[#D4A853]">xq123456</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6 space-y-1">
          <p className="text-[#64748B] text-xs">
            © 2024 喜雀酒店集团 · AI智能管理系统
          </p>
          <p className="text-[#475569] text-xs">
            技术支持：喜雀AI满房大师
          </p>
        </div>
      </div>
    </div>
  );
}
