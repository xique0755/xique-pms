// 客户运维服务 - 客户档案、自动巡检、工单、到期提醒

export interface Customer {
  id: string;
  hotelName: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  city: string;
  address: string;
  roomCount: number;
  package: string;
  packageName: string;
  version: string;
  status: 'active' | 'warning' | 'expired' | 'suspended';
  contractStart: string;
  contractEnd: string;
  monthlyFee: number;
  totalPaid: number;
  creditBalance: number;
  lastActiveAt: string;
  systemStatus: 'online' | 'offline' | 'error';
  lastInspection: string;
  inspectionScore: number;
  serviceGroup: string;
  features: string[];
  usageData: {
    dailyActiveUsers: number;
    monthlyLogins: number;
    aiCallsToday: number;
    aiCallsMonth: number;
    topFeatures: { name: string; count: number }[];
  };
  tickets: {
    open: number;
    resolved: number;
    avgResponseTime: string;
  };
  notes: string[];
}

export interface Ticket {
  id: string;
  customerId: string;
  customerName: string;
  type: 'bug' | 'feature' | 'consult' | 'complaint';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'processing' | 'resolved' | 'closed';
  assignee: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  messages: {
    from: string;
    role: 'customer' | 'support' | 'system';
    content: string;
    time: string;
  }[];
}

export interface Inspection {
  id: string;
  customerId: string;
  customerName: string;
  time: string;
  score: number;
  status: 'healthy' | 'warning' | 'error';
  items: {
    name: string;
    status: 'pass' | 'warn' | 'fail';
    detail: string;
  }[];
}

