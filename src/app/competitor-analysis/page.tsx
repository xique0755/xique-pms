'use client';

import { useState } from 'react';
import {
  CheckCircle2, XCircle, AlertCircle, ChevronDown, ChevronRight,
  Star, TrendingUp, Zap, Shield, Target, Lightbulb, Award,
  BarChart3, Radio, ShoppingCart, Users, Cpu, CreditCard,
  MessageSquare, Smartphone, Globe, Building2, Brain, Lock
} from 'lucide-react';

// 功能对比数据
const comparisonData = [
  {
    category: '住宿管理',
    icon: Building2,
    color: '#3B82F6',
    features: [
      { name: '房态管理（日历/单日/渠道）', us: true, them: true, note: '双方均有' },
      { name: '房价管理（多渠道一键改价）', us: true, them: true, note: '双方均有' },
      { name: '订单管理', us: true, them: true, note: '双方均有' },
      { name: '房态分享（链接分享给业主/房东）', us: false, them: true, note: '可学习：方便业主远程查看' },
      { name: '房情表（远期房态决策）', us: false, them: true, note: '可学习：前置决策管理' },
      { name: '早餐管理（核销早餐权益）', us: false, them: true, note: '可学习：含早房型核销' },
      { name: '包栋管理（多房间打包售卖）', us: false, them: true, note: '可学习：度假/团建场景' },
      { name: '管家分配（管家服务统计）', us: false, them: true, note: '可学习：服务责任到人' },
      { name: '钟点房管理', us: true, them: true, note: '双方均有' },
      { name: '房务管理（保洁任务分配）', us: true, them: true, note: '双方均有' },
      { name: '前台交接班（收银汇总打印）', us: false, them: true, note: '重要：商务酒店刚需' },
      { name: '电子房价牌（在线生成分享）', us: false, them: true, note: '可学习：低成本品牌展示' },
      { name: '硬件对接（门锁/读卡器/打印机）', us: true, them: true, note: '双方均有' },
    ]
  },
  {
    category: '多渠道直连',
    icon: Globe,
    color: '#10B981',
    features: [
      { name: '途家民宿直连', us: false, them: true, note: '免费直连' },
      { name: '美团民宿直连', us: false, them: true, note: '免费直连' },
      { name: '小猪民宿直连', us: false, them: true, note: '免费直连' },
      { name: '木鸟民宿直连', us: false, them: true, note: '免费直连' },
      { name: '携程直连', us: false, them: true, note: '专业版免费' },
      { name: '飞猪直连', us: false, them: true, note: '专业版免费' },
      { name: 'Booking.com 直连', us: false, them: true, note: '需增购' },
      { name: 'Agoda 直连', us: false, them: true, note: '需增购' },
      { name: 'Expedia 直连', us: false, them: true, note: '需增购' },
      { name: 'IM 消息聚合（多渠道聊天整合）', us: false, them: true, note: '重要：多语言互译' },
      { name: '渠道统计（预订趋势/房价变化）', us: true, them: true, note: '双方均有' },
      { name: '全渠道聚合管理', us: true, them: false, note: '我们的优势：统一管理入口' },
    ]
  },
  {
    category: '多业态管理',
    icon: ShoppingCart,
    color: '#F59E0B',
    features: [
      { name: '餐饮管理（点单/桌位/挂账到房）', us: true, them: true, note: '双方均有' },
      { name: '商超管理（商品售卖/挂账到房）', us: true, them: true, note: '双方均有' },
      { name: '娱乐管理（门票/租赁预订）', us: true, them: true, note: '双方均有' },
      { name: '场地管理（会议室/露营地/宴会厅）', us: true, them: true, note: '双方均有' },
      { name: '自定义业态（临时消费项目）', us: false, them: true, note: '可学习：灵活扩展' },
      { name: '组合订单（多业态统一结账）', us: false, them: true, note: '可学习：一键结账' },
    ]
  },
  {
    category: '营销系统',
    icon: Radio,
    color: '#EC4899',
    features: [
      { name: '个性化装修（品牌微官网）', us: false, them: true, note: '可学习：品牌预订页' },
      { name: '微信小程序', us: true, them: true, note: '双方均有' },
      { name: '抖音直连（短视频/直播订房）', us: false, them: true, note: '重要：流量新渠道' },
      { name: '小红书店铺直连', us: false, them: true, note: '重要：种草营销' },
      { name: '预售券（住+X 套餐）', us: false, them: true, note: '可学习：打包售卖' },
      { name: '实物商品在线售卖', us: true, them: true, note: '双方均有（商城）' },
      { name: '分销管理（佣金/分销员）', us: true, them: true, note: '双方均有' },
      { name: '营销活动（抽奖/连住优惠）', us: true, them: true, note: '双方均有' },
    ]
  },
  {
    category: '客户/会员',
    icon: Users,
    color: '#8B5CF6',
    features: [
      { name: '客户标签', us: true, them: true, note: '双方均有' },
      { name: '短信通知（入住前中后自动发送）', us: true, them: true, note: '双方均有' },
      { name: '企业客户（AR挂账/策略）', us: true, them: true, note: '双方均有' },
      { name: '会员等级（自动升级体系）', us: true, them: true, note: '双方均有' },
      { name: '会员卡（储值卡/折扣卡/权益卡）', us: true, them: true, note: '双方均有' },
      { name: '优惠券（抵房券/现金券/折扣券）', us: true, them: true, note: '双方均有' },
      { name: '储值（充值赠送礼包）', us: true, them: true, note: '双方均有' },
      { name: '积分体系（获取与消耗）', us: true, them: true, note: '双方均有' },
    ]
  },
  {
    category: '财务管理',
    icon: CreditCard,
    color: '#10B981',
    features: [
      { name: '经营报表', us: true, them: true, note: '双方均有' },
      { name: '夜审功能（多业态夜审/固化）', us: true, them: true, note: '双方均有' },
      { name: '资金监管', us: true, them: true, note: '双方均有' },
      { name: 'AR 账户（渠道一对多）', us: false, them: true, note: '可学习：协议单位管理' },
      { name: '记一笔（杂项记账）', us: false, them: true, note: '可学习：灵活记账' },
      { name: '发票管理', us: false, them: true, note: '重要：一站式发票管理' },
      { name: '自动对账', us: true, them: false, note: '我们的优势：自动核对' },
      { name: '数据大屏', us: true, them: false, note: '我们的优势：沉浸式展示' },
    ]
  },
  {
    category: '连锁/集团',
    icon: Award,
    color: '#D4A853',
    features: [
      { name: '门店管理', us: true, them: true, note: '双方均有（超级管理后台）' },
      { name: '集团员工权限', us: true, them: true, note: '双方均有' },
      { name: '中央预订', us: false, them: true, note: '可学习：跨门店房态查看' },
      { name: '集团微官网', us: false, them: true, note: '可学习：品牌集合页' },
      { name: '集团会员体系', us: true, them: true, note: '双方均有' },
      { name: '集团收款统一', us: false, them: true, note: '可学习：统一支付' },
      { name: '集团报表', us: true, them: true, note: '双方均有' },
      { name: '品牌官网定制', us: false, them: true, note: '可学习：品牌登录页' },
      { name: '时间授权管理', us: true, them: false, note: '我们的优势：灵活授权' },
    ]
  },
  {
    category: 'AI 工具',
    icon: Brain,
    color: '#6366F1',
    features: [
      { name: 'AI 智能定价', us: true, them: true, note: '双方均有（AI满房大师）' },
      { name: 'AI 直播（实景/数字人）', us: false, them: true, note: '可学习：抖音/携程直播' },
      { name: 'AI 写笔记（NFC+小红书）', us: false, them: true, note: '创新：碰一碰发笔记' },
      { name: 'AI 智能评价（自动回复）', us: false, them: true, note: '重要：口碑管理' },
      { name: 'AI 助手（对话式运营分析）', us: true, them: false, note: '我们的优势：智能问答' },
      { name: 'AI 满房大师（尾房特价/推房）', us: true, them: false, note: '我们的核心优势' },
    ]
  },
  {
    category: '智能硬件',
    icon: Cpu,
    color: '#64748B',
    features: [
      { name: '身份证读卡器', us: true, them: true, note: '双方均有' },
      { name: '自助入住机', us: true, them: true, note: '双方均有' },
      { name: '智能门锁', us: true, them: true, note: '双方均有' },
      { name: '发卡机/房卡系统', us: true, them: true, note: '双方均有' },
      { name: '智能餐饮点单机', us: false, them: true, note: '可学习：餐饮硬件' },
      { name: '扫码设备（盒子/枪）', us: false, them: true, note: '可学习：收银硬件' },
      { name: '小票打印机', us: false, them: true, note: '可学习：后厨打印' },
      { name: '智能充电桩', us: false, them: true, note: '创新：新能源配套' },
    ]
  },
  {
    category: '支付工具',
    icon: CreditCard,
    color: '#059669',
    features: [
      { name: '扫码付', us: true, them: true, note: '双方均有' },
      { name: '扫码牌收款（多场景）', us: false, them: true, note: '可学习：前台/餐饮/商超' },
      { name: '收款码（在线生成）', us: false, them: true, note: '可学习：线上发送' },
    ]
  },
  {
    category: 'SCRM 私域运营',
    icon: MessageSquare,
    color: '#07C160',
    features: [
      { name: '企业微信客户互通', us: false, them: true, note: '重要：私域流量' },
      { name: '活码获客', us: false, them: true, note: '可学习：引流获客' },
      { name: '微信群管理', us: false, them: true, note: '可学习：社群运营' },
      { name: '微信客服', us: false, them: true, note: '可学习：一对一触达' },
      { name: '商品橱窗', us: false, them: true, note: '可学习：商品分享' },
      { name: '任务管理', us: false, them: true, note: '可学习：客户跟进' },
    ]
  },
  {
    category: '移动管理',
    icon: Smartphone,
    color: '#3B82F6',
    features: [
      { name: '手机 APP', us: false, them: true, note: '可学习：原生APP体验' },
      { name: '移动端 H5 适配', us: true, them: true, note: '我们的优势：响应式' },
    ]
  },
  {
    category: '市场分析',
    icon: BarChart3,
    color: '#F97316',
    features: [
      { name: '数据雷达（行业数据洞察）', us: false, them: true, note: '可学习：区域经营指标' },
      { name: '收益管理（动态定价）', us: true, them: false, note: '我们的优势' },
    ]
  },
  {
    category: '开放平台',
    icon: Lock,
    color: '#6366F1',
    features: [
      { name: 'PMS 直连接口', us: false, them: true, note: '可学习：渠道开放' },
      { name: '自助入住机接口', us: false, them: true, note: '可学习：设备开放' },
      { name: '客控系统接口', us: false, them: true, note: '可学习：客房智控' },
    ]
  },
];

