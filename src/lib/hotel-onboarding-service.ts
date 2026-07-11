// 酒店开通管理服务

export type OnboardingStatus = 'pending' | 'docs_collecting' | 'docs_review' | 'initializing' | 'channel_connecting' | 'training' | 'trial' | 'completed';

export interface HotelApplication {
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
  // 资质文件
  docs: {
    businessLicense?: boolean;
    specialPermit?: boolean;
    hygieneLicense?: boolean;
    legalIdCard?: boolean;
    bankInfo?: boolean;
  };
  // 渠道对接
  channels: {
    ctrip?: boolean;
    meituan?: boolean;
    fliggy?: boolean;
    douyin?: boolean;
    xiaohongshu?: boolean;
    directBooking?: boolean;
    smartLock?: boolean;
    payment?: boolean;
    police?: boolean;
  };
  // AI功能
  aiFeatures: string[];
  // 套餐
  package: string;
  // 进度
  progress: {
    step: string;
    label: string;
    done: boolean;
    time?: string;
    note?: string;
  }[];
  // 账号
  adminAccount?: {
    username: string;
    password: string;
    role: string;
  };
}

export const ONBOARDING_STEPS: { key: OnboardingStatus; label: string; desc: string }[] = [
  { key: 'pending', label: '待提交', desc: '等待酒店方提交资料' },
  { key: 'docs_collecting', label: '资料收集', desc: '酒店方正在准备资质和运营数据' },
  { key: 'docs_review', label: '资料审核', desc: '审核资质文件完整性和有效性' },
  { key: 'initializing', label: '系统初始化', desc: '创建租户、导入房型、配置参数' },
  { key: 'channel_connecting', label: '渠道对接', desc: 'OTA/门锁/支付/公安系统联调' },
  { key: 'training', label: '培训上线', desc: '前台/管理层操作培训' },
  { key: 'trial', label: '试运行', desc: '新旧系统并行，数据核对' },
  { key: 'completed', label: '已开通', desc: '正式上线运营' },
];