// 模拟客户数据
const customers: Customer[] = [
  {
    id: 'CUS001',
    hotelName: '杭州西湖悦酒店',
    contactName: '王经理',
    contactPhone: '138****5678',
    contactEmail: 'wang@xihuyue.com',
    city: '杭州',
    address: '杭州市西湖区龙井路88号',
    roomCount: 120,
    package: 'professional',
    packageName: '专业版',
    version: 'v2.8.1',
    status: 'active',
    contractStart: '2026-01-01',
    contractEnd: '2026-12-31',
    monthlyFee: 1299,
    totalPaid: 15588,
    creditBalance: 8500,
    lastActiveAt: '2026-07-11 19:30',
    systemStatus: 'online',
    lastInspection: '2026-07-11 18:00',
    inspectionScore: 96,
    serviceGroup: '西湖悦酒店服务群',
    features: ['房态管理', '预订管理', '宾客中心', 'AI助手', '智能定价', '小红书碰一碰'],
    usageData: {
      dailyActiveUsers: 8,
      monthlyLogins: 234,
      aiCallsToday: 47,
      aiCallsMonth: 1250,
      topFeatures: [
        { name: '房态管理', count: 856 },
        { name: '预订管理', count: 623 },
        { name: 'AI助手', count: 412 },
        { name: '智能定价', count: 289 },
        { name: '小红书碰一碰', count: 156 },
      ],
    },
    tickets: { open: 1, resolved: 23, avgResponseTime: '2.3小时' },
    notes: ['2026-06-15 升级至专业版', '2026-03-20 开通小红书碰一碰'],
  },
  {
    id: 'CUS002',
    hotelName: '三亚海棠湾度假酒店',
    contactName: '李总',
    contactPhone: '139****2345',
    contactEmail: 'li@haitangbay.com',
    city: '三亚',
    address: '三亚市海棠区海棠湾路168号',
    roomCount: 280,
    package: 'flagship',
    packageName: '旗舰版',
    version: 'v2.8.1',
    status: 'active',
    contractStart: '2026-03-01',
    contractEnd: '2027-02-28',
    monthlyFee: 2999,
    totalPaid: 14995,
    creditBalance: 25000,
    lastActiveAt: '2026-07-11 19:28',
    systemStatus: 'online',
    lastInspection: '2026-07-11 18:00',
    inspectionScore: 98,
    serviceGroup: '海棠湾度假酒店服务群',
    features: ['房态管理', '预订管理', '宾客中心', 'AI助手', '智能定价', 'AI直播', '抖音直连', '小红书碰一碰', '私域运营'],
    usageData: {
      dailyActiveUsers: 15,
      monthlyLogins: 456,
      aiCallsToday: 128,
      aiCallsMonth: 3800,
      topFeatures: [
        { name: '房态管理', count: 1520 },
        { name: 'AI助手', count: 1100 },
        { name: '智能定价', count: 890 },
        { name: '抖音直连', count: 650 },
        { name: 'AI直播', count: 420 },
      ],
    },
    tickets: { open: 0, resolved: 45, avgResponseTime: '1.5小时' },
    notes: ['2026-05-10 开通AI直播功能', '2026-03-01 旗舰版签约'],
  },
  {
    id: 'CUS003',
    hotelName: '成都锦里精品酒店',
    contactName: '张店长',
    contactPhone: '137****8901',
    contactEmail: 'zhang@jinli.com',
    city: '成都',
    address: '成都市武侯区锦里西路66号',
    roomCount: 45,
    package: 'basic',
    packageName: '基础版',
    version: 'v2.7.5',
    status: 'warning',
    contractStart: '2025-08-01',
    contractEnd: '2026-07-31',
    monthlyFee: 599,
    totalPaid: 7188,
    creditBalance: 320,
    lastActiveAt: '2026-07-11 16:45',
    systemStatus: 'online',
    lastInspection: '2026-07-11 18:00',
    inspectionScore: 78,
    serviceGroup: '锦里精品酒店服务群',
    features: ['房态管理', '预订管理', '宾客中心', 'AI助手'],
    usageData: {
      dailyActiveUsers: 3,
      monthlyLogins: 67,
      aiCallsToday: 5,
      aiCallsMonth: 180,
      topFeatures: [
        { name: '房态管理', count: 320 },
        { name: '预订管理', count: 210 },
        { name: 'AI助手', count: 89 },
      ],
    },
    tickets: { open: 2, resolved: 8, avgResponseTime: '4.1小时' },
    notes: ['2026-07-01 合同即将到期，需跟进续费', '2026-06-20 算力值不足，已提醒充值'],
  },
  {
    id: 'CUS004',
    hotelName: '厦门鼓浪屿海景酒店',
    contactName: '陈总',
    contactPhone: '136****4567',
    contactEmail: 'chen@gulangyu.com',
    city: '厦门',
    address: '厦门市思明区鼓浪屿龙头路12号',
    roomCount: 32,
    package: 'basic',
    packageName: '基础版',
    version: 'v2.6.0',
    status: 'expired',
    contractStart: '2025-06-01',
    contractEnd: '2026-05-31',
    monthlyFee: 599,
    totalPaid: 7188,
    creditBalance: 0,
    lastActiveAt: '2026-06-28 10:30',
    systemStatus: 'offline',
    lastInspection: '2026-07-11 18:00',
    inspectionScore: 0,
    serviceGroup: '鼓浪屿海景酒店服务群',
    features: ['房态管理', '预订管理'],
    usageData: {
      dailyActiveUsers: 0,
      monthlyLogins: 0,
      aiCallsToday: 0,
      aiCallsMonth: 0,
      topFeatures: [],
    },
    tickets: { open: 0, resolved: 5, avgResponseTime: '3.2小时' },
    notes: ['2026-06-01 合同到期未续费', '2026-06-15 已发送3次续费提醒', '2026-07-01 系统已暂停服务'],
  },
  {
    id: 'CUS005',
    hotelName: '北京故宫文化酒店',
    contactName: '刘经理',
    contactPhone: '135****7890',
    contactEmail: 'liu@gugong.com',
    city: '北京',
    address: '北京市东城区景山前街8号',
    roomCount: 88,
    package: 'professional',
    packageName: '专业版',
    version: 'v2.8.0',
    status: 'active',
    contractStart: '2026-04-01',
    contractEnd: '2027-03-31',
    monthlyFee: 1299,
    totalPaid: 3897,
    creditBalance: 12000,
    lastActiveAt: '2026-07-11 19:25',
    systemStatus: 'online',
    lastInspection: '2026-07-11 18:00',
    inspectionScore: 92,
    serviceGroup: '故宫文化酒店服务群',
    features: ['房态管理', '预订管理', '宾客中心', 'AI助手', '智能定价', 'OTA直连', '数据雷达'],
    usageData: {
      dailyActiveUsers: 6,
      monthlyLogins: 178,
      aiCallsToday: 32,
      aiCallsMonth: 890,
      topFeatures: [
        { name: '房态管理', count: 620 },
        { name: '预订管理', count: 480 },
        { name: 'OTA直连', count: 350 },
        { name: 'AI助手', count: 280 },
        { name: '智能定价', count: 190 },
      ],
    },
    tickets: { open: 0, resolved: 12, avgResponseTime: '2.8小时' },
    notes: ['2026-04-01 专业版签约', '2026-05-15 开通OTA直连'],
  },
];

