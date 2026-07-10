'use client';

import { useState } from 'react';
import {
  LayoutDashboard, DoorOpen, CalendarCheck, LogIn, Users, Crown, SprayCan,
  UtensilsCrossed, Wallet, BarChart3, FileCheck, Moon, Monitor, Layers,
  Globe, Smartphone, Store, TrendingUp, Megaphone, Share2, Gift,
  ShoppingBag, Building2, Ticket, Package, Presentation, Lock,
  MessageSquare, BrainCircuit, Sparkles, Settings, Printer, Download,
  CheckCircle2, ArrowRight, Sparkles as SparklesIcon, Zap, Shield,
  Clock, Headphones, Server, CreditCard, QrCode, Wifi, ChevronDown, ChevronUp,
} from 'lucide-react';

interface FeatureItem {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  desc: string;
  highlights: string[];
}

interface FeatureGroup {
  title: string;
  desc: string;
  color: string;
  items: FeatureItem[];
}

const featureGroups: FeatureGroup[] = [
  {
    title: '核心运营',
    desc: '酒店日常运营的四大核心模块，覆盖从前台到后台的全流程管理',
    color: 'from-[#1E40AF] to-[#3B82F6]',
    items: [
      { icon: LayoutDashboard, name: '运营总览', desc: '一屏掌握酒店全局运营状态', highlights: ['今日入住/退房/在住房数统计', '实时营收数据与趋势图表', '房态分布可视化（饼图/柱状图）', '最新预订动态实时刷新', '快捷操作入口，一键直达常用功能'] },
      { icon: DoorOpen, name: '房态管理', desc: '按楼层可视化展示所有房间状态', highlights: ['楼层平面图式房态展示', '颜色编码区分状态（空闲/已入住/待清洁/维修/已预订）', '支持按房型、楼层、状态筛选', '点击房间查看详情或快速操作', '一键切换房态，支持批量操作'] },
      { icon: CalendarCheck, name: '预订管理', desc: '全渠道预订统一管理', highlights: ['预订列表支持多条件筛选', '状态标签（确认/待确认/已取消/已完成）', '新建预订表单（客人信息+房型+日期）', '预订来源追踪（OTA/直销/电话/上门）', '预订修改、取消、备注功能'] },
      { icon: LogIn, name: '入住/退房', desc: '高效办理客人入住与退房手续', highlights: ['快速入住登记（扫码/手动录入证件）', '房间分配与换房操作', '押金收取与记录', '快速退房与账单结算', '团队批量入住/退房支持'] },
    ],
  },
  {
    title: '宾客服务',
    desc: '以客人为中心的全方位服务体系，提升入住体验与满意度',
    color: 'from-[#7C3AED] to-[#A78BFA]',
    items: [
      { icon: Users, name: '宾客中心', desc: '完整的宾客档案与关系管理', highlights: ['宾客档案（联系方式、证件、偏好）', 'VIP 等级自动识别与标记', '历史入住记录与消费统计', '客人偏好记录（楼层/朝向/枕头类型）', '黑名单管理与风险提示'] },
      { icon: Crown, name: '会员中心', desc: '会员体系运营与权益管理', highlights: ['会员等级体系（普通/银卡/金卡/钻石）', '积分累计与兑换规则配置', '会员专属价格与权益设置', '会员充值与消费记录', '生日/纪念日自动关怀提醒'] },
      { icon: SprayCan, name: '管家服务', desc: '客房服务请求与任务调度', highlights: ['客人服务请求在线提交', '任务自动分配与优先级排序', '清洁/维修/送餐/叫醒等服务类型', '服务进度实时追踪', '服务评价与反馈收集'] },
      { icon: UtensilsCrossed, name: '餐饮管理', desc: '酒店餐厅与吧台运营管理', highlights: ['餐桌/包间预订管理', '菜单管理与价格设置', '点餐下单与厨房联动', '挂房账与独立结算', '餐饮营收统计与分析'] },
    ],
  },
  {
    title: '财务数据',
    desc: '精准的财务管控与多维数据分析，为经营决策提供数据支撑',
    color: 'from-[#059669] to-[#34D399]',
    items: [
      { icon: Wallet, name: '财务收银', desc: '多支付方式收银与账务管理', highlights: ['支持现金/微信/支付宝/银行卡/挂账', '合并账单与分账功能', '押金管理与退还', '发票开具记录', '班次交接与收银对账'] },
      { icon: BarChart3, name: '报表中心', desc: '多维度经营报表自动生成', highlights: ['日报/周报/月报自动生成', '营收报表（按房型/渠道/日期）', '入住率与 ADR 分析', '渠道贡献占比分析', '同比/环比数据对比，支持导出 Excel'] },
      { icon: FileCheck, name: '自动对账', desc: 'OTA 与渠道账单自动核对', highlights: ['自动拉取 OTA 账单数据', '系统订单与平台账单逐条比对', '差异标记与异常提醒', '支持携程/美团/飞猪等主流平台', '对账报告一键导出'] },
      { icon: Moon, name: '日结/夜审', desc: '每日营业数据自动审核与结转', highlights: ['自动汇总当日营收数据', '房费自动过账', '异常账目标记与处理', '夜审报告自动生成', '跨日交易自动处理'] },
      { icon: Monitor, name: '数据大屏', desc: '沉浸式数据可视化展示', highlights: ['全屏深色科技感设计', '实时入住率/营收/房态数据', '动态数字跳动效果', '多渠道营收占比图表', '适合大堂/会议室投屏展示'] },
    ],
  },
  {
    title: '渠道营销',
    desc: '全渠道分销与智能收益管理，最大化每间房的收入',
    color: 'from-[#D97706] to-[#FBBF24]',
    items: [
      { icon: Layers, name: '全渠道管理', desc: '一个后台管理所有销售渠道', highlights: ['统一管理携程/美团/飞猪/Booking 等 OTA', '房态/价格/库存实时同步', '订单自动导入，避免重复预订', '渠道佣金自动计算', '渠道表现对比分析'] },
      { icon: Globe, name: 'OTA 渠道', desc: 'OTA 平台深度对接与管理', highlights: ['各平台房量/价格独立配置', '自动关房/开房策略', '平台评分监控与提醒', '促销活动的创建与管理', '渠道订单专属处理流程'] },
      { icon: Smartphone, name: '直销渠道', desc: '降低渠道成本的直销体系建设', highlights: ['官网在线预订引擎', '微信公众号/小程序预订', '电话预订录入与管理', '上门散客登记', '直销会员专属价设置'] },
      { icon: Store, name: '小程序预订', desc: '微信小程序直连预订系统', highlights: ['品牌定制小程序模板', '房型展示与在线预订', '微信支付直连', '会员积分自动累计', '订单消息推送通知'] },
      { icon: TrendingUp, name: '收益管理', desc: 'AI 驱动的智能定价与收益优化', highlights: ['基于历史数据的房价预测', '淡旺季自动调价建议', '竞品价格监控', 'RevPAR 最大化策略', '收益日历与价格趋势图'] },
      { icon: Megaphone, name: '营销管理', desc: '多样化营销活动与促销工具', highlights: ['限时特惠/早鸟价/连住优惠', '优惠券发放与核销', '节日/主题活动配置', '营销效果追踪与分析', '会员专属活动推送'] },
      { icon: Share2, name: '分销系统', desc: '多层级分销网络管理', highlights: ['分销商注册与审核', '分销价格与佣金设置', '分销订单追踪与结算', '分销商业绩排行榜', '分销链接/二维码生成'] },
    ],
  },
  {
    title: '商城',
    desc: '拓展非房收入，打造酒店周边消费生态',
    color: 'from-[#EC4899] to-[#F472B6]',
    items: [
      { icon: Gift, name: '积分商城', desc: '会员积分兑换与运营', highlights: ['积分商品上架与管理', '纯积分/积分+现金兑换模式', '兑换订单处理与物流追踪', '积分活动（双倍积分/限时兑换）', '积分收支统计报表'] },
      { icon: ShoppingBag, name: '酒店商城', desc: '酒店周边商品在线售卖', highlights: ['商品分类管理与展示', '客房内扫码购物', '支持配送到房/快递发货', '库存管理与预警', '商城营收独立统计'] },
    ],
  },
  {
    title: '客户资源',
    desc: '深度管理企业客户与酒店配套资源',
    color: 'from-[#0891B2] to-[#22D3EE]',
    items: [
      { icon: Building2, name: '企业客户', desc: '协议企业与团队客户管理', highlights: ['企业客户档案与协议价管理', '团队预订与房间分配', '企业月结/挂账管理', '企业消费统计与排名', '销售跟进记录'] },
      { icon: Ticket, name: '门票娱乐', desc: '酒店配套娱乐与票务管理', highlights: ['景点门票代售管理', 'SPA/健身/泳池预约', '娱乐项目套餐配置', '票务库存与核销', '联票/套票组合销售'] },
      { icon: Package, name: '库存管理', desc: '酒店物资与消耗品管理', highlights: ['客房用品库存管理', '采购入库与领用出库', '库存预警与自动补货提醒', '供应商管理与比价', '月度消耗统计报表'] },
      { icon: Presentation, name: '会议室', desc: '会议室预订与宴会管理', highlights: ['会议室/宴会厅可视化预订', '场地布局配置', '设备租赁与茶歇服务', '会议账单与房费合并结算', '会议历史记录查询'] },
    ],
  },
  {
    title: '智能硬件',
    desc: 'IoT 设备集成，打造智慧酒店体验',
    color: 'from-[#4F46E5] to-[#818CF8]',
    items: [
      { icon: Lock, name: '智能门锁', desc: '无钥匙入住与远程门锁管理', highlights: ['入住自动生成密码/蓝牙钥匙', '退房自动失效，安全可控', '远程开门（前台/客人手机端）', '门锁电量监控与低电量预警', '开门记录查询与异常告警'] },
      { icon: MessageSquare, name: '消息中心', desc: '多渠道消息通知与触达', highlights: ['短信/微信/APP 推送通知', '预订确认/入住提醒/退房通知', '营销消息批量发送', '消息模板管理与变量替换', '发送记录与到达率统计'] },
    ],
  },
  {
    title: 'AI 产品矩阵',
    desc: 'AI 深度赋能酒店运营，从被动管理到主动智能',
    color: 'from-[#D4A853] to-[#F59E0B]',
    items: [
      { icon: BrainCircuit, name: 'AI 满房大师', desc: '喜雀核心 AI 产品，智能提升入住率', highlights: ['实时入住率监控与预测', 'AI 动态定价建议（基于供需/竞品/时段）', '空房自动推送到各渠道', '智能满房策略（尾房特价/连住优惠）', '营收预测与目标达成追踪', '与 PMS 系统数据实时互通'] },
      { icon: Sparkles, name: 'AI 助手', desc: '对话式智能运营顾问', highlights: ['自然语言查询运营数据', '营收趋势分析与预测', '运营问题诊断与建议', '竞品动态监控报告', '每日运营摘要自动推送'] },
      { icon: Settings, name: '系统设置', desc: '酒店信息与系统参数配置', highlights: ['酒店基础信息管理', '房型/价格/政策配置', '员工账号与权限管理', '通知偏好设置', '系统主题与外观定制'] },
    ],
  },
];

