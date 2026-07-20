/**
 * 收益优化器 API
 * 
 * 基于入住率、历史数据、竞品价格，AI 生成动态定价建议。
 * 支持单房型/全房型定价建议，可一键应用或手动审批。
 * 
 * POST /api/ai/revenue
 * Body: { hotelId, date?, roomTypeId?, mode: 'single' | 'batch' | 'forecast' }
 */

import { NextRequest, NextResponse } from 'next/server';
import { processAIRequest } from '@/lib/ai-gateway';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// ========== 类型定义 ==========

interface PricingSuggestion {
  roomTypeId: string;
  roomTypeName: string;
  date: string;
  currentPrice: number;
  suggestedPrice: number;
  occupancyRate: number;
  competitorAvgPrice: number;
  confidence: number;
  reasoning: string;
  action: 'raise' | 'lower' | 'hold';
}

interface RevenueRequest {
  hotelId: string;
  date?: string;
  roomTypeId?: string;
  mode: 'single' | 'batch' | 'forecast';
  days?: number;
}

interface RevenueResponse {
  success: boolean;
  suggestions?: PricingSuggestion[];
  summary?: {
    totalRevenueImpact: string;
    avgOccupancyForecast: string;
    keyInsights: string[];
  };
  error?: string;
}

// ========== 房型基准价数据（生产环境从数据库读取） ==========

const DEFAULT_ROOM_TYPES = [
  { id: 'rt-001', name: '标准大床房', rackRate: 388, totalRooms: 40 },
  { id: 'rt-002', name: '豪华双床房', rackRate: 458, totalRooms: 30 },
  { id: 'rt-003', name: '行政套房', rackRate: 788, totalRooms: 20 },
  { id: 'rt-004', name: '家庭房', rackRate: 528, totalRooms: 30 },
];

// ========== 历史运营数据（从数据库查询） ==========

async function getHistoricalData(hotelId: string, date: string) {
  const supabase = getSupabaseClient();

  // 默认值（查询失败时返回）
  const defaults = {
    occupancyByDayOfWeek: {
      monday: 0.72, tuesday: 0.68, wednesday: 0.65,
      thursday: 0.70, friday: 0.85, saturday: 0.92, sunday: 0.78,
    },
    recentAvgOccupancy: 0.71,
    avgDailyRate: 425,
    revpar: 302,
    competitorAvgPrice: 398,
    upcomingEvents: [],
    seasonFactor: 1.0,
  };

  try {
    // 查询近30天预订数据计算入住率
    const thirtyDaysAgo = new Date(date);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const thirtyDaysAgoStr = thirtyDaysAgo.toISOString();

    const { data: recentReservations } = await supabase
      .from('reservations')
      .select('check_in_date, rate, total_amount, status')
      .eq('hotel_id', hotelId)
      .gte('check_in_date', thirtyDaysAgoStr)
      .lte('check_in_date', `${date}T23:59:59+08:00`)
      .in('status', ['checked_in', 'checked_out', 'confirmed']);

    // 查询总房间数
    const { count: totalRooms } = await supabase
      .from('rooms')
      .select('*', { count: 'exact', head: true })
      .eq('hotel_id', hotelId);

    const roomCount = totalRooms || 120; // 默认120间

    // 计算近30天平均入住率
    const recentBookingCount = recentReservations?.length || 0;
    const recentAvgOccupancy = Math.min(
      recentBookingCount > 0 ? (recentBookingCount / (roomCount * 30)) * 30 : 0.71,
      0.98
    );

    // 计算平均房价和 RevPAR
    let avgDailyRate = 425;
    let revpar = 302;
    if (recentReservations && recentReservations.length > 0) {
      const rates = recentReservations
        .map(r => parseFloat(r.rate || '0'))
        .filter(r => r > 0);
      if (rates.length > 0) {
        avgDailyRate = Math.round(rates.reduce((a, b) => a + b, 0) / rates.length);
        revpar = Math.round(avgDailyRate * recentAvgOccupancy);
      }
    }

    // 按星期统计入住率
    const dayOfWeekCounts: Record<string, number> = {
      monday: 0, tuesday: 0, wednesday: 0, thursday: 0,
      friday: 0, saturday: 0, sunday: 0,
    };
    const dayOfWeekNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    for (const r of (recentReservations || [])) {
      const dayIdx = new Date(r.check_in_date).getDay();
      const dayName = dayOfWeekNames[dayIdx];
      dayOfWeekCounts[dayName]++;
    }
    const occupancyByDayOfWeek: Record<string, number> = {};
    for (const [day, count] of Object.entries(dayOfWeekCounts)) {
      occupancyByDayOfWeek[day] = Math.min(count / Math.max(roomCount, 1), 0.98) || defaults.occupancyByDayOfWeek[day as keyof typeof defaults.occupancyByDayOfWeek];
    }

    // 查询历史定价建议作为参考
    const { data: pricingHistory } = await supabase
      .from('pricing_suggestions')
      .select('suggested_price, competitor_avg_price')
      .eq('hotel_id', hotelId)
      .gte('target_date', thirtyDaysAgoStr)
      .lte('target_date', `${date}T23:59:59+08:00`)
      .order('created_at', { ascending: false })
      .limit(10);

    let competitorAvgPrice = defaults.competitorAvgPrice;
    if (pricingHistory && pricingHistory.length > 0) {
      const competitorPrices = pricingHistory
        .map(p => parseFloat(p.competitor_avg_price || '0'))
        .filter(p => p > 0);
      if (competitorPrices.length > 0) {
        competitorAvgPrice = Math.round(competitorPrices.reduce((a, b) => a + b, 0) / competitorPrices.length);
      }
    }

    // TODO: 生产环境接入真实竞品数据源（如OTA公开价格、第三方竞品监控服务）
    // 当前竞品价格从 pricing_suggestions 历史记录获取，若无则使用默认值

    return {
      occupancyByDayOfWeek: {
        monday: occupancyByDayOfWeek.monday || defaults.occupancyByDayOfWeek.monday,
        tuesday: occupancyByDayOfWeek.tuesday || defaults.occupancyByDayOfWeek.tuesday,
        wednesday: occupancyByDayOfWeek.wednesday || defaults.occupancyByDayOfWeek.wednesday,
        thursday: occupancyByDayOfWeek.thursday || defaults.occupancyByDayOfWeek.thursday,
        friday: occupancyByDayOfWeek.friday || defaults.occupancyByDayOfWeek.friday,
        saturday: occupancyByDayOfWeek.saturday || defaults.occupancyByDayOfWeek.saturday,
        sunday: occupancyByDayOfWeek.sunday || defaults.occupancyByDayOfWeek.sunday,
      },
      recentAvgOccupancy: recentAvgOccupancy || defaults.recentAvgOccupancy,
      avgDailyRate,
      revpar,
      competitorAvgPrice,
      upcomingEvents: [],
      seasonFactor: 1.0,
    };
  } catch (error) {
    console.error('[RevenueOptimizer] 历史数据查询失败，使用默认值:', error);
    return defaults;
  }
}