// 模拟工单数据
const tickets: Ticket[] = [
  {
    id: 'TK20260711001',
    customerId: 'CUS001',
    customerName: '杭州西湖悦酒店',
    type: 'consult',
    title: '如何批量修改房价',
    description: '想在旺季前批量调整所有房型的价格，请问怎么操作？',
    priority: 'low',
    status: 'processing',
    assignee: '客服-小美',
    createdAt: '2026-07-11 14:20',
    updatedAt: '2026-07-11 15:30',
    messages: [
      { from: '王经理', role: 'customer', content: '想在旺季前批量调整所有房型的价格，请问怎么操作？', time: '2026-07-11 14:20' },
      { from: '客服-小美', role: 'support', content: '王经理您好！批量改价可以在「智能定价」模块操作，路径：定价管理 → 批量调价。我发一份操作指南给您。', time: '2026-07-11 15:30' },
    ],
  },
  {
    id: 'TK20260710002',
    customerId: 'CUS003',
    customerName: '成都锦里精品酒店',
    type: 'bug',
    title: '房态页面加载缓慢',
    description: '最近几天房态页面打开要等5-6秒，之前都是秒开的',
    priority: 'high',
    status: 'open',
    assignee: '技术-小张',
    createdAt: '2026-07-10 09:15',
    updatedAt: '2026-07-10 09:15',
    messages: [
      { from: '张店长', role: 'customer', content: '最近几天房态页面打开要等5-6秒，之前都是秒开的，是不是系统出问题了？', time: '2026-07-10 09:15' },
    ],
  },
  {
    id: 'TK20260709003',
    customerId: 'CUS003',
    customerName: '成都锦里精品酒店',
    type: 'feature',
    title: '希望增加微信通知功能',
    description: '有预订的时候能不能通过微信通知前台？',
    priority: 'medium',
    status: 'open',
    assignee: '产品-小李',
    createdAt: '2026-07-09 16:40',
    updatedAt: '2026-07-09 16:40',
    messages: [
      { from: '张店长', role: 'customer', content: '有预订的时候能不能通过微信通知前台？这样不用一直盯着系统看。', time: '2026-07-09 16:40' },
    ],
  },
  {
    id: 'TK20260708004',
    customerId: 'CUS002',
    customerName: '三亚海棠湾度假酒店',
    type: 'consult',
    title: 'AI直播功能使用培训',
    description: '新来的前台不太会用AI直播功能，希望能安排一次培训',
    priority: 'medium',
    status: 'resolved',
    assignee: '客服-小美',
    createdAt: '2026-07-08 10:00',
    updatedAt: '2026-07-09 14:00',
    resolvedAt: '2026-07-09 14:00',
    messages: [
      { from: '李总', role: 'customer', content: '新来的前台不太会用AI直播功能，希望能安排一次培训', time: '2026-07-08 10:00' },
      { from: '客服-小美', role: 'support', content: '好的李总，我安排明天下午2点线上培训，届时发会议链接到您的服务群。', time: '2026-07-08 11:30' },
      { from: '客服-小美', role: 'support', content: '培训已完成，操作手册已发到群里，有问题随时联系。', time: '2026-07-09 14:00' },
    ],
  },
  {
    id: 'TK20260705005',
    customerId: 'CUS004',
    customerName: '厦门鼓浪屿海景酒店',
    type: 'complaint',
    title: '合同到期后系统无法登录',
    description: '合同到期了但还想用，为什么直接停掉了？',
    priority: 'urgent',
    status: 'closed',
    assignee: '客服主管-老王',
    createdAt: '2026-07-05 08:30',
    updatedAt: '2026-07-06 10:00',
    resolvedAt: '2026-07-06 10:00',
    messages: [
      { from: '陈总', role: 'customer', content: '合同到期了但还想用，为什么直接停掉了？我还没来得及续费', time: '2026-07-05 08:30' },
      { from: '客服主管-老王', role: 'support', content: '陈总抱歉给您带来不便。系统到期后会有7天缓冲期，目前您的系统可以正常使用。我帮您延长15天，请尽快完成续费。', time: '2026-07-05 09:15' },
      { from: '陈总', role: 'customer', content: '好的，我这周安排续费', time: '2026-07-05 10:00' },
      { from: '系统', role: 'system', content: '工单已关闭', time: '2026-07-06 10:00' },
    ],
  },
];

