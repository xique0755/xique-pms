import { NextResponse } from 'next/server';
import { getFeatureCosts, getPackages } from '@/lib/credit-service';
import { getModelConfigs } from '@/lib/ai-gateway';

export async function GET() {
  try {
    const featureCosts = getFeatureCosts();
    const packages = getPackages();
    const models = getModelConfigs();

    // 计算盈利分析
    const pricingAnalysis = packages.map(pkg => {
      const totalCredits = pkg.credits + pkg.bonus;
      // 假设平均每算力值消耗约3000 token，模型成本约 ¥0.005/千token
      const estimatedApiCost = totalCredits * 3000 * 0.005 / 1000;
      const profit = pkg.price - estimatedApiCost;
      const margin = (profit / pkg.price) * 100;

      return {
        id: pkg.id,
        name: pkg.name,
        price: pkg.price,
        credits: pkg.credits,
        bonus: pkg.bonus,
        totalCredits,
        unitPrice: (pkg.price / totalCredits).toFixed(4),
        estimatedApiCost: estimatedApiCost.toFixed(2),
        profit: profit.toFixed(2),
        margin: margin.toFixed(1),
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        featureCosts,
        packages: pricingAnalysis,
        models,
        // 盈利模型说明
        businessModel: {
          description: '算力值差价盈利模式',
          revenueStream: '批量采购大模型API → 包装为算力值 → 零售给酒店',
          averageMargin: '70%~85%',
          keyMetrics: {
            avgCostPerKToken: '¥0.003~0.012',
            avgSellPricePerCredit: '¥0.01~0.083',
            tokensPerCredit: '~3000',
          },
        },
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '获取定价信息失败' },
      { status: 500 }
    );
  }
}
