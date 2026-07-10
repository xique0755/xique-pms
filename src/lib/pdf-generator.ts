import PDFDocument from 'pdfkit';
import fs from 'fs';

const FONT_PATH = '/usr/share/fonts/truetype/wqy/wqy-microhei.ttc';
const FONT_NAME = 'WenQuanYi Micro Hei';

export function generateIntroPDF(): Buffer {
  const doc = new PDFDocument({ 
    size: 'A4', 
    margins: { top: 60, bottom: 60, left: 55, right: 55 },
    bufferPages: true,
    info: {
      Title: 'XiQue AIPMS - Hotel Management System Guide',
      Author: 'XiQue Tech',
      Subject: 'Software Introduction',
    }
  });

  // Register Chinese font
  doc.registerFont('Chinese', FONT_PATH, FONT_NAME);

  const buffers: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => buffers.push(chunk));

  // Colors
  const gold = '#D4A853';
  const darkBlue = '#1E40AF';
  const darkBg = '#1A1F2E';
  const textPrimary = '#1A1F2E';
  const textSecondary = '#6B7280';
  const accentGreen = '#059669';
  const accentPurple = '#7C3AED';
  const accentOrange = '#D97706';
  const accentPink = '#EC4899';
  const accentCyan = '#0891B2';
  const accentIndigo = '#4F46E5';

  const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  
  function drawGoldLine(y?: number) {
    const yPos = y || doc.y;
    doc.moveTo(doc.page.margins.left, yPos)
       .lineTo(doc.page.margins.left + pageWidth, yPos)
       .strokeColor(gold).lineWidth(1.5).stroke();
    doc.y = yPos + 10;
  }

  function drawSectionHeader(title: string, color: string) {
    if (doc.y > 680) doc.addPage();
    doc.y += 10;
    doc.rect(doc.page.margins.left, doc.y, 4, 22).fill(color);
    doc.fontSize(16).fillColor(textPrimary).font('Chinese').text(title, doc.page.margins.left + 12, doc.y - 2);
    doc.y += 28;
    drawGoldLine();
  }

  function drawFeatureItem(name: string, desc: string, highlights: string[]) {
    if (doc.y > 700) doc.addPage();
    doc.fontSize(11).fillColor(darkBlue).font('Chinese').text(name, doc.page.margins.left + 8, doc.y);
    doc.y += 2;
    doc.fontSize(9).fillColor(textSecondary).font('Chinese').text(desc, doc.page.margins.left + 8, doc.y);
    doc.y += 4;
    highlights.forEach(h => {
      if (doc.y > 740) doc.addPage();
      doc.fontSize(8.5).fillColor(textPrimary).font('Chinese')
         .text(`    - ${h}`, doc.page.margins.left + 16, doc.y, { width: pageWidth - 40 });
      doc.y += 2;
    });
    doc.y += 8;
  }

  // ============ PAGE 1: COVER ============
  doc.rect(0, 0, doc.page.width, 280).fill(darkBg);
  doc.rect(0, 280, doc.page.width, 3).fill(gold);
  
  doc.fontSize(32).fillColor(gold).font('Chinese').text('喜雀 AIPMS', 55, 80, { align: 'center', width: pageWidth });
  doc.fontSize(14).fillColor('#94A3B8').font('Chinese').text('智能酒店管理系统', 55, 125, { align: 'center', width: pageWidth });
  doc.fontSize(20).fillColor('#FFFFFF').font('Chinese').text('功能介绍与使用指南', 55, 160, { align: 'center', width: pageWidth });
  doc.fontSize(11).fillColor('#94A3B8').font('Chinese').text('AI 驱动 · 让每一间房都不空置', 55, 200, { align: 'center', width: pageWidth });

  doc.y = 320;
  doc.fontSize(12).fillColor(textPrimary).font('Chinese').text('文档信息', doc.page.margins.left, doc.y);
  doc.y += 20;
  
  const infoItems = [
    ['产品名称', '喜雀 AIPMS 智能酒店管理系统'],
    ['版本', 'V1.0'],
    ['编制单位', '喜雀科技'],
    ['文档类型', '软件功能介绍与使用指南'],
    ['适用对象', '酒店管理者、前台运营人员、系统管理员'],
  ];
  
  infoItems.forEach(([label, value]) => {
    doc.fontSize(10).fillColor(textSecondary).font('Chinese').text(`${label}：`, doc.page.margins.left, doc.y, { continued: true });
    doc.fillColor(textPrimary).font('Chinese').text(value);
    doc.y += 6;
  });

  doc.y += 20;
  drawGoldLine();
  doc.y += 10;

  doc.fontSize(12).fillColor(textPrimary).font('Chinese').text('系统概览', doc.page.margins.left, doc.y);
  doc.y += 20;
  
  const stats = [
    ['33+', '功能模块'],
    ['9', '大功能分组'],
    ['AI', '深度赋能'],
    ['全端', '适配'],
  ];
  
  const statWidth = pageWidth / 4;
  stats.forEach(([num, label], i) => {
    const x = doc.page.margins.left + i * statWidth;
    doc.fontSize(22).fillColor(gold).font('Chinese').text(num, x, doc.y, { width: statWidth, align: 'center' });
    doc.fontSize(9).fillColor(textSecondary).font('Chinese').text(label, x, doc.y + 28, { width: statWidth, align: 'center' });
  });
  doc.y += 60;

  // ============ PAGE 2: PLATFORM CAPABILITIES ============
  doc.addPage();
  drawSectionHeader('平台核心能力', darkBlue);
  doc.y += 5;

  const platformCaps = [
    ['SaaS 多租户', '一套系统服务多家酒店，数据完全隔离，各酒店独立运营，超级管理后台统一管理。'],
    ['安全可靠', '数据加密传输（HTTPS），自动备份，99.9% 可用性保障，多机房容灾。'],
    ['时间授权', '按年付费模式，到期自动提醒，支持灵活升降级，免费版可体验核心功能。'],
    ['多端适配', 'PC / 平板 / 手机全端响应式设计，微信内置浏览器完美兼容，随时随地管理。'],
    ['多支付方式', '微信/支付宝/银行卡/现金/挂账全覆盖，支持合并支付与分账。'],
    ['扫码即用', '客人扫码预订/点餐/开门，无需下载 APP，降低使用门槛。'],
    ['7x24 支持', '专业技术支持团队，快速响应，在线工单+电话双通道。'],
    ['极速上手', '30 分钟完成部署，1 天培训即可上岗，零 IT 基础也能轻松使用。'],
  ];

  platformCaps.forEach(([title, desc]) => {
    if (doc.y > 740) doc.addPage();
    doc.fontSize(10).fillColor(darkBlue).font('Chinese').text(title, doc.page.margins.left + 5, doc.y);
    doc.fontSize(9).fillColor(textSecondary).font('Chinese').text(desc, doc.page.margins.left + 5, doc.y + 14, { width: pageWidth - 20 });
    doc.y += 38;
  });

  // ============ FEATURE GROUPS ============
  const featureGroups = [
    {
      title: '一、核心运营',
      desc: '酒店日常运营的四大核心模块，覆盖从前台到后台的全流程管理',
      color: darkBlue,
      items: [
        { name: '1. 运营总览', desc: '一屏掌握酒店全局运营状态', highlights: ['今日入住/退房/在住房数统计', '实时营收数据与趋势图表', '房态分布可视化（饼图/柱状图）', '最新预订动态实时刷新', '快捷操作入口，一键直达常用功能'] },
        { name: '2. 房态管理', desc: '按楼层可视化展示所有房间状态', highlights: ['楼层平面图式房态展示', '颜色编码区分状态（空闲/已入住/待清洁/维修/已预订）', '支持按房型、楼层、状态筛选', '点击房间查看详情或快速操作', '一键切换房态，支持批量操作'] },
        { name: '3. 预订管理', desc: '全渠道预订统一管理', highlights: ['预订列表支持多条件筛选', '状态标签（确认/待确认/已取消/已完成）', '新建预订表单（客人信息+房型+日期）', '预订来源追踪（OTA/直销/电话/上门）', '预订修改、取消、备注功能'] },
        { name: '4. 入住/退房', desc: '高效办理客人入住与退房手续', highlights: ['快速入住登记（扫码/手动录入证件）', '房间分配与换房操作', '押金收取与记录', '快速退房与账单结算', '团队批量入住/退房支持'] },
      ],
    },
    {
      title: '二、宾客服务',
      desc: '以客人为中心的全方位服务体系，提升入住体验与满意度',
      color: accentPurple,
      items: [
        { name: '5. 宾客中心', desc: '完整的宾客档案与关系管理', highlights: ['宾客档案（联系方式、证件、偏好）', 'VIP 等级自动识别与标记', '历史入住记录与消费统计', '客人偏好记录（楼层/朝向/枕头类型）', '黑名单管理与风险提示'] },
        { name: '6. 会员中心', desc: '会员体系运营与权益管理', highlights: ['会员等级体系（普通/银卡/金卡/钻石）', '积分累计与兑换规则配置', '会员专属价格与权益设置', '会员充值与消费记录', '生日/纪念日自动关怀提醒'] },
        { name: '7. 管家服务', desc: '客房服务请求与任务调度', highlights: ['客人服务请求在线提交', '任务自动分配与优先级排序', '清洁/维修/送餐/叫醒等服务类型', '服务进度实时追踪', '服务评价与反馈收集'] },
        { name: '8. 餐饮管理', desc: '酒店餐厅与吧台运营管理', highlights: ['餐桌/包间预订管理', '菜单管理与价格设置', '点餐下单与厨房联动', '挂房账与独立结算', '餐饮营收统计与分析'] },
      ],
    },
    {
      title: '三、财务数据',
      desc: '精准的财务管控与多维数据分析，为经营决策提供数据支撑',
      color: accentGreen,
      items: [
        { name: '9. 财务收银', desc: '多支付方式收银与账务管理', highlights: ['支持现金/微信/支付宝/银行卡/挂账', '合并账单与分账功能', '押金管理与退还', '发票开具记录', '班次交接与收银对账'] },
        { name: '10. 报表中心', desc: '多维度经营报表自动生成', highlights: ['日报/周报/月报自动生成', '营收报表（按房型/渠道/日期）', '入住率与 ADR 分析', '渠道贡献占比分析', '同比/环比数据对比，支持导出 Excel'] },
        { name: '11. 自动对账', desc: 'OTA 与渠道账单自动核对', highlights: ['自动拉取 OTA 账单数据', '系统订单与平台账单逐条比对', '差异标记与异常提醒', '支持携程/美团/飞猪等主流平台', '对账报告一键导出'] },
        { name: '12. 日结/夜审', desc: '每日营业数据自动审核与结转', highlights: ['自动汇总当日营收数据', '房费自动过账', '异常账目标记与处理', '夜审报告自动生成', '跨日交易自动处理'] },
        { name: '13. 数据大屏', desc: '沉浸式数据可视化展示', highlights: ['全屏深色科技感设计', '实时入住率/营收/房态数据', '动态数字跳动效果', '多渠道营收占比图表', '适合大堂/会议室投屏展示'] },
      ],
    },
    {
      title: '四、渠道营销',
      desc: '全渠道分销与智能收益管理，最大化每间房的收入',
      color: accentOrange,
      items: [
        { name: '14. 全渠道管理', desc: '一个后台管理所有销售渠道', highlights: ['统一管理携程/美团/飞猪/Booking 等 OTA', '房态/价格/库存实时同步', '订单自动导入，避免重复预订', '渠道佣金自动计算', '渠道表现对比分析'] },
        { name: '15. OTA 渠道', desc: 'OTA 平台深度对接与管理', highlights: ['各平台房量/价格独立配置', '自动关房/开房策略', '平台评分监控与提醒', '促销活动的创建与管理', '渠道订单专属处理流程'] },
        { name: '16. 直销渠道', desc: '降低渠道成本的直销体系建设', highlights: ['官网在线预订引擎', '微信公众号/小程序预订', '电话预订录入与管理', '上门散客登记', '直销会员专属价设置'] },
        { name: '17. 小程序预订', desc: '微信小程序直连预订系统', highlights: ['品牌定制小程序模板', '房型展示与在线预订', '微信支付直连', '会员积分自动累计', '订单消息推送通知'] },
        { name: '18. 收益管理', desc: 'AI 驱动的智能定价与收益优化', highlights: ['基于历史数据的房价预测', '淡旺季自动调价建议', '竞品价格监控', 'RevPAR 最大化策略', '收益日历与价格趋势图'] },
        { name: '19. 营销管理', desc: '多样化营销活动与促销工具', highlights: ['限时特惠/早鸟价/连住优惠', '优惠券发放与核销', '节日/主题活动配置', '营销效果追踪与分析', '会员专属活动推送'] },
        { name: '20. 分销系统', desc: '多层级分销网络管理', highlights: ['分销商注册与审核', '分销价格与佣金设置', '分销订单追踪与结算', '分销商业绩排行榜', '分销链接/二维码生成'] },
      ],
    },
    {
      title: '五、商城',
      desc: '拓展非房收入，打造酒店周边消费生态',
      color: accentPink,
      items: [
        { name: '21. 积分商城', desc: '会员积分兑换与运营', highlights: ['积分商品上架与管理', '纯积分/积分+现金兑换模式', '兑换订单处理与物流追踪', '积分活动（双倍积分/限时兑换）', '积分收支统计报表'] },
        { name: '22. 酒店商城', desc: '酒店周边商品在线售卖', highlights: ['商品分类管理与展示', '客房内扫码购物', '支持配送到房/快递发货', '库存管理与预警', '商城营收独立统计'] },
      ],
    },
    {
      title: '六、客户资源',
      desc: '深度管理企业客户与酒店配套资源',
      color: accentCyan,
      items: [
        { name: '23. 企业客户', desc: '协议企业与团队客户管理', highlights: ['企业客户档案与协议价管理', '团队预订与房间分配', '企业月结/挂账管理', '企业消费统计与排名', '销售跟进记录'] },
        { name: '24. 门票娱乐', desc: '酒店配套娱乐与票务管理', highlights: ['景点门票代售管理', 'SPA/健身/泳池预约', '娱乐项目套餐配置', '票务库存与核销', '联票/套票组合销售'] },
        { name: '25. 库存管理', desc: '酒店物资与消耗品管理', highlights: ['客房用品库存管理', '采购入库与领用出库', '库存预警与自动补货提醒', '供应商管理与比价', '月度消耗统计报表'] },
        { name: '26. 会议室', desc: '会议室预订与宴会管理', highlights: ['会议室/宴会厅可视化预订', '场地布局配置', '设备租赁与茶歇服务', '会议账单与房费合并结算', '会议历史记录查询'] },
      ],
    },
    {
      title: '七、智能硬件',
      desc: 'IoT 设备集成，打造智慧酒店体验',
      color: accentIndigo,
      items: [
        { name: '27. 智能门锁', desc: '无钥匙入住与远程门锁管理', highlights: ['入住自动生成密码/蓝牙钥匙', '退房自动失效，安全可控', '远程开门（前台/客人手机端）', '门锁电量监控与低电量预警', '开门记录查询与异常告警'] },
        { name: '28. 消息中心', desc: '多渠道消息通知与触达', highlights: ['短信/微信/APP 推送通知', '预订确认/入住提醒/退房通知', '营销消息批量发送', '消息模板管理与变量替换', '发送记录与到达率统计'] },
      ],
    },
    {
      title: '八、AI 产品矩阵',
      desc: 'AI 深度赋能酒店运营，从被动管理到主动智能',
      color: gold,
      items: [
        { name: '29. AI 满房大师', desc: '喜雀核心 AI 产品，智能提升入住率', highlights: ['实时入住率监控与预测', 'AI 动态定价建议（基于供需/竞品/时段）', '空房自动推送到各渠道', '智能满房策略（尾房特价/连住优惠）', '营收预测与目标达成追踪', '与 PMS 系统数据实时互通'] },
        { name: '30. AI 助手', desc: '对话式智能运营顾问', highlights: ['自然语言查询运营数据', '营收趋势分析与预测', '运营问题诊断与建议', '竞品动态监控报告', '每日运营摘要自动推送'] },
        { name: '31. 系统设置', desc: '酒店信息与系统参数配置', highlights: ['酒店基础信息管理', '房型/价格/政策配置', '员工账号与权限管理', '通知偏好设置', '系统主题与外观定制'] },
      ],
    },
  ];

  featureGroups.forEach(group => {
    doc.addPage();
    drawSectionHeader(group.title, group.color);
    doc.fontSize(9).fillColor(textSecondary).font('Chinese').text(group.desc, doc.page.margins.left + 5, doc.y);
    doc.y += 15;
    group.items.forEach(item => {
      drawFeatureItem(item.name, item.desc, item.highlights);
    });
  });

  // ============ USAGE GUIDE ============
  doc.addPage();
  drawSectionHeader('快速上手指南', darkBlue);
  doc.y += 5;

  const steps = [
    { step: '第一步：注册酒店', items: ['访问系统注册页面（/register）', '填写酒店基本信息（名称、城市、地址、联系方式）', '选择房间数量与酒店类型', '选择套餐（免费版/标准版/专业版/企业版）', '提交注册，系统自动生成管理员账号'] },
    { step: '第二步：登录系统', items: ['访问登录页面（/login）', '选择或输入您的酒店名称', '输入账号（admin）或手机号', '输入密码（xq123456）', '点击登录，进入系统主界面'] },
    { step: '第三步：基础配置', items: ['进入「系统设置」配置酒店基本信息', '在「房态管理」中添加房间与房型', '设置房价与价格策略', '配置入住/退房政策', '设置员工账号与权限'] },
    { step: '第四步：开始运营', items: ['在「运营总览」查看实时数据', '在「预订管理」处理预订请求', '在「入住/退房」办理客人手续', '开启「AI 满房大师」智能提升收益', '在「报表中心」查看经营分析'] },
  ];

  steps.forEach(s => {
    if (doc.y > 700) doc.addPage();
    doc.fontSize(11).fillColor(darkBlue).font('Chinese').text(s.step, doc.page.margins.left + 5, doc.y);
    doc.y += 16;
    s.items.forEach(item => {
      doc.fontSize(9).fillColor(textPrimary).font('Chinese').text(`  - ${item}`, doc.page.margins.left + 12, doc.y);
      doc.y += 14;
    });
    doc.y += 10;
  });

  // ============ LOGIN INFO ============
  doc.y += 10;
  if (doc.y > 680) doc.addPage();
  drawSectionHeader('演示登录信息', gold);
  doc.y += 5;

  const loginInfo = [
    ['管理后台账号', 'admin'],
    ['手机号', '13928457233'],
    ['统一密码', 'xq123456'],
    ['超级管理后台', '选择「超级管理后台 · 喜雀总部」登录'],
  ];

  loginInfo.forEach(([label, value]) => {
    doc.fontSize(10).fillColor(textSecondary).font('Chinese').text(`${label}：`, doc.page.margins.left + 5, doc.y, { continued: true });
    doc.fillColor(textPrimary).font('Chinese').text(value);
    doc.y += 6;
  });

  // ============ AI INTEGRATION ============
  doc.y += 15;
  if (doc.y > 680) doc.addPage();
  drawSectionHeader('AI 满房大师 · 无缝对接', gold);
  doc.y += 5;

  doc.fontSize(9).fillColor(textSecondary).font('Chinese').text('PMS 系统与喜雀 AI 满房大师数据实时互通，核心能力：', doc.page.margins.left + 5, doc.y);
  doc.y += 18;

  const aiFeatures = [
    ['数据互通', '房态、预订、营收数据实时同步到 AI 满房大师，无需手动导入导出，系统间自动完成数据交换。'],
    ['智能定价', 'AI 根据入住率、竞品价格、时段、节假日等因素，自动计算最优房价建议，帮助收益最大化。'],
    ['自动推房', '空房自动推送到各 OTA 渠道，尾房智能特价处理，连住优惠自动配置，最大化入住率。'],
    ['营收预测', '基于历史数据与市场趋势，预测未来 7/14/30 天营收，辅助经营决策。'],
  ];

  aiFeatures.forEach(([title, desc]) => {
    if (doc.y > 740) doc.addPage();
    doc.fontSize(10).fillColor(gold).font('Chinese').text(title, doc.page.margins.left + 5, doc.y);
    doc.fontSize(9).fillColor(textPrimary).font('Chinese').text(desc, doc.page.margins.left + 5, doc.y + 14, { width: pageWidth - 20 });
    doc.y += 40;
  });

  // ============ BUSINESS MODEL ============
  doc.addPage();
  drawSectionHeader('商业模式与套餐', gold);
  doc.y += 5;

  const plans = [
    { name: '免费版', price: '0 元/年', features: ['最多 20 间房', '核心运营功能', '基础报表', 'AI 助手（基础版）', '社区支持'] },
    { name: '标准版', price: '2,980 元/年', features: ['最多 80 间房', '全部运营功能', '高级报表与对账', 'AI 满房大师（基础版）', '在线客服支持'] },
    { name: '专业版', price: '5,980 元/年', features: ['最多 200 间房', '全部功能 + 商城', 'AI 满房大师（完整版）', '全渠道直连', '专属客户经理'] },
    { name: '企业版', price: '9,980 元/年', features: ['不限房间数', '全部功能 + 定制', 'AI 满房大师（旗舰版）', 'API 开放平台', '7x24 专属技术支持'] },
  ];

  plans.forEach(plan => {
    if (doc.y > 680) doc.addPage();
    doc.fontSize(12).fillColor(darkBlue).font('Chinese').text(`${plan.name}  -  ${plan.price}`, doc.page.margins.left + 5, doc.y);
    doc.y += 16;
    plan.features.forEach(f => {
      doc.fontSize(9).fillColor(textPrimary).font('Chinese').text(`  - ${f}`, doc.page.margins.left + 12, doc.y);
      doc.y += 13;
    });
    doc.y += 10;
  });

  // ============ FOOTER ON ALL PAGES ============
  const pages = doc.bufferedPageRange();
  for (let i = 1; i < pages.count; i++) {
    doc.switchToPage(i);
    doc.moveTo(doc.page.margins.left, doc.page.height - 40)
       .lineTo(doc.page.margins.left + pageWidth, doc.page.height - 40)
       .strokeColor('#E5E7EB').lineWidth(0.5).stroke();
    doc.fontSize(7).fillColor(textSecondary).font('Chinese')
       .text('喜雀 AIPMS 智能酒店管理系统  |  喜雀科技  |  AI 驱动 · 让每一间房都不空置', 
             doc.page.margins.left, doc.page.height - 32, { width: pageWidth - 30, align: 'center' });
    doc.fontSize(8).fillColor(textSecondary).font('Chinese')
       .text(`${i} / ${pages.count - 1}`, doc.page.margins.left + pageWidth - 30, doc.page.height - 32, { width: 30, align: 'right' });
  }

  doc.end();
  return Buffer.concat(buffers);
}
