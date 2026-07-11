/**
 * 数据脱敏工具
 * 用于在前端展示时对敏感信息进行打码处理
 */

// ============ 手机号脱敏 ============

export function maskPhone(phone: string): string {
  if (!phone || phone.length < 7) return phone;
  // 13812345678 → 138****5678
  return phone.replace(/(\d{3})\d{4}(\d+)/, '$1****$2');
}

// ============ 身份证脱敏 ============

export function maskIdCard(idCard: string): string {
  if (!idCard || idCard.length < 8) return idCard;
  // 330102199001011234 → 3301***********234
  return idCard.replace(/(\d{4})\d+(\d{4})/, '$1*********$2');
}

// ============ 银行卡脱敏 ============

export function maskBankCard(card: string): string {
  if (!card || card.length < 8) return card;
  // 6222021234567890123 → 6222****0123
  return card.replace(/(\d{4})\d+(\d{4})/, '$1****$2');
}

// ============ 邮箱脱敏 ============

export function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return email;
  const [name, domain] = email.split('@');
  if (name.length <= 2) return `**@${domain}`;
  // wang@example.com → wa**@example.com
  return `${name.slice(0, 2)}**@${domain}`;
}

// ============ 姓名脱敏 ============

export function maskName(name: string): string {
  if (!name) return name;
  if (name.length <= 1) return name;
  if (name.length === 2) return `${name[0]}*`;
  // 张三丰 → 张*丰
  return `${name[0]}${'*'.repeat(name.length - 2)}${name[name.length - 1]}`;
}

// ============ 综合脱敏 ============

export interface MaskOptions {
  phone?: boolean;
  idCard?: boolean;
  bankCard?: boolean;
  email?: boolean;
  name?: boolean;
}

export function maskData<T extends Record<string, unknown>>(
  data: T,
  fieldMap: Record<string, keyof MaskOptions>
): T {
  const result = { ...data };

  for (const [field, type] of Object.entries(fieldMap)) {
    const value = result[field];
    if (typeof value !== 'string') continue;

    switch (type) {
      case 'phone':
        (result as Record<string, unknown>)[field] = maskPhone(value);
        break;
      case 'idCard':
        (result as Record<string, unknown>)[field] = maskIdCard(value);
        break;
      case 'bankCard':
        (result as Record<string, unknown>)[field] = maskBankCard(value);
        break;
      case 'email':
        (result as Record<string, unknown>)[field] = maskEmail(value);
        break;
      case 'name':
        (result as Record<string, unknown>)[field] = maskName(value);
        break;
    }
  }

  return result;
}

// ============ 检测是否已脱敏 ============

export function isMasked(value: string): boolean {
  return value.includes('*');
}