// 模拟数据
let applications: HotelApplication[] = [
  {
    id: 'HO20260701001',
    hotelName: '杭州西湖悦酒店',
    contactName: '王经理',
    contactPhone: '138****5678',
    contactEmail: 'wang@xihuyue.com',
    province: '浙江',
    city: '杭州',
    address: '杭州市西湖区龙井路88号',
    roomCount: 120,
    roomTypes: ['标准大床房', '豪华大床房', '山景套房', '总统套房'],
    starLevel: '四星',
    brand: '悦酒店集团',
    status: 'trial',
    createdAt: '2026-07-01 10:00',
    updatedAt: '2026-07-10 14:30',
    docs: { businessLicense: true, specialPermit: true, hygieneLicense: true, legalIdCard: true, bankInfo: true },
    channels: { ctrip: true, meituan: true, fliggy: true, douyin: true, xiaohongshu: true, directBooking: true, smartLock: true, payment: true, police: true },
    aiFeatures: ['ai-workbench', 'ai-assistant', 'ai-review', 'ai-pricing', 'ai-xiaohongshu'],
    package: 'pro',
    progress: [
      { step: 'pending', label: '待提交', done: true, time: '2026-07-01 10:00' },
      { step: 'docs_collecting', label: '资料收集', done: true, time: '2026-07-01 14:00' },
      { step: 'docs_review', label: '资料审核', done: true, time: '2026-07-02 09:30' },
      { step: 'initializing', label: '系统初始化', done: true, time: '2026-07-02 11:00' },
      { step: 'channel_connecting', label: '渠道对接', done: true, time: '2026-07-04 16:00' },
      { step: 'training', label: '培训上线', done: true, time: '2026-07-05 17:00' },
      { step: 'trial', label: '试运行', done: true, time: '2026-07-06 09:00', note: '数据核对正常，OTA订单同步无异常' },
      { step: 'completed', label: '已开通', done: false },
    ],
    adminAccount: { username: 'xihuyue_admin', password: 'Xq@2026!', role: '酒店管理员' },
  },
  {
    id: 'HO20260705002',
    hotelName: '三亚海棠湾度假村',
    contactName: '李总',
    contactPhone: '139****2345',
    contactEmail: 'li@haitangbay.com',
    province: '海南',
    city: '三亚',
    address: '三亚市海棠区海棠湾路168号',
    roomCount: 280,
    roomTypes: ['海景大床房', '海景双床房', '家庭套房', '泳池别墅', '总统别墅'],
    starLevel: '五星',
    brand: '海棠湾度假',
    status: 'channel_connecting',
    createdAt: '2026-07-05 09:00',
    updatedAt: '2026-07-09 11:00',
    docs: { businessLicense: true, specialPermit: true, hygieneLicense: true, legalIdCard: true, bankInfo: true },
    channels: { ctrip: true, meituan: true, fliggy: false, douyin: true, xiaohongshu: true, directBooking: false, smartLock: true, payment: true, police: false },
    aiFeatures: ['ai-workbench', 'ai-assistant', 'ai-review', 'ai-pricing', 'ai-xiaohongshu', 'ai-live', 'ai-forecast'],
    package: 'premium',
    progress: [
      { step: 'pending', label: '待提交', done: true, time: '2026-07-05 09:00' },
      { step: 'docs_collecting', label: '资料收集', done: true, time: '2026-07-05 15:00' },
      { step: 'docs_review', label: '资料审核', done: true, time: '2026-07-06 10:00' },
      { step: 'initializing', label: '系统初始化', done: true, time: '2026-07-06 14:00' },
      { step: 'channel_connecting', label: '渠道对接', done: true, time: '2026-07-07 09:00', note: '飞猪和直销渠道待对接，公安系统联调中' },
      { step: 'training', label: '培训上线', done: false },
      { step: 'trial', label: '试运行', done: false },
      { step: 'completed', label: '已开通', done: false },
    ],
    adminAccount: { username: 'haitangbay_admin', password: 'Ht@2026!', role: '酒店管理员' },
  },
  {
    id: 'HO20260708003',
    hotelName: '成都太古里精品酒店',
    contactName: '张总',
    contactPhone: '136****7890',
    contactEmail: 'zhang@taiguli.com',
    province: '四川',
    city: '成都',
    address: '成都市锦江区太古里步行街12号',
    roomCount: 65,
    roomTypes: ['设计师大床房', '设计师双床房', ' Loft套房'],
    starLevel: '精品',
    status: 'docs_review',
    createdAt: '2026-07-08 14:00',
    updatedAt: '2026-07-09 16:00',
    docs: { businessLicense: true, specialPermit: false, hygieneLicense: true, legalIdCard: true, bankInfo: false },
    channels: {},
    aiFeatures: ['ai-workbench', 'ai-assistant', 'ai-review'],
    package: 'basic',
    progress: [
      { step: 'pending', label: '待提交', done: true, time: '2026-07-08 14:00' },
      { step: 'docs_collecting', label: '资料收集', done: true, time: '2026-07-08 18:00' },
      { step: 'docs_review', label: '资料审核', done: true, time: '2026-07-09 10:00', note: '缺少特种行业许可证和对公银行信息，已通知酒店方补充' },
      { step: 'initializing', label: '系统初始化', done: false },
      { step: 'channel_connecting', label: '渠道对接', done: false },
      { step: 'training', label: '培训上线', done: false },
      { step: 'trial', label: '试运行', done: false },
      { step: 'completed', label: '已开通', done: false },
    ],
  },
  {
    id: 'HO20260710004',
    hotelName: '厦门鼓浪屿海景民宿',
    contactName: '陈小姐',
    contactPhone: '137****4567',
    contactEmail: 'chen@gulangyu.com',
    province: '福建',
    city: '厦门',
    address: '厦门市思明区鼓浪屿龙头路56号',
    roomCount: 12,
    roomTypes: ['海景大床房', '花园双床房', '阁楼家庭房'],
    starLevel: '民宿',
    status: 'docs_collecting',
    createdAt: '2026-07-10 09:00',
    updatedAt: '2026-07-10 09:00',
    docs: { businessLicense: true },
    channels: {},
    aiFeatures: ['ai-assistant', 'ai-review'],
    package: 'trial',
    progress: [
      { step: 'pending', label: '待提交', done: true, time: '2026-07-10 09:00' },
      { step: 'docs_collecting', label: '资料收集', done: true, time: '2026-07-10 09:00', note: '已发送资料清单，等待酒店方补充' },
      { step: 'docs_review', label: '资料审核', done: false },
      { step: 'initializing', label: '系统初始化', done: false },
      { step: 'channel_connecting', label: '渠道对接', done: false },
      { step: 'training', label: '培训上线', done: false },
      { step: 'trial', label: '试运行', done: false },
      { step: 'completed', label: '已开通', done: false },
    ],
  },
  {
    id: 'HO20260710005',
    hotelName: '北京长安国际酒店',
    contactName: '刘总',
    contactPhone: '133****1234',
    contactEmail: 'liu@changan.com',
    province: '北京',
    city: '北京',
    address: '北京市朝阳区长安街东延线99号',
    roomCount: 450,
    roomTypes: ['行政大床房', '行政双床房', '商务套房', '豪华套房', '总统套房', '行政楼层'],
    starLevel: '五星',
    brand: '长安国际',
    status: 'pending',
    createdAt: '2026-07-10 15:00',
    updatedAt: '2026-07-10 15:00',
    docs: {},
    channels: {},
    aiFeatures: ['ai-workbench', 'ai-assistant', 'ai-review', 'ai-pricing', 'ai-xiaohongshu', 'ai-live', 'ai-forecast', 'ai-digital-human'],
    package: 'premium',
    progress: [
      { step: 'pending', label: '待提交', done: true, time: '2026-07-10 15:00', note: '已发送合作方案，等待酒店方确认' },
      { step: 'docs_collecting', label: '资料收集', done: false },
      { step: 'docs_review', label: '资料审核', done: false },
      { step: 'initializing', label: '系统初始化', done: false },
      { step: 'channel_connecting', label: '渠道对接', done: false },
      { step: 'training', label: '培训上线', done: false },
      { step: 'trial', label: '试运行', done: false },
      { step: 'completed', label: '已开通', done: false },
    ],
  },
];