const platformFeatures = [
  { icon: Server, title: 'SaaS 多租户', desc: '一套系统服务多家酒店，数据隔离，独立运营' },
  { icon: Shield, title: '安全可靠', desc: '数据加密传输，自动备份，99.9% 可用性保障' },
  { icon: Clock, title: '时间授权', desc: '按年付费，到期提醒，灵活升降级' },
  { icon: Wifi, title: '多端适配', desc: 'PC / 平板 / 手机全端适配，随时随地管理' },
  { icon: CreditCard, title: '多支付方式', desc: '微信/支付宝/银行卡/现金/挂账全覆盖' },
  { icon: QrCode, title: '扫码即用', desc: '客人扫码预订/点餐/开门，无需下载 APP' },
  { icon: Headphones, title: '7x24 支持', desc: '专业技术支持团队，快速响应' },
  { icon: Zap, title: '极速上手', desc: '30 分钟完成部署，1 天培训即可上岗' },
];

export default function GuidePage() {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    featureGroups.forEach(g => { initial[g.title] = true; });
    return initial;
  });

  const toggleGroup = (title: string) => {
    setExpandedGroups(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    featureGroups.forEach(g => { all[g.title] = true; });
    setExpandedGroups(all);
  };

  const collapseAll = () => {
    const all: Record<string, boolean> = {};
    featureGroups.forEach(g => { all[g.title] = false; });
    setExpandedGroups(all);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      {/* Print styles */}
      <style>{`
        @media print {
          body { background: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .no-print { display: none !important; }
          .print-page { page-break-after: always; }
          .print-section { break-inside: avoid; }
          * { color: #1a1a1a !important; background: white !important; border-color: #e5e7eb !important; }
          .print-gold { color: #D4A853 !important; }
          .print-blue { color: #1E40AF !important; }
        }
      `}</style>

      {/* Action Bar - hidden on print */}
      <div className="no-print sticky top-0 z-50 bg-[#0a0e1a]/95 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-5 h-5 text-[#D4A853]" />
            <span className="text-white font-medium text-sm">喜雀 AIPMS · 功能介绍与使用指南</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={expandAll} className="px-3 py-1.5 text-xs text-[#94A3B8] hover:text-white border border-white/[0.1] rounded-lg transition-colors">
              全部展开
            </button>
            <button onClick={collapseAll} className="px-3 py-1.5 text-xs text-[#94A3B8] hover:text-white border border-white/[0.1] rounded-lg transition-colors">
              全部折叠
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#1E40AF] to-[#D4A853] text-white text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Printer className="w-4 h-4" />
              打印 / 保存为 PDF
            </button>
          </div>
        </div>
      </div>

      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e1a] via-[#0f1729] to-[#0a0e1a]" />
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#1E40AF]/15 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4A853]/10 rounded-full blur-[120px]" />
      </div>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 text-center print-page">
        <div className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A853]/10 border border-[#D4A853]/20 mb-8">
          <SparklesIcon className="w-4 h-4 text-[#D4A853]" />
          <span className="text-[#D4A853] text-sm font-medium">喜雀 AIPMS V1.0</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          智能酒店管理系统
          <br />
          <span className="bg-gradient-to-r from-[#3B82F6] to-[#D4A853] bg-clip-text text-transparent">
            功能介绍与使用指南
          </span>
        </h1>

        <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto mb-10">
          AI 驱动的一站式酒店管理平台，覆盖运营、宾客、财务、渠道、商城、硬件六大板块，
          无缝对接喜雀 AI 满房大师，让每一间房都不空置。
        </p>

        <div className="no-print flex flex-wrap justify-center gap-4 mb-10">
          {['33+ 功能模块', '9 大功能分组', 'AI 深度赋能', '全端适配'].map(tag => (
            <div key={tag} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-white">{tag}</span>
            </div>
          ))}
        </div>

        {/* Print tip */}
        <div className="no-print mt-6 p-4 rounded-xl bg-[#D4A853]/10 border border-[#D4A853]/20 max-w-lg mx-auto">
          <p className="text-[#D4A853] text-sm">
            点击右上角「打印 / 保存为 PDF」按钮，在打印对话框中选择「另存为 PDF」即可下载文档
          </p>
        </div>
      </section>

      {/* Document Info */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12 print-page">
        <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] print-section">
          <h2 className="text-xl font-bold text-white mb-6">文档信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ['产品名称', '喜雀 AIPMS 智能酒店管理系统'],
              ['版本', 'V1.0'],
              ['编制单位', '喜雀科技'],
              ['文档类型', '软件功能介绍与使用指南'],
              ['适用对象', '酒店管理者、前台运营人员、系统管理员'],
              ['更新日期', new Date().toLocaleDateString('zh-CN')],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center gap-3">
                <span className="text-[#94A3B8] text-sm min-w-[80px]">{label}</span>
                <span className="text-white text-sm font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12 print-page">
        <div className="print-section">
          <h2 className="text-2xl font-bold text-white text-center mb-3 no-print">平台核心能力</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {platformFeatures.map((feat) => (
              <div key={feat.title} className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1E40AF]/30 to-[#D4A853]/20 flex items-center justify-center mb-3">
                  <feat.icon className="w-5 h-5 text-[#D4A853]" />
                </div>
                <h3 className="text-white font-medium mb-1">{feat.title}</h3>
                <p className="text-[#94A3B8] text-sm">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Groups */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-3 no-print">全部功能模块</h2>
        <p className="text-[#94A3B8] text-center mb-10 no-print">9 大分组，33+ 功能模块，覆盖酒店运营全场景</p>

        <div className="space-y-4">
          {featureGroups.map((group) => (
            <div key={group.title} className="rounded-2xl bg-white/[0.02] border border-white/[0.06] overflow-hidden print-section">
              <button
                onClick={() => toggleGroup(group.title)}
                className="no-print w-full px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                    <Layers className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-white font-bold">{group.title}</h3>
                    <p className="text-[#94A3B8] text-xs">{group.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#64748B] text-xs">{group.items.length} 个模块</span>
                  {expandedGroups[group.title] ? <ChevronUp className="w-4 h-4 text-[#64748B]" /> : <ChevronDown className="w-4 h-4 text-[#64748B]" />}
                </div>
              </button>

              {/* Print header */}
              <div className="hidden print:block px-6 py-3 border-b border-gray-200">
                <h3 className="text-lg font-bold text-gray-900">{group.title}</h3>
                <p className="text-sm text-gray-500">{group.desc}</p>
              </div>

              {expandedGroups[group.title] && (
                <div className="px-6 pb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.items.map((item) => (
                      <div key={item.name} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-4 h-4 text-[#D4A853]" />
                          </div>
                          <div>
                            <h4 className="text-white font-medium text-sm">{item.name}</h4>
                            <p className="text-[#94A3B8] text-xs">{item.desc}</p>
                          </div>
                        </div>
                        <ul className="space-y-1 ml-11">
                          {item.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-[#CBD5E1]">
                              <ArrowRight className="w-3 h-3 text-[#D4A853] mt-0.5 flex-shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Usage Guide */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12 print-page">
        <div className="print-section">
          <h2 className="text-2xl font-bold text-white text-center mb-3 no-print">快速上手指南</h2>
          <p className="text-[#94A3B8] text-center mb-10 no-print">从注册到运营，4 步开启智能酒店管理</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: '01', title: '注册酒店', desc: '填写酒店基本信息，选择套餐，完成注册。支持免费版体验。', path: '/register' },
              { step: '02', title: '登录系统', desc: '选择或输入酒店名称，输入账号密码登录。', path: '/login' },
              { step: '03', title: '基础配置', desc: '配置房型、价格、政策等基础信息，导入房间数据。', path: '/settings' },
              { step: '04', title: '开始运营', desc: '管理房态、处理预订、开启 AI 满房大师提升收益。', path: '/' },
            ].map((item) => (
              <div key={item.step} className="relative p-5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="text-4xl font-bold text-white/[0.06] absolute top-3 right-3">{item.step}</div>
                <div className="relative z-10">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#1E40AF] to-[#D4A853] flex items-center justify-center mb-3">
                    <span className="text-white text-xs font-bold">{item.step}</span>
                  </div>
                  <h3 className="text-white font-bold mb-1">{item.title}</h3>
                  <p className="text-[#94A3B8] text-sm mb-2">{item.desc}</p>
                  <p className="text-[#D4A853] text-xs">路径：{item.path}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Login Info */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12 print-page">
        <div className="print-section p-8 rounded-2xl bg-gradient-to-br from-[#1E40AF]/10 to-[#D4A853]/10 border border-white/[0.08]">
          <h2 className="text-xl font-bold text-white mb-6 text-center">演示登录信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-white/[0.04]">
              <p className="text-[#94A3B8] text-sm mb-2">管理后台账号</p>
              <p className="text-white text-lg font-mono">admin</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/[0.04]">
              <p className="text-[#94A3B8] text-sm mb-2">手机号</p>
              <p className="text-white text-lg font-mono">13928457233</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/[0.04]">
              <p className="text-[#94A3B8] text-sm mb-2">统一密码</p>
              <p className="text-[#D4A853] text-lg font-mono font-bold">xq123456</p>
            </div>
          </div>
          <p className="text-[#64748B] text-xs text-center mt-4">
            超级管理后台：选择「超级管理后台·喜雀总部」登录，可管理所有酒店
          </p>
        </div>
      </section>

      {/* AI Integration */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12 print-page">
        <div className="print-section p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4A853] to-[#F59E0B] flex items-center justify-center">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI 满房大师 无缝对接</h2>
              <p className="text-[#94A3B8] text-sm">PMS 系统与 AI 满房大师数据实时互通</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: '数据互通', desc: '房态、预订、营收数据实时同步到 AI 满房大师，无需手动导入' },
              { title: '智能定价', desc: 'AI 根据入住率、竞品价格、时段自动计算最优房价' },
              { title: '自动推房', desc: '空房自动推送到各渠道，尾房智能特价，最大化入住率' },
              { title: '营收预测', desc: '基于历史数据与市场趋势，预测未来 7/14/30 天营收' },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <h3 className="text-[#D4A853] font-medium mb-2">{item.title}</h3>
                <p className="text-[#94A3B8] text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Model */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-12 print-page">
        <div className="print-section">
          <h2 className="text-2xl font-bold text-white text-center mb-3 no-print">商业模式与套餐</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: '免费版', price: '0 元/年', features: ['最多 20 间房', '核心运营功能', '基础报表', 'AI 助手（基础版）', '社区支持'], highlight: false },
              { name: '标准版', price: '2,980 元/年', features: ['最多 80 间房', '全部运营功能', '高级报表与对账', 'AI 满房大师（基础版）', '在线客服支持'], highlight: false },
              { name: '专业版', price: '5,980 元/年', features: ['最多 200 间房', '全部功能 + 商城', 'AI 满房大师（完整版）', '全渠道直连', '专属客户经理'], highlight: true },
              { name: '企业版', price: '9,980 元/年', features: ['不限房间数', '全部功能 + 定制', 'AI 满房大师（旗舰版）', 'API 开放平台', '7x24 专属技术支持'], highlight: false },
            ].map((plan) => (
              <div key={plan.name} className={`p-5 rounded-xl border ${plan.highlight ? 'bg-gradient-to-br from-[#D4A853]/10 to-[#1E40AF]/10 border-[#D4A853]/30' : 'bg-white/[0.03] border-white/[0.06]'}`}>
                {plan.highlight && <div className="text-[#D4A853] text-xs font-medium mb-2">推荐</div>}
                <h3 className="text-white font-bold text-lg">{plan.name}</h3>
                <p className="text-[#D4A853] font-bold text-xl mb-4">{plan.price}</p>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-[#94A3B8]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-[#64748B] text-sm">喜雀 AIPMS 智能酒店管理系统 &copy; 2024 喜雀科技</p>
          <p className="text-[#475569] text-xs mt-2">AI 驱动 · 让每一间房都不空置</p>
        </div>
      </footer>
    </div>
  );
}
