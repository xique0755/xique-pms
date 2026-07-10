'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Brain,
  TrendingUp,
  Shield,
  Zap,
  Check,
  ArrowRight,
  Star,
  Users,
  Building2,
  BarChart3,
  MessageSquare,
  Lock,
  Globe,
  Smartphone,
  Bot,
} from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#060a14] text-white overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#D4A853]/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#D4A853] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">喜雀AIPMS</h1>
              <p className="text-[10px] text-white/40">智能酒店管理系统</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-white/60 hover:text-white transition-colors">产品功能</a>
            <a href="#ai" className="text-sm text-white/60 hover:text-white transition-colors">AI满房大师</a>
            <Link href="/pricing" className="text-sm text-white/60 hover:text-white transition-colors">定价方案</Link>
            <a href="#contact" className="text-sm text-white/60 hover:text-white transition-colors">联系我们</a>
          </nav>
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

      {/* Hero Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] mb-8">
            <Zap className="w-4 h-4 text-[#D4A853]" />
            <span className="text-sm text-white/70">AI驱动 · 让酒店满房更轻松</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
              喜雀AIPMS
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#60A5FA] to-[#D4A853] bg-clip-text text-transparent">
              智能酒店管理系统
            </span>
          </h1>
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10">
            33+功能模块 · AI满房大师 · 全渠道直连 · 数据大屏
            <br />
            让酒店运营效率提升300%，入住率提升23%
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90 text-white px-8 py-6 text-lg rounded-xl">
                免费开通酒店
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg rounded-xl">
                体验演示系统
              </Button>
            </Link>
          </div>
          <p className="text-sm text-white/30 mt-6">无需信用卡 · 30秒完成注册 · 永久免费版可用</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-12 px-6 border-y border-white/[0.06] bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '33+', label: '功能模块' },
            { value: '23%', label: '入住率提升' },
            { value: '300%', label: '效率提升' },
            { value: '45%', label: 'RevPAR增长' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold bg-gradient-to-r from-[#60A5FA] to-[#D4A853] bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-white/50 mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                一站式酒店管理
              </span>
            </h2>
            <p className="text-white/50">33+功能模块，覆盖酒店运营全场景</p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { icon: Building2, title: '房态管理', desc: '可视化房态图+时间轴', color: '#3B82F6' },
              { icon: Users, title: '预订管理', desc: '全渠道订单统一管理', color: '#3B82F6' },
              { icon: Check, title: '入住退房', desc: '快速办理，秒级响应', color: '#3B82F6' },
              { icon: BarChart3, title: '数据大屏', desc: '实时经营数据可视化', color: '#D4A853' },
              { icon: MessageSquare, title: '消息中心', desc: '6渠道消息整合', color: '#3B82F6' },
              { icon: Shield, title: '智能门锁', desc: '密码下发，远程开门', color: '#3B82F6' },
              { icon: TrendingUp, title: '收益管理', desc: '动态定价，收益最大化', color: '#D4A853' },
              { icon: Globe, title: '全渠道管理', desc: '一处改价，全平台同步', color: '#3B82F6' },
              { icon: Star, title: '会员中心', desc: '4级会员体系，积分商城', color: '#3B82F6' },
              { icon: Smartphone, title: '小程序订房', desc: '客人自助预订', color: '#3B82F6' },
              { icon: Lock, title: '自动对账', desc: '跨平台订单自动比对', color: '#3B82F6' },
              { icon: Bot, title: 'AI助手', desc: '智能运营分析建议', color: '#D4A853' },
            ].map((feature) => (
              <Card key={feature.title} className="bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.08] transition-all group">
                <CardContent className="p-5">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${feature.color}20` }}>
                    <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{feature.title}</h3>
                  <p className="text-sm text-white/50">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section id="ai" className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A853]/10 border border-[#D4A853]/20 mb-6">
                <Brain className="w-4 h-4 text-[#D4A853]" />
                <span className="text-sm text-[#D4A853]">AI满房大师</span>
              </div>
              <h2 className="text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                  AI帮你多赚钱
                  <br />
                  <span className="bg-gradient-to-r from-[#60A5FA] to-[#D4A853] bg-clip-text text-transparent">
                    赚到才付费
                  </span>
                </span>
              </h2>
              <p className="text-white/50 mb-8">
                喜雀AI满房大师，基于实时数据分析，自动生成定价策略、渠道优化建议。
                不是噱头，是真正帮你提升收益的AI。
              </p>
              <ul className="space-y-4">
                {[
                  '智能定价：根据供需自动调整房价',
                  '渠道优化：关闭高佣渠道，增加曝光',
                  '收益预测：提前7天预测营收趋势',
                  '会员营销：精准推送，提升复购率',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#D4A853]/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#D4A853]" />
                    </div>
                    <span className="text-white/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1E40AF]/20 to-[#D4A853]/20 rounded-3xl blur-3xl" />
              <Card className="relative bg-white/[0.04] border-white/[0.08] backdrop-blur-xl">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#D4A853] flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">AI策略推荐</h4>
                      <p className="text-xs text-white/40">基于实时数据分析</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { title: '周末提价策略', impact: '+15%收益', confidence: 92 },
                      { title: '关闭美团高佣房型', impact: '+8%利润', confidence: 88 },
                      { title: '会员升级促销', impact: '+12%复购', confidence: 85 },
                    ].map((strategy) => (
                      <div key={strategy.title} className="p-3 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-white/80">{strategy.title}</span>
                          <span className="text-xs text-[#D4A853]">{strategy.impact}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" style={{ width: `${strategy.confidence}%` }} />
                          </div>
                          <span className="text-xs text-white/40">{strategy.confidence}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="bg-gradient-to-br from-[#1E40AF]/20 to-[#D4A853]/20 border-white/[0.08] backdrop-blur-xl">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">
                <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                  立即开通，免费体验
                </span>
              </h2>
              <p className="text-white/50 mb-8">
                30秒完成注册，永久免费版可用
                <br />
                无需信用卡，无隐藏费用
              </p>
              <div className="flex items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="bg-gradient-to-r from-[#1E40AF] to-[#D4A853] hover:opacity-90 text-white px-8 py-6 text-lg rounded-xl">
                    免费开通酒店
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg rounded-xl">
                    查看定价方案
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="relative z-10 border-t border-white/[0.06] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#D4A853] flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">喜雀AIPMS</h3>
                  <p className="text-xs text-white/40">智能酒店管理系统</p>
                </div>
              </div>
              <p className="text-sm text-white/50">
                AI驱动的新一代酒店管理系统，让运营更智能，让收益更高。
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">产品</h4>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#features" className="hover:text-white transition-colors">产品功能</a></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">定价方案</Link></li>
                <li><a href="#ai" className="hover:text-white transition-colors">AI满房大师</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">支持</h4>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#" className="hover:text-white transition-colors">帮助中心</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API文档</a></li>
                <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">联系方式</h4>
              <ul className="space-y-2 text-sm text-white/50">
                <li>电话：400-888-8888</li>
                <li>邮箱：support@xique.com</li>
                <li>地址：深圳市南山区</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/[0.06] text-center text-sm text-white/30">
            © 2025 喜雀科技. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