// 模拟巡检数据
const inspections: Inspection[] = [
  {
    id: 'INS001',
    customerId: 'CUS001',
    customerName: '杭州西湖悦酒店',
    time: '2026-07-11 18:00',
    score: 96,
    status: 'healthy',
    items: [
      { name: '系统可用性', status: 'pass', detail: '响应时间 45ms，正常运行' },
      { name: 'API 接口', status: 'pass', detail: '全部 23 个接口正常' },
      { name: '数据库', status: 'pass', detail: '连接正常，查询延迟 <10ms' },
      { name: '存储空间', status: 'pass', detail: '已用 42%，剩余充足' },
      { name: 'SSL 证书', status: 'pass', detail: '有效，剩余 256 天' },
      { name: '算力值', status: 'pass', detail: '余额 8500，预计可用 45 天' },
    ],
  },
  {
    id: 'INS002',
    customerId: 'CUS002',
    customerName: '三亚海棠湾度假酒店',
    time: '2026-07-11 18:00',
    score: 98,
    status: 'healthy',
    items: [
      { name: '系统可用性', status: 'pass', detail: '响应时间 38ms，正常运行' },
      { name: 'API 接口', status: 'pass', detail: '全部 23 个接口正常' },
      { name: '数据库', status: 'pass', detail: '连接正常，查询延迟 <8ms' },
      { name: '存储空间', status: 'pass', detail: '已用 28%，剩余充足' },
      { name: 'SSL 证书', status: 'pass', detail: '有效，剩余 320 天' },
      { name: '算力值', status: 'pass', detail: '余额 25000，预计可用 120 天' },
    ],
  },
  {
    id: 'INS003',
    customerId: 'CUS003',
    customerName: '成都锦里精品酒店',
    time: '2026-07-11 18:00',
    score: 78,
    status: 'warning',
    items: [
      { name: '系统可用性', status: 'warn', detail: '响应时间 320ms，偏慢' },
      { name: 'API 接口', status: 'pass', detail: '全部接口正常' },
      { name: '数据库', status: 'warn', detail: '慢查询 3 条，建议优化' },
      { name: '存储空间', status: 'pass', detail: '已用 65%，建议清理' },
      { name: 'SSL 证书', status: 'pass', detail: '有效，剩余 89 天' },
      { name: '算力值', status: 'fail', detail: '余额 320，预计 3 天后耗尽' },
      { name: '合同到期', status: 'fail', detail: '剩余 20 天，需跟进续费' },
    ],
  },
  {
    id: 'INS004',
    customerId: 'CUS004',
    customerName: '厦门鼓浪屿海景酒店',
    time: '2026-07-11 18:00',
    score: 0,
    status: 'error',
    items: [
      { name: '系统可用性', status: 'fail', detail: '服务已暂停（合同到期）' },
      { name: 'API 接口', status: 'fail', detail: '无法连接' },
      { name: '数据库', status: 'fail', detail: '连接已断开' },
      { name: '合同到期', status: 'fail', detail: '已过期 41 天' },
    ],
  },
  {
    id: 'INS005',
    customerId: 'CUS005',
    customerName: '北京故宫文化酒店',
    time: '2026-07-11 18:00',
    score: 92,
    status: 'healthy',
    items: [
      { name: '系统可用性', status: 'pass', detail: '响应时间 52ms，正常运行' },
      { name: 'API 接口', status: 'pass', detail: '全部 23 个接口正常' },
      { name: '数据库', status: 'pass', detail: '连接正常，查询延迟 <12ms' },
      { name: '存储空间', status: 'pass', detail: '已用 35%，剩余充足' },
      { name: 'SSL 证书', status: 'pass', detail: '有效，剩余 290 天' },
      { name: '算力值', status: 'pass', detail: '余额 12000，预计可用 80 天' },
    ],
  },
];

