// 算力值计费服务 - 内存存储（生产环境替换为数据库）

export interface CreditBalance {
  totalCredits: number;
  usedCredits: number;
  remainingCredits: number;
  companyCredits: number; // 企业授权额度（无限）
  level: 'free' | 'basic' | 'pro' | 'enterprise';
}

export interface Transaction {
  id: string;
  type: 'consume' | 'recharge' | 'gift' | 'refund';
  title: string;
  amount: number;
  balance: number;
  time: string;
  channel?: string;
  model?: string;
  tokens?: number;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: number;
  bonus: number;
  popular?: boolean;
  tag?: string;
}

// 套餐配置
export const CREDIT_PACKAGES: CreditPackage[] = [
  { id: 'trial', name: '体验包', credits: 1000, price: 99, bonus: 0, tag: '新用户专享' },
  { id: 'basic', name: '基础月包', credits: 5000, price: 299, bonus: 500, popular: true },
  { id: 'pro', name: '专业月包', credits: 15000, price: 699, bonus: 3000 },
  { id: 'premium', name: '旗舰月包', credits: 35000, price: 1299, bonus: 10000 },
  { id: 'annual', name: '年度套餐', credits: 120000, price: 9999, bonus: 50000, tag: '最划算' },
];

// 功能消耗配置（每次调用消耗多少算力值）
export const FEATURE_COST: Record<string, { credits: number; label: string; model?: string }> = {
  'ai-chat': { credits: 3, label: 'AI助手对话', model: 'doubao' },
  'ai-daily-report': { credits: 50, label: '经营日报生成', model: 'deepseek' },
  'ai-pricing': { credits: 10, label: '智能定价建议', model: 'deepseek' },
  'ai-review-reply': { credits: 5, label: 'AI评价回复', model: 'doubao' },
  'ai-xiaohongshu': { credits: 20, label: '小红书笔记生成', model: 'doubao' },
  'ai-batch-reply': { credits: 80, label: '批量评价回复', model: 'deepseek' },
  'ai-forecast': { credits: 30, label: '营收预测分析', model: 'deepseek' },
  'ai-digital-human': { credits: 200, label: 'AI数字人直播', model: 'doubao' },
  'ai-image-gen': { credits: 15, label: '营销图片生成', model: 'doubao' },
  'ai-knowledge': { credits: 8, label: '知识库问答', model: 'doubao' },
  'ai-translate': { credits: 5, label: '多语言翻译', model: 'doubao' },
  'ai-summary': { credits: 10, label: '数据摘要', model: 'deepseek' },
  // AI 升级模块新增功能
  'ai-function-calling': { credits: 15, label: 'AI工具调用', model: 'deepseek' },
  'ai-revenue-optimize': { credits: 20, label: '收益优化建议', model: 'deepseek' },
  'ai-member-analyze': { credits: 12, label: '会员画像分析', model: 'deepseek' },
  'ai-member-personalize': { credits: 8, label: '客房个性化方案', model: 'doubao' },
  'ai-member-marketing': { credits: 15, label: '智能营销方案', model: 'deepseek' },
  'ai-workflow-execute': { credits: 10, label: '工作流AI判断', model: 'deepseek' },
  'ai-ota-sync': { credits: 5, label: 'OTA渠道同步', model: 'doubao' },
};

// 模拟存储
let balance: CreditBalance = {
  totalCredits: 1000,
  usedCredits: 350,
  remainingCredits: 650,
  companyCredits: -1, // -1 表示无限
  level: 'basic',
};

let transactions: Transaction[] = [
  { id: 'C20260710001', type: 'consume', title: 'AI 工作台 - 经营日报生成', amount: -50, balance: 650, time: '2026-07-10 14:30', channel: 'AI工作台', model: 'deepseek', tokens: 15000 },
  { id: 'C20260710002', type: 'consume', title: '智能定价 - 全房型自动调价', amount: -30, balance: 700, time: '2026-07-10 10:15', channel: '智能定价', model: 'deepseek', tokens: 9000 },
  { id: 'C20260709003', type: 'consume', title: '小红书碰一碰 - 生成推文 x2', amount: -40, balance: 730, time: '2026-07-09 16:45', channel: '小红书碰一碰', model: 'doubao', tokens: 12000 },
  { id: 'R20260709001', type: 'recharge', title: '基础月包充值', amount: 5500, balance: 770, time: '2026-07-09 09:00' },
  { id: 'G20260709001', type: 'gift', title: '新用户注册赠送', amount: 1000, balance: 270, time: '2026-07-08 10:00' },
  { id: 'C20260708004', type: 'consume', title: 'AI 助手 - 运营分析', amount: -9, balance: 273, time: '2026-07-08 20:30', channel: 'AI助手', model: 'doubao', tokens: 2700 },
  { id: 'C20260708005', type: 'consume', title: 'AI 直播 - 数字人生成', amount: -200, balance: 282, time: '2026-07-08 15:00', channel: 'AI直播', model: 'doubao', tokens: 60000 },
  { id: 'C20260707006', type: 'consume', title: '智能评价 - 批量回复生成', amount: -80, balance: 482, time: '2026-07-07 09:30', channel: '智能评价', model: 'deepseek', tokens: 24000 },
];

