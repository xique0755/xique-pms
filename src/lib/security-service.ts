/**
 * 安全防护服务
 * 提供：请求限流、登录锁定、审计日志、安全响应头
 */

// ============ 类型定义 ============

export interface RateLimitEntry {
  ip: string;
  count: number;
  windowStart: number;
}

export interface LoginAttempt {
  ip: string;
  username: string;
  attempts: number;
  lastAttempt: number;
  lockedUntil: number | null;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  detail: string;
  ip: string;
  userAgent: string;
  status: 'success' | 'failed' | 'warning';
  severity: 'info' | 'warn' | 'error' | 'critical';
}

// ============ 配置 ============

const CONFIG = {
  // 限流配置
  rateLimit: {
    windowMs: 60 * 1000,     // 1分钟窗口
    maxRequests: 60,          // 每分钟最多60次
    loginMaxRequests: 10,     // 登录接口每分钟最多10次
    apiMaxRequests: 120,      // 普通API每分钟最多120次
  },
  // 登录锁定配置
  loginLock: {
    maxAttempts: 5,           // 连续5次失败锁定
    lockDurationMs: 30 * 60 * 1000, // 锁定30分钟
    cooldownMs: 5 * 60 * 1000,      // 5分钟后重置计数（如果没继续失败）
  },
  // 验证码配置
  captcha: {
    enabledAfterAttempts: 3,  // 3次失败后需要验证码
  },
};

// ============ 内存存储（生产环境应使用 Redis） ============

const rateLimitStore = new Map<string, RateLimitEntry>();
const loginAttemptStore = new Map<string, LoginAttempt>();
const auditLogStore: AuditLogEntry[] = [];
const MAX_AUDIT_LOGS = 1000;

// ============ 请求限流 ============

export function checkRateLimit(ip: string, endpoint: string): {
  allowed: boolean;
  remaining: number;
  resetAt: string;
} {
  const now = Date.now();
  const key = `${ip}:${endpoint}`;
  const isLoginEndpoint = endpoint.includes('/api/auth') || endpoint.includes('/login');
  const maxRequests = isLoginEndpoint ? CONFIG.rateLimit.loginMaxRequests : CONFIG.rateLimit.apiMaxRequests;

  let entry = rateLimitStore.get(key);

  if (!entry || now - entry.windowStart > CONFIG.rateLimit.windowMs) {
    entry = { ip, count: 0, windowStart: now };
    rateLimitStore.set(key, entry);
  }

  entry.count++;
  const remaining = Math.max(0, maxRequests - entry.count);
  const resetAt = new Date(entry.windowStart + CONFIG.rateLimit.windowMs).toISOString();

  // 清理过期条目
  if (rateLimitStore.size > 10000) {
    const expiredKeys: string[] = [];
    rateLimitStore.forEach((v, k) => {
      if (now - v.windowStart > CONFIG.rateLimit.windowMs * 2) expiredKeys.push(k);
    });
    expiredKeys.forEach(k => rateLimitStore.delete(k));
  }

  return {
    allowed: entry.count <= maxRequests,
    remaining,
    resetAt,
  };
}

// ============ 登录安全 ============

export function checkLoginLock(ip: string, username: string): {
  locked: boolean;
  remainingAttempts: number;
  lockedUntil: string | null;
  requireCaptcha: boolean;
} {
  const now = Date.now();
  const key = `${ip}:${username}`;
  const attempt = loginAttemptStore.get(key);

  if (!attempt) {
    return { locked: false, remainingAttempts: CONFIG.loginLock.maxAttempts, lockedUntil: null, requireCaptcha: false };
  }

  // 检查是否已解锁
  if (attempt.lockedUntil && now > attempt.lockedUntil) {
    loginAttemptStore.delete(key);
    return { locked: false, remainingAttempts: CONFIG.loginLock.maxAttempts, lockedUntil: null, requireCaptcha: false };
  }

  // 检查冷却期（5分钟无失败则重置计数）
  if (now - attempt.lastAttempt > CONFIG.loginLock.cooldownMs && !attempt.lockedUntil) {
    loginAttemptStore.delete(key);
    return { locked: false, remainingAttempts: CONFIG.loginLock.maxAttempts, lockedUntil: null, requireCaptcha: false };
  }

  if (attempt.lockedUntil && now < attempt.lockedUntil) {
    return {
      locked: true,
      remainingAttempts: 0,
      lockedUntil: new Date(attempt.lockedUntil).toISOString(),
      requireCaptcha: true,
    };
  }

  const remaining = Math.max(0, CONFIG.loginLock.maxAttempts - attempt.attempts);
  return {
    locked: false,
    remainingAttempts: remaining,
    lockedUntil: null,
    requireCaptcha: attempt.attempts >= CONFIG.captcha.enabledAfterAttempts,
  };
}

