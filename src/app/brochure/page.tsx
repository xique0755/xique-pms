'use client';

import { Printer, Download, Sparkles, CheckCircle2, ArrowRight, Star, Zap, Shield, Clock, Users, BarChart3, Globe, BrainCircuit, Lock, Smartphone, Building2, TrendingUp, Gift, MessageSquare, Wallet, DoorOpen, CalendarCheck, Crown, Layers } from 'lucide-react';

export default function BrochurePage() {
  const handlePrint = () => { window.print(); };

  return (
    <div className="min-h-screen bg-white">
      {/* Print Styles */}
      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-page { page-break-after: always; height: 100vh; }
          .print-page:last-child { page-break-after: auto; }
        }
        @media screen {
          .print-page { min-height: 100vh; }
        }
      `}</style>

      {/* Floating Action Bar */}
      <div className="no-print fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4A853] to-[#b8912e] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">喜雀 AIPMS</span>
            <span className="text-gray-400 text-sm ml-2">产品推广文档</span>
          </div>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-[#1E40AF] to-[#D4A853] text-white text-sm font-medium hover:opacity-90 transition-opacity shadow-lg shadow-[#D4A853]/20"
          >
            <Download className="w-4 h-4" />
            保存为 PDF
          </button>
        </div>
      </div>

      {/* Tip bar */}
      <div className="no-print bg-[#D4A853]/5 border-b border-[#D4A853]/10">
        <div className="max-w-5xl mx-auto px-6 py-2 text-center">
          <p className="text-[#D4A853] text-sm">点击右上角「保存为 PDF」按钮，在打印对话框中选择「另存为 PDF」即可下载高清文档</p>
        </div>
      </div>

      {/* ============ PAGE 1: COVER ============ */}
      <section className="print-page relative overflow-hidden bg-gradient-to-br from-[#0a0e1a] via-[#0f1729] to-[#0a0e1a] flex items-center justify-center">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4A853]/15 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1E40AF]/5 rounded-full blur-[200px]" />
        </div>

        <div className="relative z-10 text-center px-8 max-w-3xl">
          {/* Logo */}
          <div className="inline-flex items-center gap-3 mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4A853] to-[#b8912e] flex items-center justify-center shadow-2xl shadow-[#D4A853]/30">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-4xl font-bold text-white tracking-wide">喜雀 AIPMS</h1>
              <p className="text-sm text-[#94A3B8] tracking-widest">INTELLIGENT HOTEL MANAGEMENT SYSTEM</p>
            </div>
          </div>

          {/* Main title */}
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            AI 驱动的智能
            <br />
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#D4A853] bg-clip-text text-transparent">
              酒店管理系统
            </span>
          </h2>

          <p className="text-xl text-[#94A3B8] mb-12 leading-relaxed">
            让每一间房都不空置
          </p>

          {/* Key stats */}
          <div className="grid grid-cols-4 gap-6 mb-12">
            {[
              { num: '33+', label: '功能模块' },
              { num: '9', label: '大功能分组' },
              { num: 'AI', label: '深度赋能' },
              { num: 'SaaS', label: '多租户架构' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[#3B82F6] to-[#D4A853] bg-clip-text text-transparent">{s.num}</div>
                <div className="text-[#64748B] text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Bottom info */}
          <div className="border-t border-white/[0.08] pt-8">
            <p className="text-[#64748B] text-sm">喜雀科技 · 产品白皮书</p>
            <p className="text-[#475569] text-xs mt-2">版本 V1.0 | {new Date().toLocaleDateString('zh-CN')}</p>
          </div>
        </div>
      </section>

      {/* ============ PAGE 2: PRODUCT OVERVIEW ============ */}
      <section className="print-page bg-white flex items-center">
        <div className="w-full max-w-5xl mx-auto px-12 py-16">
          {/* Section header */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">PRODUCT OVERVIEW</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">产品概述</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <div>
              <p className="text-gray-600 leading-relaxed text-base mb-6">
                <span className="font-bold text-gray-900">喜雀 AIPMS</span> 是一款面向现代酒店的 AI 驱动智能管理系统（Property Management System）。
                系统将传统酒店管理与前沿人工智能技术深度融合，覆盖从房态管理、预订处理、宾客服务到财务分析的全业务流程。
              </p>
              <p className="text-gray-600 leading-relaxed text-base mb-6">
                作为喜雀科技的核心产品，AIPMS 与 <span className="font-bold text-[#D4A853]">AI 满房大师</span> 无缝对接，
                通过智能定价、自动推房、收益预测等 AI 能力，帮助酒店显著提升入住率与营收水平。
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                系统采用 SaaS 多租户架构，支持从单体酒店到连锁集团的各种规模，
                按年付费、灵活升降级，让每一家酒店都能享受到企业级的数字化管理能力。
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#0a0e1a] to-[#1a1f2e] rounded-2xl p-8 text-white">
              <h3 className="text-lg font-bold mb-6 text-[#D4A853]">核心价值主张</h3>
              <div className="space-y-4">
                {[
                  { icon: TrendingUp, text: '提升入住率 15%-30%', sub: 'AI 智能定价 + 全渠道推房' },
                  { icon: Clock, text: '节省人工成本 40%+', sub: '自动化流程替代重复操作' },
                  { icon: BarChart3, text: '营收增长 20%+', sub: '数据驱动精准经营决策' },
                  { icon: Shield, text: '零数据丢失', sub: '加密传输 + 自动备份 + 多机房容灾' },
                ].map(item => (
                  <div key={item.text} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4.5 h-4.5 text-[#D4A853]" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{item.text}</p>
                      <p className="text-[#94A3B8] text-sm">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Target customers */}
          <div className="border-t border-gray-100 pt-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">适用对象</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Building2, title: '单体酒店', desc: '20-200 间客房' },
                { icon: Layers, title: '连锁酒店集团', desc: '多门店统一管理' },
                { icon: Crown, title: '高端度假酒店', desc: '精细化宾客服务' },
                { icon: Lock, title: '无人智慧酒店', desc: 'IoT 设备深度集成' },
              ].map(item => (
                <div key={item.title} className="p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 transition-colors">
                  <item.icon className="w-6 h-6 text-[#D4A853] mb-2" />
                  <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PAGE 3: CORE FEATURES (1/2) ============ */}
      <section className="print-page bg-white flex items-center">
        <div className="w-full max-w-5xl mx-auto px-12 py-16">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">CORE FEATURES</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">核心功能详解（上）</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 核心运营 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1E40AF] to-[#3B82F6] flex items-center justify-center">
                  <DoorOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">核心运营</h3>
                  <p className="text-gray-500 text-xs">酒店日常运营全流程管理</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '运营总览', desc: '一屏掌握入住率、营收、房态等全局数据，快捷操作入口直达常用功能' },
                  { name: '房态管理', desc: '按楼层可视化展示房间状态，颜色编码区分空闲/入住/待清洁/维修，支持批量操作' },
                  { name: '预订管理', desc: '全渠道预订统一管理，支持多条件筛选、状态追踪、来源分析' },
                  { name: '入住/退房', desc: '快速办理入住退房手续，支持扫码录入证件、团队批量操作、押金管理' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 宾客服务 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#A78BFA] flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">宾客服务</h3>
                  <p className="text-gray-500 text-xs">以客人为中心的全方位服务</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '宾客中心', desc: '完整宾客档案管理，VIP 等级自动识别，偏好记录与历史消费统计' },
                  { name: '会员中心', desc: '多级会员体系（银卡/金卡/钻石），积分累计兑换，专属价格与权益' },
                  { name: '管家服务', desc: '客房服务请求在线提交，任务自动分配，清洁/维修/送餐/叫醒全覆盖' },
                  { name: '餐饮管理', desc: '餐桌预订、菜单管理、点餐下单、挂房账结算，餐饮营收独立统计' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 财务数据 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#059669] to-[#34D399] flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">财务数据</h3>
                  <p className="text-gray-500 text-xs">精准财务管控与多维分析</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '财务收银', desc: '支持微信/支付宝/银行卡/现金/挂账，合并账单与分账，班次对账' },
                  { name: '报表中心', desc: '日报/周报/月报自动生成，营收/入住率/ADR 多维分析，支持导出 Excel' },
                  { name: '自动对账', desc: '自动拉取 OTA 账单逐条比对，差异标记与异常提醒，支持携程/美团/飞猪' },
                  { name: '日结/夜审', desc: '每日营收自动汇总，房费自动过账，异常标记处理，夜审报告自动生成' },
                  { name: '数据大屏', desc: '全屏科技感可视化，实时入住率/营收/房态，适合大堂投屏展示' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 渠道营销 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D97706] to-[#FBBF24] flex items-center justify-center">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">渠道营销</h3>
                  <p className="text-gray-500 text-xs">全渠道分销与智能收益管理</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '全渠道管理', desc: '一个后台管理携程/美团/飞猪/Booking，房态价格库存实时同步' },
                  { name: 'OTA 渠道', desc: '各平台房量价格独立配置，自动关房开房，评分监控提醒' },
                  { name: '直销渠道', desc: '官网/微信/小程序预订引擎，电话/上门散客管理，直销专属价' },
                  { name: '小程序预订', desc: '品牌定制微信小程序，在线预订+微信支付+积分累计+消息推送' },
                  { name: '收益管理', desc: 'AI 房价预测，淡旺季自动调价，竞品监控，RevPAR 最大化' },
                  { name: '营销管理', desc: '限时特惠/早鸟价/连住优惠，优惠券发放核销，营销效果追踪' },
                  { name: '分销系统', desc: '分销商注册审核，佣金设置，订单追踪，业绩排行' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PAGE 4: CORE FEATURES (2/2) ============ */}
      <section className="print-page bg-white flex items-center">
        <div className="w-full max-w-5xl mx-auto px-12 py-16">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">CORE FEATURES</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">核心功能详解（下）</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 商城 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#EC4899] to-[#F472B6] flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">商城</h3>
                  <p className="text-gray-500 text-xs">拓展非房收入</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '积分商城', desc: '积分商品管理，纯积分/积分+现金兑换，兑换订单处理，积分活动配置' },
                  { name: '酒店商城', desc: '周边商品在线售卖，客房扫码购物，配送到房/快递发货，库存预警' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 客户资源 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0891B2] to-[#22D3EE] flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">客户资源</h3>
                  <p className="text-gray-500 text-xs">企业客户与配套资源管理</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '企业客户', desc: '协议企业档案与协议价管理，团队预订，企业月结/挂账，消费排名' },
                  { name: '门票娱乐', desc: '景点门票代售，SPA/健身/泳池预约，娱乐套餐，联票组合销售' },
                  { name: '库存管理', desc: '客房用品库存，采购入库/领用出库，库存预警，供应商比价' },
                  { name: '会议室', desc: '会议室/宴会厅可视化预订，场地布局，设备租赁，茶歇服务' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 智能硬件 */}
            <div className="border border-gray-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#818CF8] flex items-center justify-center">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">智能硬件</h3>
                  <p className="text-gray-500 text-xs">IoT 设备集成，智慧酒店体验</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: '智能门锁', desc: '入住自动生成密码/蓝牙钥匙，退房自动失效，远程开门，电量监控' },
                  { name: '消息中心', desc: '短信/微信/APP 多渠道通知，预订确认/入住提醒/退房通知，模板管理' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI 产品矩阵 */}
            <div className="border border-[#D4A853]/20 rounded-2xl p-6 bg-gradient-to-br from-[#D4A853]/5 to-transparent">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4A853] to-[#F59E0B] flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">AI 产品矩阵</h3>
                  <p className="text-gray-500 text-xs">AI 深度赋能，从被动管理到主动智能</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'AI 满房大师', desc: '实时入住率监控预测，AI 动态定价，空房自动推送，尾房特价，营收预测' },
                  { name: 'AI 助手', desc: '自然语言查询运营数据，营收趋势分析，运营问题诊断，竞品监控报告' },
                  { name: '系统设置', desc: '酒店信息管理，房型/价格/政策配置，员工权限，主题定制' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A853] mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-gray-900 text-sm">{item.name}</span>
                      <span className="text-gray-500 text-sm"> - {item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Feature count summary */}
          <div className="mt-8 p-5 rounded-xl bg-gray-50 border border-gray-100">
            <div className="flex items-center justify-between">
              <p className="text-gray-600 text-sm">共计 <span className="font-bold text-gray-900">9 大功能分组</span>，<span className="font-bold text-[#D4A853]">33+ 功能模块</span>，覆盖酒店运营全场景</p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#D4A853] fill-[#D4A853]" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PAGE 5: AI MASTER + PRICING ============ */}
      <section className="print-page bg-white flex items-center">
        <div className="w-full max-w-5xl mx-auto px-12 py-16">
          {/* AI Master Section */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#D4A853] to-[#F59E0B] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">AI MASTER</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">AI 满房大师 · 核心亮点</h2>

            <div className="bg-gradient-to-br from-[#0a0e1a] to-[#1a1f2e] rounded-2xl p-8 text-white mb-8">
              <p className="text-[#94A3B8] mb-6 leading-relaxed">
                AI 满房大师是喜雀科技的核心 AI 产品，与 AIPMS 系统数据实时互通。
                通过人工智能算法，自动分析市场供需、竞品价格、历史数据，
                为酒店提供最优定价策略，并将空房自动推送到各渠道，最大化入住率与营收。
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { title: '智能定价', desc: '基于供需/竞品/时段自动计算最优房价' },
                  { title: '自动推房', desc: '空房自动推送到各 OTA 渠道' },
                  { title: '尾房特价', desc: '智能满房策略，尾房自动降价' },
                  { title: '营收预测', desc: '预测未来 7/14/30 天营收趋势' },
                ].map(item => (
                  <div key={item.title} className="p-4 rounded-xl bg-white/[0.05] border border-white/[0.08]">
                    <h4 className="text-[#D4A853] font-medium text-sm mb-1">{item.title}</h4>
                    <p className="text-[#94A3B8] text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">PRICING</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">套餐与定价</h2>
            <p className="text-gray-500 mb-6">按年付费，灵活升降级，免费版即可体验核心功能</p>

            <div className="grid grid-cols-4 gap-4">
              {[
                { name: '免费版', price: '0', unit: '元/年', rooms: '20 间房以内', features: ['核心运营功能', '基础报表', 'AI 助手（基础版）', '社区支持'], highlight: false },
                { name: '标准版', price: '2,980', unit: '元/年', rooms: '80 间房以内', features: ['全部运营功能', '高级报表与对账', 'AI 满房大师（基础版）', '在线客服支持'], highlight: false },
                { name: '专业版', price: '5,980', unit: '元/年', rooms: '200 间房以内', features: ['全部功能 + 商城', 'AI 满房大师（完整版）', '全渠道直连', '专属客户经理'], highlight: true },
                { name: '企业版', price: '9,980', unit: '元/年', rooms: '不限房间数', features: ['全部功能 + 定制', 'AI 满房大师（旗舰版）', 'API 开放平台', '7x24 专属技术支持'], highlight: false },
              ].map(plan => (
                <div key={plan.name} className={`rounded-2xl p-5 ${plan.highlight ? 'bg-gradient-to-br from-[#0a0e1a] to-[#1a1f2e] text-white ring-2 ring-[#D4A853]/50' : 'bg-gray-50 border border-gray-100'}`}>
                  {plan.highlight && (
                    <div className="inline-block px-2 py-0.5 rounded-full bg-[#D4A853]/20 text-[#D4A853] text-xs font-medium mb-2">推荐</div>
                  )}
                  <h3 className={`font-bold text-lg ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                  <div className="mt-2 mb-1">
                    <span className={`text-2xl font-bold ${plan.highlight ? 'text-[#D4A853]' : 'text-gray-900'}`}>{plan.price}</span>
                    <span className={`text-sm ${plan.highlight ? 'text-[#94A3B8]' : 'text-gray-500'}`}> {plan.unit}</span>
                  </div>
                  <p className={`text-xs mb-4 ${plan.highlight ? 'text-[#94A3B8]' : 'text-gray-500'}`}>{plan.rooms}</p>
                  <ul className="space-y-2">
                    {plan.features.map(f => (
                      <li key={f} className={`flex items-center gap-2 text-xs ${plan.highlight ? 'text-[#CBD5E1]' : 'text-gray-600'}`}>
                        <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${plan.highlight ? 'text-[#D4A853]' : 'text-emerald-500'}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PAGE 6: TECH + CONTACT ============ */}
      <section className="print-page bg-white flex items-center">
        <div className="w-full max-w-5xl mx-auto px-12 py-16">
          {/* Tech advantages */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">TECHNOLOGY</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">技术优势</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Shield, title: '安全可靠', desc: 'HTTPS 加密传输，数据自动备份，99.9% 可用性保障，多机房容灾' },
                { icon: Smartphone, title: '全端适配', desc: 'PC / 平板 / 手机响应式设计，微信内置浏览器完美兼容' },
                { icon: Clock, title: '时间授权', desc: '按年付费，到期自动提醒，灵活升降级，免费版可体验' },
                { icon: Zap, title: '极速部署', desc: '30 分钟完成部署，1 天培训即可上岗，零 IT 基础也能使用' },
                { icon: Globe, title: '全渠道对接', desc: '携程/美团/飞猪/Booking 等主流 OTA 直连，数据实时同步' },
                { icon: BrainCircuit, title: 'AI 赋能', desc: '智能定价、收益预测、自动推房，AI 深度融入每个业务环节' },
                { icon: Lock, title: 'IoT 集成', desc: '智能门锁、消息推送、设备监控，打造真正的智慧酒店' },
                { icon: MessageSquare, title: '7x24 支持', desc: '专业技术支持团队，在线工单 + 电话双通道，快速响应' },
              ].map(item => (
                <div key={item.title} className="p-4 rounded-xl border border-gray-100 hover:border-[#D4A853]/30 transition-colors">
                  <item.icon className="w-6 h-6 text-[#D4A853] mb-3" />
                  <h4 className="font-medium text-gray-900 text-sm mb-1">{item.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why choose us */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-1 bg-gradient-to-r from-[#1E40AF] to-[#D4A853] rounded-full" />
              <span className="text-[#D4A853] text-sm font-medium tracking-wider">WHY CHOOSE US</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">为什么选择喜雀 AIPMS</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  title: 'AI 原生，不是简单叠加',
                  desc: 'AI 不是后期加上去的功能，而是从底层架构就融入 AI 能力。定价、推房、预测、分析，每个环节都有 AI 参与。',
                },
                {
                  num: '02',
                  title: '一站式，不用拼凑',
                  desc: '33+ 功能模块覆盖酒店运营全场景，从房态到财务、从渠道到商城，一个系统解决所有问题。',
                },
                {
                  num: '03',
                  title: '低成本，高回报',
                  desc: 'SaaS 模式按年付费，无需购买服务器，无需 IT 团队。免费版即可体验核心功能，投入产出比极高。',
                },
              ].map(item => (
                <div key={item.num} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                  <div className="text-4xl font-bold text-[#D4A853]/20 mb-3">{item.num}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="bg-gradient-to-br from-[#0a0e1a] to-[#1a1f2e] rounded-2xl p-10 text-center text-white">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4A853] to-[#b8912e] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <h3 className="text-2xl font-bold">喜雀 AIPMS</h3>
                <p className="text-[#94A3B8] text-sm">AI 驱动 · 让每一间房都不空置</p>
              </div>
            </div>
            <p className="text-[#94A3B8] mb-6 max-w-lg mx-auto">
              立即体验，开启您的智能酒店管理之旅
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div>
                <p className="text-[#64748B] mb-1">官方网站</p>
                <p className="text-[#D4A853]">www.xique.ai</p>
              </div>
              <div>
                <p className="text-[#64748B] mb-1">咨询热线</p>
                <p className="text-white">400-888-9999</p>
              </div>
              <div>
                <p className="text-[#64748B] mb-1">商务邮箱</p>
                <p className="text-white">business@xique.ai</p>
              </div>
            </div>
            <p className="text-[#475569] text-xs mt-8">&copy; {new Date().getFullYear()} 喜雀科技 版权所有</p>
          </div>
        </div>
      </section>
    </div>
  );
}