// ========== 构建 AI 定价分析 Prompt ==========

function buildPricingPrompt(params: {
  hotelId: string;
  date: string;
  roomTypes: typeof DEFAULT_ROOM_TYPES;
  historical: Awaited<ReturnType<typeof getHistoricalData>>;
  mode: string;
  days: number;
}): string {
  const { date, roomTypes, historical, mode, days } = params;

  const dayOfWeek = new Date(date).toLocaleDateString('zh-CN', { weekday: 'long' });

  return `作为酒店收益管理专家，请根据以下数据为酒店生成定价建议。

## 当前日期: ${date}（${dayOfWeek}）
## 分析模式: ${mode === 'batch' ? `批量定价（未来${days}天）` : mode === 'forecast' ? '营收预测' : '单房型定价'}

## 房型信息
| 房型 | 门市价 | 总房间数 |
|------|--------|---------|
${roomTypes.map(r => `| ${r.name} | ¥${r.rackRate} | ${r.totalRooms} |`).join('\n')}

## 历史数据
- 近30天平均入住率: ${(historical.recentAvgOccupancy * 100).toFixed(1)}%
- 近30天平均房价: ¥${historical.avgDailyRate}
- 近30天RevPAR: ¥${historical.revpar}
- 周边竞品均价: ¥${historical.competitorAvgPrice}

## 星期入住率分布
| 周一 | 周二 | 周三 | 周四 | 周五 | 周六 | 周日 |
|------|------|------|------|------|------|------|
| ${(historical.occupancyByDayOfWeek.monday * 100).toFixed(0)}% | ${(historical.occupancyByDayOfWeek.tuesday * 100).toFixed(0)}% | ${(historical.occupancyByDayOfWeek.wednesday * 100).toFixed(0)}% | ${(historical.occupancyByDayOfWeek.thursday * 100).toFixed(0)}% | ${(historical.occupancyByDayOfWeek.friday * 100).toFixed(0)}% | ${(historical.occupancyByDayOfWeek.saturday * 100).toFixed(0)}% | ${(historical.occupancyByDayOfWeek.sunday * 100).toFixed(0)}% |

请输出 JSON 格式的定价建议，格式如下：
\`\`\`json
{
  "suggestions": [
    {
      "roomTypeId": "房型ID",
      "roomTypeName": "房型名",
      "date": "${date}",
      "currentPrice": 当前价格,
      "suggestedPrice": 建议价格,
      "occupancyRate": 预测入住率(0-1),
      "competitorAvgPrice": 竞品均价,
      "confidence": 置信度(0-1),
      "reasoning": "定价理由",
      "action": "raise/lower/hold"
    }
  ],
  "summary": {
    "totalRevenueImpact": "预计营收变化",
    "avgOccupancyForecast": "预计平均入住率",
    "keyInsights": ["关键洞察1", "关键洞察2"]
  }
}
\`\`\`

定价原则：
1. 周末（周五周六）入住率高时可适当提价 10-20%
2. 工作日入住率低于60%时可降价 5-15% 吸引客源
3. 参考竞品价格，保持合理价差
4. 套房类房型溢价空间更大
5. 只输出JSON，不要其他文字`;
}