// 获取所有申请
export function getApplications(params?: {
  status?: OnboardingStatus;
  search?: string;
}): HotelApplication[] {
  let filtered = [...applications];
  if (params?.status) {
    filtered = filtered.filter(a => a.status === params.status);
  }
  if (params?.search) {
    const s = params.search.toLowerCase();
    filtered = filtered.filter(a =>
      a.hotelName.toLowerCase().includes(s) ||
      a.contactName.toLowerCase().includes(s) ||
      a.id.toLowerCase().includes(s)
    );
  }
  return filtered;
}

// 获取单个申请
export function getApplication(id: string): HotelApplication | undefined {
  return applications.find(a => a.id === id);
}

// 创建申请
export function createApplication(data: Partial<HotelApplication>): HotelApplication {
  const id = `HO${Date.now()}`;
  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const app: HotelApplication = {
    id,
    hotelName: data.hotelName || '',
    contactName: data.contactName || '',
    contactPhone: data.contactPhone || '',
    contactEmail: data.contactEmail || '',
    province: data.province || '',
    city: data.city || '',
    address: data.address || '',
    roomCount: data.roomCount || 0,
    roomTypes: data.roomTypes || [],
    starLevel: data.starLevel || '',
    brand: data.brand,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
    docs: data.docs || {},
    channels: data.channels || {},
    aiFeatures: data.aiFeatures || [],
    package: data.package || 'basic',
    progress: ONBOARDING_STEPS.map((s, i) => ({
      step: s.key,
      label: s.label,
      done: i === 0,
      time: i === 0 ? now : undefined,
    })),
  };
  applications.unshift(app);
  return app;
}

// 更新状态
export function updateStatus(id: string, newStatus: OnboardingStatus, note?: string): HotelApplication | undefined {
  const app = applications.find(a => a.id === id);
  if (!app) return undefined;

  app.status = newStatus;
  app.updatedAt = new Date().toISOString().replace('T', ' ').slice(0, 16);

  const stepIdx = app.progress.findIndex(p => p.step === newStatus);
  if (stepIdx >= 0) {
    app.progress[stepIdx].done = true;
    app.progress[stepIdx].time = app.updatedAt;
    if (note) app.progress[stepIdx].note = note;
  }

  return app;
}

// 获取统计数据
export function getOnboardingStats() {
  const total = applications.length;
  const completed = applications.filter(a => a.status === 'completed').length;
  const inProgress = applications.filter(a => a.status !== 'completed' && a.status !== 'pending').length;
  const pending = applications.filter(a => a.status === 'pending').length;

  const statusCounts: Record<string, number> = {};
  applications.forEach(a => {
    statusCounts[a.status] = (statusCounts[a.status] || 0) + 1;
  });

  return { total, completed, inProgress, pending, statusCounts };
}
