import { NextResponse } from 'next/server';
import { generateCaptcha, storeCaptcha, verifyCaptcha } from '@/lib/security-service';

export async function GET() {
  const captcha = generateCaptcha();
  storeCaptcha(captcha.id, captcha.text);

  return NextResponse.json({
    success: true,
    data: {
      id: captcha.id,
      image: captcha.image,
      expiresIn: 300, // 5分钟
    },
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { captchaId, captchaText } = body;

    if (!captchaId || !captchaText) {
      return NextResponse.json({ success: false, error: '请输入验证码' }, { status: 400 });
    }

    const valid = verifyCaptcha(captchaId, captchaText);
    return NextResponse.json({ success: true, data: { valid } });
  } catch {
    return NextResponse.json({ success: false, error: '验证码验证失败' }, { status: 400 });
  }
}