// 到期提醒
interface ExpiryReminder {
  customerId: string;
  customerName: string;
  contractEnd: string;
  daysRemaining: number;
  status: 'normal' | 'approaching' | 'urgent' | 'expired';
  reminderCount: number;
  lastReminder: string;
}

function getExpiryReminders(): ExpiryReminder[] {
  const now = new Date('2026-07-11');
  return customers.map(c => {
    const end = new Date(c.contractEnd);
    const days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    let status: ExpiryReminder['status'] = 'normal';
    if (days < 0) status = 'expired';
    else if (days <= 7) status = 'urgent';
    else if (days <= 30) status = 'approaching';
    return {
      customerId: c.id,
      customerName: c.hotelName,
      contractEnd: c.contractEnd,
      daysRemaining: days,
      status,
      reminderCount: days < 0 ? 3 : days <= 7 ? 2 : days <= 30 ? 1 : 0,
      lastReminder: days < 0 ? '2026-07-10 09:00' : days <= 30 ? '2026-07-08 09:00' : '-',
    };
  }).sort((a, b) => a.daysRemaining - b.daysRemaining);
}

export function getCustomers() { return customers; }
export function getCustomerById(id: string) { return customers.find(c => c.id === id); }
export function getTickets() { return tickets; }
export function getTicketsByCustomer(customerId: string) { return tickets.filter(t => t.customerId === customerId); }
export function getInspections() { return inspections; }
export function getExpiryRemindersList() { return getExpiryReminders(); }

export function getCustomerStats() {
  const total = customers.length;
  const active = customers.filter(c => c.status === 'active').length;
  const warning = customers.filter(c => c.status === 'warning').length;
  const expired = customers.filter(c => c.status === 'expired').length;
  const suspended = customers.filter(c => c.status === 'suspended').length;
  const openTickets = tickets.filter(t => t.status === 'open' || t.status === 'processing').length;
  const resolvedTickets = tickets.filter(t => t.status === 'resolved' || t.status === 'closed').length;
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalPaid, 0);
  const monthlyRevenue = customers.filter(c => c.status === 'active' || c.status === 'warning').reduce((sum, c) => sum + c.monthlyFee, 0);
  const healthyInspections = inspections.filter(i => i.status === 'healthy').length;
  const warningInspections = inspections.filter(i => i.status === 'warning').length;
  const errorInspections = inspections.filter(i => i.status === 'error').length;
  const expiringSoon = getExpiryReminders().filter(r => r.status === 'approaching' || r.status === 'urgent').length;

  return {
    total, active, warning, expired, suspended,
    openTickets, resolvedTickets,
    totalRevenue, monthlyRevenue,
    healthyInspections, warningInspections, errorInspections,
    expiringSoon,
  };
}
