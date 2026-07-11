import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { checkRateLimit, getSecurityHeaders } from '@/lib/security-service';

// 不需要限流的路径
const EXCLUDED_PATHS = [
  '/_next',
  '/favicon.ico',
  '/manifest.json',
  '/sw.js',
  '/icons/',
];

// 公开页面路径（不需要API限流）
const PUBLIC_PATHS = [
  '/login',
  '/offline',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 跳过静态资源
  if (EXCLUDED_PATHS.some(p => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // 跳过公开页面
  if (PUBLIC_PATHS.includes(pathname)) {
    const response = NextResponse.next();
    addSecurityHeaders(response);
    return response;
  }

  // 获取客户端IP
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';

  // API 请求限流
  if (pathname.startsWith('/api/')) {
    const rateLimit = checkRateLimit(ip, pathname);

    if (!rateLimit.allowed) {
      const response = NextResponse.json(
        { success: false, error: '请求过于频繁，请稍后再试', remaining: 0, resetAt: rateLimit.resetAt },
        { status: 429 }
      );
      addSecurityHeaders(response);
      response.headers.set('Retry-After', '60');
      response.headers.set('X-RateLimit-Limit', '60');
      response.headers.set('X-RateLimit-Remaining', '0');
      return response;
    }

    const response = NextResponse.next();
    addSecurityHeaders(response);
    response.headers.set('X-RateLimit-Limit', '120');
    response.headers.set('X-RateLimit-Remaining', String(rateLimit.remaining));
    return response;
  }

  // 普通页面请求
  const response = NextResponse.next();
  addSecurityHeaders(response);
  return response;
}

function addSecurityHeaders(response: NextResponse) {
  const headers = getSecurityHeaders();
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value);
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|manifest.json|sw.js|icons/).*)',
  ],
};