// 统计数据
const totalFeatures = comparisonData.reduce((sum, cat) => sum + cat.features.length, 0);
const bothHave = comparisonData.reduce((sum, cat) => sum + cat.features.filter(f => f.us && f.them).length, 0);
const themOnly = comparisonData.reduce((sum, cat) => sum + cat.features.filter(f => !f.us && f.them).length, 0);
const usOnly = comparisonData.reduce((sum, cat) => sum + cat.features.filter(f => f.us && !f.them).length, 0);

export default function CompetitorAnalysisPage() {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['住宿管理']));
  const [filter, setFilter] = useState<'all' | 'gap' | 'advantage'>('all');

  const toggleCategory = (category: string) => {
    const next = new Set(expandedCategories);
    if (next.has(category)) next.delete(category);
    else next.add(category);
    setExpandedCategories(next);
  };

  const expandAll = () => {
    setExpandedCategories(new Set(comparisonData.map(c => c.category)));
  };

  const collapseAll = () => {
    setExpandedCategories(new Set());
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1A1F2E] to-[#2D3548] text-white py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4A853] to-[#F59E0B] flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">竞品功能对比分析</h1>
              <p className="text-sm text-[#94A3B8]">喜雀AIPMS vs 订单来了（2025年12月版）</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* 总览统计 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-3xl font-bold text-[#1A1F2E]">{totalFeatures}</div>
            <div className="text-sm text-[#6B7280] mt-1">对比功能总数</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-3xl font-bold text-[#10B981]">{bothHave}</div>
            <div className="text-sm text-[#6B7280] mt-1">双方均有</div>
            <div className="text-xs text-[#10B981] mt-1">覆盖率 {Math.round(bothHave / totalFeatures * 100)}%</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-3xl font-bold text-[#F59E0B]">{themOnly}</div>
            <div className="text-sm text-[#6B7280] mt-1">对方有 / 我们缺</div>
            <div className="text-xs text-[#F59E0B] mt-1">待补齐 {Math.round(themOnly / totalFeatures * 100)}%</div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="text-3xl font-bold text-[#D4A853]">{usOnly}</div>
            <div className="text-sm text-[#6B7280] mt-1">我们有 / 对方缺</div>
            <div className="text-xs text-[#D4A853] mt-1">差异化优势</div>
          </div>
        </div>

        {/* 我们的核心优势 */}
        <div className="bg-gradient-to-br from-[#D4A853]/10 to-[#F59E0B]/5 rounded-2xl p-6 mb-8 border border-[#D4A853]/20">
          <h2 className="text-lg font-bold text-[#1A1F2E] mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#D4A853]" />
            喜雀AIPMS 差异化优势（{usOnly} 项）
          </h2>
          <div className="grid md:grid-cols-2 gap-3">
            {comparisonData.flatMap(cat =>
              cat.features
                .filter(f => f.us && !f.them)
                .map(f => (
                  <div key={f.name} className="flex items-center gap-2 bg-white/80 rounded-lg px-3 py-2">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A853] shrink-0" />
                    <span className="text-sm font-medium text-[#1A1F2E]">{f.name}</span>
                    <span className="text-xs text-[#6B7280] ml-auto">{f.note}</span>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* 待补齐功能 - 按优先级 */}
        <div className="bg-gradient-to-br from-[#F59E0B]/10 to-[#EF4444]/5 rounded-2xl p-6 mb-8 border border-[#F59E0B]/20">
          <h2 className="text-lg font-bold text-[#1A1F2E] mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#F59E0B]" />
            待补齐功能（{themOnly} 项）- 按优先级排序
          </h2>
          <p className="text-sm text-[#6B7280] mb-4">以下是订单来了有但我们缺失的功能，按商业价值排序</p>

          <div className="space-y-4">
            {/* P0 - 必须补齐 */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-[#EF4444] text-white text-xs font-bold rounded">P0</span>
                <span className="text-sm font-bold text-[#1A1F2E]">核心缺失 - 直接影响竞争力</span>
              </div>
              <div className="grid md:grid-cols-2 gap-2 ml-6">
                {[
                  { name: '前台交接班', reason: '商务酒店刚需，每日必用' },
                  { name: '发票管理', reason: '财务合规必备' },
                  { name: '抖音直连', reason: '流量新渠道，年轻客群' },
                  { name: '小红书店铺直连', reason: '种草营销核心阵地' },
                  { name: 'IM 消息聚合', reason: '多渠道客服效率' },
                  { name: '企业微信 SCRM', reason: '私域流量运营核心' },
                  { name: 'OTA 渠道直连（携程/飞猪等）', reason: '订单自动同步，防超售' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2 bg-white/80 rounded-lg px-3 py-2">
                    <XCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-[#1A1F2E]">{item.name}</div>
                      <div className="text-xs text-[#6B7280]">{item.reason}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* P1 - 重要 */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-[#F59E0B] text-white text-xs font-bold rounded">P1</span>
                <span className="text-sm font-bold text-[#1A1F2E]">重要功能 - 提升产品完整度</span>
              </div>
              <div className="grid md:grid-cols-2 gap-2 ml-6">
                {[
                  { name: '房态分享', reason: '业主/房东远程查看' },
                  { name: '房情表', reason: '远期房态决策' },
                  { name: '早餐管理', reason: '含早房型核销' },
                  { name: '包栋管理', reason: '度假/团建场景' },
                  { name: '管家分配', reason: '服务责任到人' },
                  { name: '电子房价牌', reason: '低成本品牌展示' },
                  { name: 'AR 账户', reason: '协议单位管理' },
                  { name: '预售券', reason: '打包售卖' },
                  { name: '个性化装修', reason: '品牌微官网' },
                  { name: 'AI 智能评价', reason: '口碑管理自动化' },
                  { name: '数据雷达', reason: '行业数据洞察' },
                  { name: '中央预订', reason: '集团跨门店' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2 bg-white/80 rounded-lg px-3 py-2">
                    <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-[#1A1F2E]">{item.name}</div>
                      <div className="text-xs text-[#6B7280]">{item.reason}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* P2 - 锦上添花 */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-[#3B82F6] text-white text-xs font-bold rounded">P2</span>
                <span className="text-sm font-bold text-[#1A1F2E]">锦上添花 - 差异化创新</span>
              </div>
              <div className="grid md:grid-cols-2 gap-2 ml-6">
                {[
                  { name: 'AI 直播（实景/数字人）', reason: '抖音/携程直播' },
                  { name: 'AI 碰一碰写笔记', reason: 'NFC+小红书创新' },
                  { name: '智能充电桩', reason: '新能源配套' },
                  { name: '活码获客', reason: '引流获客' },
                  { name: '微信群管理', reason: '社群运营' },
                  { name: '开放平台 API', reason: '生态扩展' },
                ].map(item => (
                  <div key={item.name} className="flex items-start gap-2 bg-white/80 rounded-lg px-3 py-2">
                    <Lightbulb className="w-4 h-4 text-[#3B82F6] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-[#1A1F2E]">{item.name}</div>
                      <div className="text-xs text-[#6B7280]">{item.reason}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 详细对比 */}
        <div className="bg-white rounded-2xl shadow-sm mb-8">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#1A1F2E]">逐功能详细对比</h2>
            <div className="flex gap-2">
              <button onClick={expandAll} className="text-xs text-[#D4A853] hover:underline">全部展开</button>
              <span className="text-gray-300">|</span>
              <button onClick={collapseAll} className="text-xs text-[#6B7280] hover:underline">全部收起</button>
            </div>
          </div>

          <div className="divide-y divide-gray-50">
            {comparisonData.map(category => {
              const isExpanded = expandedCategories.has(category.category);
              const Icon = category.icon;
              const catTotal = category.features.length;
              const catBoth = category.features.filter(f => f.us && f.them).length;
              const catGap = category.features.filter(f => !f.us && f.them).length;
              const catAdv = category.features.filter(f => f.us && !f.them).length;

              return (
                <div key={category.category}>
                  <button
                    onClick={() => toggleCategory(category.category)}
                    className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors text-left"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: category.color + '15' }}>
                      <Icon className="w-4 h-4" style={{ color: category.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-[#1A1F2E]">{category.category}</div>
                      <div className="text-xs text-[#6B7280]">
                        共 {catTotal} 项 · 共有 {catBoth} · 缺失 {catGap} · 优势 {catAdv}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(catBoth / catTotal) * 100}%`,
                            backgroundColor: category.color
                          }}
                        />
                      </div>
                      <span className="text-xs text-[#6B7280] w-8">{Math.round(catBoth / catTotal * 100)}%</span>
                      {isExpanded ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 pb-4">
                      <div className="bg-gray-50 rounded-xl overflow-hidden">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="text-xs text-[#6B7280]">
                              <th className="text-left py-2 px-3 font-medium">功能</th>
                              <th className="text-center py-2 px-2 font-medium w-16">喜雀</th>
                              <th className="text-center py-2 px-2 font-medium w-16">订单来了</th>
                              <th className="text-left py-2 px-3 font-medium">备注</th>
                            </tr>
                          </thead>
                          <tbody>
                            {category.features.map((feature, idx) => (
                              <tr key={idx} className="border-t border-gray-100">
                                <td className="py-2 px-3 text-[#1A1F2E]">{feature.name}</td>
                                <td className="py-2 px-2 text-center">
                                  {feature.us ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] inline" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-gray-300 inline" />
                                  )}
                                </td>
                                <td className="py-2 px-2 text-center">
                                  {feature.them ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] inline" />
                                  ) : (
                                    <XCircle className="w-4 h-4 text-gray-300 inline" />
                                  )}
                                </td>
                                <td className="py-2 px-3 text-xs text-[#6B7280]">{feature.note}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 定价对比 */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-bold text-[#1A1F2E] mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#D4A853]" />
            定价策略参考（订单来了）
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="border border-gray-200 rounded-xl p-4">
              <div className="text-sm font-bold text-[#1A1F2E] mb-1">基础版</div>
              <div className="text-2xl font-bold text-[#10B981]">免费</div>
              <div className="text-xs text-[#6B7280] mt-1">赠送 5000 间夜/年</div>
              <div className="text-xs text-[#6B7280]">超出 399 元/年</div>
            </div>
            <div className="border border-[#D4A853] rounded-xl p-4 bg-[#D4A853]/5">
              <div className="text-sm font-bold text-[#1A1F2E] mb-1">专业版</div>
              <div className="text-lg font-bold text-[#D4A853]">3,998 元/店/年</div>
              <div className="text-xs text-[#6B7280] mt-1">永久购买 16,800 元</div>
              <div className="text-xs text-[#6B7280]">适合度假酒店/民宿</div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4">
              <div className="text-sm font-bold text-[#1A1F2E] mb-1">商务版</div>
              <div className="text-lg font-bold text-[#1A1F2E]">2,000 + 100 元/间/年</div>
              <div className="text-xs text-[#6B7280] mt-1">首年 2000 元 + 实施费</div>
              <div className="text-xs text-[#6B7280]">适合城市商务酒店</div>
            </div>
            <div className="border border-gray-200 rounded-xl p-4">
              <div className="text-sm font-bold text-[#1A1F2E] mb-1">集团版</div>
              <div className="text-lg font-bold text-[#1A1F2E]">定制报价</div>
              <div className="text-xs text-[#6B7280] mt-1">连锁型酒店/品牌</div>
            </div>
          </div>
          <div className="mt-4 p-3 bg-[#F8F7F4] rounded-lg">
            <p className="text-sm text-[#6B7280]">
              <strong className="text-[#1A1F2E]">增购服务参考：</strong>
              携程直连 1,980 元/年 · 飞猪直连 980 元/年 · Booking 1,998 元/年 ·
              AI 直播 15,000 元/年 · AI 数字人 30,000 元/年 · AI 评价 1,998 元/年 ·
              数据雷达 999 元/年 · SCRM 3,800 元/年 · 电子房价牌 399 元/年
            </p>
          </div>
        </div>

        {/* 建议 */}
        <div className="bg-gradient-to-br from-[#1A1F2E] to-[#2D3548] rounded-2xl p-6 text-white">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#D4A853]" />
            优化建议
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="font-bold text-[#D4A853] mb-2">短期（1-2 周）</h3>
              <ul className="text-sm text-[#94A3B8] space-y-1">
                <li>1. 补齐前台交接班功能</li>
                <li>2. 添加发票管理模块</li>
                <li>3. 增加房态分享链接功能</li>
                <li>4. 完善早餐管理核销</li>
                <li>5. 添加记一笔杂项记账</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="font-bold text-[#D4A853] mb-2">中期（1-2 月）</h3>
              <ul className="text-sm text-[#94A3B8] space-y-1">
                <li>1. 对接 OTA 渠道直连（携程/飞猪）</li>
                <li>2. 开发抖音/小红书直连</li>
                <li>3. 实现 IM 消息聚合</li>
                <li>4. 添加预售券/组合订单</li>
                <li>5. 开发 AI 智能评价回复</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="font-bold text-[#D4A853] mb-2">长期（3-6 月）</h3>
              <ul className="text-sm text-[#94A3B8] space-y-1">
                <li>1. 企业微信 SCRM 集成</li>
                <li>2. 开放平台 API 接口</li>
                <li>3. AI 直播/数字人能力</li>
                <li>4. 数据雷达市场分析</li>
                <li>5. 原生移动 APP 开发</li>
              </ul>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <h3 className="font-bold text-[#D4A853] mb-2">差异化方向</h3>
              <ul className="text-sm text-[#94A3B8] space-y-1">
                <li>1. 深化 AI 满房大师能力</li>
                <li>2. 强化数据大屏可视化</li>
                <li>3. 打造 AI 对话式运营助手</li>
                <li>4. 时间授权 SaaS 模式</li>
                <li>5. 全渠道自动对账系统</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
