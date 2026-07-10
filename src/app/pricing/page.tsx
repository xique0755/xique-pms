'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Building2, ArrowRight, Zap, Star, Crown, Gem } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: '免费版',
    price: '0',
    period: '永久免费',
    description: '适合小型民宿，基础功能全免费',
    icon: Zap,
    color: '#6B7280',
    popular: false,
    features: [
      '基础房态管理',
      '预订管理',
      '入住/退房办理',
      '宾客档案管理',
      '基础报表',
      '最多50间房',
      '1个管理员账号',
      '社区支持',
    ],
    limitations: [
      '无数据大屏',
      '无AI满房大师',
      '无OTA直连',
      '无小程序',
    ],
  },
  {
    name: '基础版',
    price: '2,980',
    period: '/年',
    description: '适合中小型酒店，全功能PMS',
    icon: Star,
    color: '#3B82F6',
    popular: false,
    features: [
      '全部免费版功能',
      '完整报表中心',
      '财务收银管理',
      '管家服务',
      '库存管理',
      '会议室管理',
      '最多100间房',
      '5个管理员账号',
      '邮件支持',
    ],
    limitations: [
      '无AI满房大师',
      '无数据大屏',
    ],
  },
  {
    name: '专业版',
    price: '6,980',
    period: '/年',
    description: '适合中大型酒店，AI赋能运营',
    icon: Crown,
    color: '#D4A853',
    popular: true,
    features: [
      '全部基础版功能',
      'AI满房大师',
      '数据大屏',
      'OTA渠道直连',
      '收益管理/动态定价',
      '全渠道统一管理',
      '自动对账',
      '直销小程序',
      '最多300间房',
      '10个管理员账号',
      '优先支持',
    ],
    limitations: [],
  },
  {
    name: '旗舰版',
    price: '12,980',
    period: '/年',
    description: '适合连锁集团，全功能+集团管理',
    icon: Gem,
    color: '#8B5CF6',
    popular: false,
    features: [
      '全部专业版功能',
      '集团多酒店管理',
      '超级管理后台',
      'API对接',
      '智能门锁集成',
      '餐饮管理',
      '会员积分商城',
      '酒店商城',
      '不限房间数',
      '不限管理员账号',
      '专属客服',
      '定制开发支持',
    ],
    limitations: [],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#060a14] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#D4A853]/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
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
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" className="text-white/70 hover:text-white">登录</Button>
            </Link>
            <Link href="/register">
              <Button className="bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90 text-white">
                免费开通
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Pricing Content */}
      <main className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Title */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                选择适合您的方案
              </span>
            </h1>
            <p className="text-xl text-white/50">
              从免费到旗舰，满足不同规模酒店需求
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative overflow-hidden transition-all hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-white/[0.08] to-white/[0.02] border-[#D4A853]/50'
                    : 'bg-white/[0.04] border-white/[0.08]'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-[#D4A853] to-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    推荐
                  </div>
                )}
                <CardContent className="p-6">
                  {/* Plan Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${plan.color}20` }}
                    >
                      <plan.icon className="w-5 h-5" style={{ color: plan.color }} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{plan.name}</h3>
                      <p className="text-xs text-white/40">{plan.description}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm text-white/50">¥</span>
                      <span className="text-4xl font-bold text-white">{plan.price}</span>
                      <span className="text-sm text-white/50">{plan.period}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link href="/register" className="block mb-6">
                    <Button
                      className={`w-full ${
                        plan.popular
                          ? 'bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90'
                          : 'bg-white/10 hover:bg-white/20'
                      } text-white`}
                    >
                      立即开通
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>

                  {/* Features */}
                  <div className="space-y-3">
                    <p className="text-xs text-white/40 font-medium uppercase tracking-wider">包含功能</p>
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-400 shrink-0" />
                        <span className="text-sm text-white/70">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations.length > 0 && (
                      <>
                        <p className="text-xs text-white/40 font-medium uppercase tracking-wider pt-2">不包含</p>
                        {plan.limitations.map((limitation) => (
                          <div key={limitation} className="flex items-center gap-2">
                            <div className="w-4 h-4 shrink-0" />
                            <span className="text-sm text-white/30 line-through">{limitation}</span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                常见问题
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  q: '免费版有什么限制？',
                  a: '免费版支持最多50间房，包含基础PMS功能，不含AI满房大师和数据大屏。',
                },
                {
                  q: '可以随时升级或降级吗？',
                  a: '可以，您可以在后台随时调整套餐，费用按剩余时间折算。',
                },
                {
                  q: '支持哪些支付方式？',
                  a: '支持微信支付、支付宝、银行转账，可开具增值税发票。',
                },
                {
                  q: '数据安全如何保障？',
                  a: '所有数据加密存储，每日自动备份，支持数据导出，确保您的数据安全。',
                },
              ].map((faq) => (
                <Card key={faq.q} className="bg-white/[0.04] border-white/[0.08]">
                  <CardContent className="p-5">
                    <h4 className="font-semibold text-white mb-2">{faq.q}</h4>
                    <p className="text-sm text-white/50">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-white/30">
          © 2025 喜雀科技. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