// ========== API Route Handler ==========

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as RevenueRequest;
    const { hotelId, mode = 'single', days = 7 } = body;

    if (!hotelId) {
      return NextResponse.json(
        { success: false, error: '缺少必要参数: hotelId' },
        { status: 400 }
      );
    }

    const targetDate = body.date || new Date().toISOString().split('T')[0];
    const roomTypes = body.roomTypeId
      ? DEFAULT_ROOM_TYPES.filter(r => r.id === body.roomTypeId)
      : DEFAULT_ROOM_TYPES;

    if (roomTypes.length === 0) {
      return NextResponse.json(
        { success: false, error: '未找到指定房型' },
        { status: 404 }
      );
    }

    const historical = await getHistoricalData(hotelId, targetDate);

    const prompt = buildPricingPrompt({
      hotelId,
      date: targetDate,
      roomTypes,
      historical,
      mode,
      days,
    });

    // 调用 AI 模型（使用 DeepSeek，擅长数据分析推理）
    const aiResult = await processAIRequest({
      feature: 'ai-pricing',
      prompt,
      model: 'deepseek',
      temperature: 0.3,
      maxTokens: 4000,
    });

    if (!aiResult.success) {
      return NextResponse.json({
        success: false,
        error: aiResult.error || 'AI 定价分析失败',
      });
    }

    // 解析 AI 返回的 JSON
    let suggestions: PricingSuggestion[] = [];
    let summary: RevenueResponse['summary'] = undefined;

    try {
      const jsonMatch = aiResult.content?.match(/```json\n?([\s\S]*?)\n?```/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[1]);
        suggestions = parsed.suggestions || [];
        summary = parsed.summary;
      } else {
        // 尝试直接解析
        const parsed = JSON.parse(aiResult.content || '{}');
        suggestions = parsed.suggestions || [];
        summary = parsed.summary;
      }
    } catch {
      // JSON 解析失败，返回 AI 原始文本作为 insight
      return NextResponse.json({
        success: true,
        suggestions: [],
        summary: {
          totalRevenueImpact: '待分析',
          avgOccupancyForecast: '待分析',
          keyInsights: [aiResult.content || 'AI 返回内容解析失败'],
        },
      });
    }

    return NextResponse.json({
      success: true,
      suggestions,
      summary,
      meta: {
        model: aiResult.model,
        tokens: aiResult.tokens,
        creditsUsed: aiResult.creditsUsed,
        latency: aiResult.latency,
      },
    } as RevenueResponse & { meta?: object });
  } catch (error) {
    console.error('[RevenueOptimizer] Error:', error);
    return NextResponse.json(
      { success: false, error: '收益优化器服务异常' },
      { status: 500 }
    );
  }
}

/**
 * GET - 获取已有定价建议列表（从数据库）
 * 查询参数: hotelId, date, status
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const hotelId = searchParams.get('hotelId');
    const date = searchParams.get('date');

    if (!hotelId) {
      return NextResponse.json(
        { success: false, error: '缺少必要参数: hotelId' },
        { status: 400 }
      );
    }

    // 从 pricing_suggestions 表查询历史定价建议
    const supabase = getSupabaseClient();
    let query = supabase
      .from('pricing_suggestions')
      .select('*')
      .eq('hotel_id', hotelId);

    if (date) {
      query = query.gte('target_date', `${date}T00:00:00+08:00`)
        .lte('target_date', `${date}T23:59:59+08:00`);
    }

    const { data: suggestions, error } = await query.order('created_at', { ascending: false }).limit(50);

    if (error) {
      console.error('[RevenueOptimizer] 定价建议查询失败:', error);
    }

    return NextResponse.json({
      success: true,
      data: suggestions || [],
      hotelId,
      date: date || new Date().toISOString().split('T')[0],
    });
  } catch (error) {
    console.error('[RevenueOptimizer] GET Error:', error);
    return NextResponse.json(
      { success: false, error: '查询失败' },
      { status: 500 }
    );
  }
}
