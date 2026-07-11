import { NextResponse } from 'next/server';
import { getBalance, getCreditStats, getFeatureCosts, getPackages } from '@/lib/credit-service';
import { getModelConfigs } from '@/lib/ai-gateway';

export async function GET() {
  try {
    const balance = getBalance();
    const stats = getCreditStats();
    const packages = getPackages();
    const featureCosts = getFeatureCosts();
    const models = getModelConfigs();

    return NextResponse.json({
      success: true,
      data: {
        balance: {
          remaining: balance.remainingCredits,
          total: balance.totalCredits,
          used: balance.usedCredits,
          companyCredits: balance.companyCredits,
          level: balance.level,
        },
        stats: {
          todayConsume: stats.todayConsume,
          totalConsume: stats.totalConsume,
          totalRecharge: stats.totalRecharge,
          channelStats: stats.channelStats,
        },
        packages,
        featureCosts,
        models,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '获取余额失败' },
      { status: 500 }
    );
  }
}
