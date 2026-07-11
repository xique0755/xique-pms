import { NextRequest, NextResponse } from 'next/server';
import { processAIRequest } from '@/lib/ai-gateway';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { feature, prompt, model, temperature, maxTokens } = body as {
      feature: string;
      prompt: string;
      model?: string;
      temperature?: number;
      maxTokens?: number;
    };

    if (!feature || !prompt) {
      return NextResponse.json(
        { success: false, error: '缺少必要参数: feature, prompt' },
        { status: 400 }
      );
    }

    const result = await processAIRequest({
      feature,
      prompt,
      model,
      temperature,
      maxTokens,
    });

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error,
        remainingCredits: result.remainingCredits,
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        content: result.content,
        model: result.model,
        tokens: result.tokens,
        creditsUsed: result.creditsUsed,
        remainingCredits: result.remainingCredits,
        latency: result.latency,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'AI 调用失败' },
      { status: 500 }
    );
  }
}