export function recordLoginFailure(ip: string, username: string): {
  locked: boolean;
  lockedUntil: string | null;
  attempts: number;
} {
  const now = Date.now();
  const key = `${ip}:${username}`;
  let attempt = loginAttemptStore.get(key);

  if (!attempt) {
    attempt = { ip, username, attempts: 0, lastAttempt: now, lockedUntil: null };
  }

  attempt.attempts++;
  attempt.lastAttempt = now;

  if (attempt.attempts >= CONFIG.loginLock.maxAttempts) {
    attempt.lockedUntil = now + CONFIG.loginLock.lockDurationMs;
  }

  loginAttemptStore.set(key, attempt);

  return {
    locked: attempt.lockedUntil !== null,
    lockedUntil: attempt.lockedUntil ? new Date(attempt.lockedUntil).toISOString() : null,
    attempts: attempt.attempts,
  };
}

export function recordLoginSuccess(ip: string, username: string): void {
  const key = `${ip}:${username}`;
  loginAttemptStore.delete(key);
}

// ============ 验证码生成 ============

export function generateCaptcha(): { id: string; text: string; image: string } {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let text = '';
  for (let i = 0; i < 4; i++) {
    text += chars[Math.floor(Math.random() * chars.length)];
  }

  const id = `captcha_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  // 生成简单的 SVG 验证码
  const colors = ['#D4A853', '#3B82F6', '#10B981', '#EF4444', '#8B5CF6'];
  let svgText = '';
  for (let i = 0; i < text.length; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const rotate = Math.floor(Math.random() * 30) - 15;
    const y = 25 + Math.floor(Math.random() * 10);
    svgText += `<text x="${15 + i * 28}" y="${y}" fill="${color}" font-size="24" font-weight="bold" transform="rotate(${rotate} ${15 + i * 28} ${y})">${text[i]}</text>`;
  }

  // 添加干扰线
  let lines = '';
  for (let i = 0; i < 4; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    lines += `<line x1="0" y1="${Math.floor(Math.random() * 50)}" x2="130" y2="${Math.floor(Math.random() * 50)}" stroke="${color}" stroke-width="1" opacity="0.3"/>`;
  }

  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="130" height="50" viewBox="0 0 130 50">
    <rect width="130" height="50" fill="#1A1F2E"/>
    ${lines}
    ${svgText}
  </svg>`;

  return { id, text, image };
}

// 验证码存储
const captchaStore = new Map<string, { text: string; expires: number }>();

export function storeCaptcha(id: string, text: string): void {
  captchaStore.set(id, { text: text.toUpperCase(), expires: Date.now() + 5 * 60 * 1000 });
}

export function verifyCaptcha(id: string, input: string): boolean {
  const entry = captchaStore.get(id);
  if (!entry) return false;
  if (Date.now() > entry.expires) {
    captchaStore.delete(id);
    return false;
  }
  const valid = entry.text === input.toUpperCase();
  captchaStore.delete(id); // 验证后删除
  return valid;
}

// ============ 审计日志 ============

export function addAuditLog(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>): AuditLogEntry {
  const log: AuditLogEntry = {
    ...entry,
    id: `AUD${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
  };

  auditLogStore.unshift(log);
  if (auditLogStore.length > MAX_AUDIT_LOGS) {
    auditLogStore.pop();
  }

  return log;
}

export function getAuditLogs(options?: {
  userId?: string;
  action?: string;
  severity?: string;
  limit?: number;
  offset?: number;
}): { logs: AuditLogEntry[]; total: number } {
  let filtered = [...auditLogStore];

  if (options?.userId) filtered = filtered.filter(l => l.userId === options.userId);
  if (options?.action) filtered = filtered.filter(l => l.action === options.action);
  if (options?.severity) filtered = filtered.filter(l => l.severity === options.severity);

  const total = filtered.length;
  const offset = options?.offset || 0;
  const limit = options?.limit || 20;
  const logs = filtered.slice(offset, offset + limit);

  return { logs, total };
}

export function getSecurityStats(): {
  todayLogins: number;
  todayFailedLogins: number;
  todayBlockedRequests: number;
  activeLocks: number;
  recentThreats: AuditLogEntry[];
} {
  const today = new Date().toISOString().split('T')[0];
  const todayLogs = auditLogStore.filter(l => l.timestamp.startsWith(today));

  return {
    todayLogins: todayLogs.filter(l => l.action === 'LOGIN' && l.status === 'success').length,
    todayFailedLogins: todayLogs.filter(l => l.action === 'LOGIN_FAILED').length,
    todayBlockedRequests: todayLogs.filter(l => l.action === 'RATE_LIMITED' || l.action === 'BLOCKED').length,
    activeLocks: Array.from(loginAttemptStore.values()).filter(a => a.lockedUntil && Date.now() < a.lockedUntil).length,
    recentThreats: auditLogStore.filter(l => l.severity === 'warn' || l.severity === 'error' || l.severity === 'critical').slice(0, 10),
  };
}

// ============ 安全响应头 ============

export function getSecurityHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:;",
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  };
}

// ============ 密码工具 ============

export function hashPassword(password: string): string {
  // 简化版 bcrypt（生产环境应使用 bcryptjs 库）
  let hash = 0;
  const salt = 'xi_que_pms_2026';
  const salted = salt + password + salt;
  for (let i = 0; i < 1000; i++) {
    for (let j = 0; j < salted.length; j++) {
      hash = ((hash << 5) - hash + salted.charCodeAt(j)) | 0;
    }
  }
  return `hashed_${Math.abs(hash).toString(36)}_${password.length}`;
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}