let txCounter = 100;

// 获取余额
export function getBalance(): CreditBalance {
  return { ...balance };
}

// 获取交易记录
export function getTransactions(params?: {
  type?: 'consume' | 'recharge' | 'gift' | 'refund';
  page?: number;
  pageSize?: number;
  search?: string;
}): { transactions: Transaction[]; total: number; page: number; pageSize: number } {
  const page = params?.page || 1;
  const pageSize = params?.pageSize || 20;

  let filtered = [...transactions];
  if (params?.type) {
    filtered = filtered.filter(t => t.type === params.type);
  }
  if (params?.search) {
    filtered = filtered.filter(t => t.id.includes(params.search!) || t.title.includes(params.search!));
  }

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const paged = filtered.slice(start, start + pageSize);

  return { transactions: paged, total, page, pageSize };
}

// 消费算力
export function consumeCredits(featureKey: string, detail?: string): {
  success: boolean;
  remaining: number;
  cost: number;
  transactionId?: string;
  error?: string;
} {
  const config = FEATURE_COST[featureKey];
  if (!config) {
    return { success: false, remaining: balance.remainingCredits, cost: 0, error: '未知功能类型' };
  }

  if (balance.remainingCredits < config.credits) {
    return { success: false, remaining: balance.remainingCredits, cost: config.credits, error: '算力值不足，请充值' };
  }

  const cost = config.credits;
  balance.remainingCredits -= cost;
  balance.usedCredits += cost;

  txCounter++;
  const txId = `C${Date.now()}${txCounter}`;
  transactions.unshift({
    id: txId,
    type: 'consume',
    title: detail || config.label,
    amount: -cost,
    balance: balance.remainingCredits,
    time: new Date().toISOString().replace('T', ' ').slice(0, 16),
    channel: config.label,
    model: config.model,
  });

  return { success: true, remaining: balance.remainingCredits, cost, transactionId: txId };
}

// 充值算力
export function rechargeCredits(packageId: string): {
  success: boolean;
  balance: number;
  credits: number;
  transactionId?: string;
  error?: string;
} {
  const pkg = CREDIT_PACKAGES.find(p => p.id === packageId);
  if (!pkg) {
    return { success: false, balance: balance.remainingCredits, credits: 0, error: '套餐不存在' };
  }

  const totalCredits = pkg.credits + pkg.bonus;
  balance.remainingCredits += totalCredits;
  balance.totalCredits += totalCredits;

  txCounter++;
  const txId = `R${Date.now()}${txCounter}`;
  transactions.unshift({
    id: txId,
    type: 'recharge',
    title: `${pkg.name}充值`,
    amount: totalCredits,
    balance: balance.remainingCredits,
    time: new Date().toISOString().replace('T', ' ').slice(0, 16),
  });

  if (pkg.bonus > 0) {
    transactions.unshift({
      id: `G${Date.now()}${txCounter}`,
      type: 'gift',
      title: `${pkg.name}赠送`,
      amount: pkg.bonus,
      balance: balance.remainingCredits,
      time: new Date().toISOString().replace('T', ' ').slice(0, 16),
    });
  }

  return { success: true, balance: balance.remainingCredits, credits: totalCredits, transactionId: txId };
}

// 获取套餐列表
export function getPackages(): CreditPackage[] {
  return CREDIT_PACKAGES;
}

// 获取功能消耗配置
export function getFeatureCosts() {
  return FEATURE_COST;
}

// 获取统计数据
export function getCreditStats() {
  const today = new Date().toISOString().slice(0, 10);
  const todayTransactions = transactions.filter(t => t.time.startsWith(today));
  const todayConsume = todayTransactions.filter(t => t.type === 'consume').reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const totalConsume = transactions.filter(t => t.type === 'consume').reduce((sum, t) => sum + Math.abs(t.amount), 0);
  const totalRecharge = transactions.filter(t => t.type === 'recharge').reduce((sum, t) => sum + t.amount, 0);

  // 按渠道统计消费
  const channelStats: Record<string, number> = {};
  transactions.filter(t => t.type === 'consume' && t.channel).forEach(t => {
    const ch = t.channel || '其他';
    channelStats[ch] = (channelStats[ch] || 0) + Math.abs(t.amount);
  });

  return {
    todayConsume,
    totalConsume,
    totalRecharge,
    channelStats,
    balance: balance.remainingCredits,
    level: balance.level,
  };
}
