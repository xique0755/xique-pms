/**
 * 会员智能系统 API
 * 
 * 提供会员偏好记忆、智能客房个性化、生日/纪念日自动营销能力。
 * 通过 AI 分析客人历史行为，生成个性化偏好画像。
 * 
 * POST /api/ai/member
 * Body: { hotelId, action: 'analyze' | 'personalize' | 'marketing' | 'query', guestId?, ... }
 */

import { NextRequest, NextResponse } from 'next/server';
import { processAIRequest } from '@/lib/ai-gateway';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// ========== 类型定义 ==========

export interface MemberPreferences {
  guestId: string;
  guestName: string;
  vipLevel: string;
  roomTemperature?: string;
  pillowType?: string;
  floorPreference?: number;
  roomSide?: string;
  hardwarePreferences: Record<string, string>;
  dietaryPreferences: Record<string, string[]>;
  servicePreferences: Record<string, string>;
  behavioralPatterns: Record<string, string>;
  specialDates: Array<{ type: string; date: string; label: string }>;
  aiSummary: string;
  lastUpdated: string;
}

export interface MarketingSuggestion {
  guestId: string;
  guestName: string;
  occasion: string;
  occasionDate: string;
  marketingType: 'birthday' | 'anniversary' | 'welcome_back' | 'upgrade' | 'cross_sell';
  suggestedActions: Array<{
    action: string;
    description: string;
    estimatedCost: string;
    expectedImpact: string;
  }>;
  messageTemplate: string;
  priority: 'high' | 'medium' | 'low';
}

type MemberAction = 'analyze' | 'personalize' | 'marketing' | 'query';

interface MemberRequest {
  hotelId: string;
  action: MemberAction;
  guestId?: string;
  guestName?: string;
  stayHistory?: Array<{
    checkIn: string;
    checkOut: string;
    roomType: string;
    amount: number;
    requests?: string[];
    feedback?: string;
  }>;
  currentStay?: {
    roomType: string;
    roomNumber: string;
    checkInDate: string;
    checkOutDate: string;
    specialRequests?: string;
  };
}

// ========== 客人数据查询（从数据库读取） ==========

/**
 * 从数据库获取客人完整信息（基本信息 + 偏好 + 最近入住记录）
 */
async function getGuestData(guestId: string, hotelId: string): Promise<any | null> {
  const supabase = getSupabaseClient();

  try {
    // 1. 查询客人基本信息
    const { data: guest, error: guestError } = await supabase
      .from('guests')
      .select('id, name, phone, id_card, email, vip_level, total_stays, total_spent, preferences, tags, created_at')
      .eq('id', guestId)
      .eq('hotel_id', hotelId)
      .maybeSingle();

    if (guestError || !guest) return null;

    // 2. 查询会员偏好
    const { data: prefData } = await supabase
      .from('member_preferences')
      .select('*')
      .eq('guest_id', guestId)
      .eq('hotel_id', hotelId)
      .maybeSingle();

    // 3. 查询最近入住记录（最近5条）
    const { data: recentReservations } = await supabase
      .from('reservations')
      .select('id, check_in_date, check_out_date, room_type, total_amount, special_requests, status')
      .eq('hotel_id', hotelId)
      .eq('guest_id', guestId)
      .in('status', ['checked_in', 'checked_out'])
      .order('check_in_date', { ascending: false })
      .limit(5);

    // 组装数据（保持与原有 MOCK_GUESTS 结构兼容）
    const preferences: Record<string, any> = {
      ...(guest.preferences as Record<string, any> || {}),
    };

    if (prefData) {
      if (prefData.room_temperature) preferences.room_temperature = prefData.room_temperature;
      if (prefData.pillow_type) preferences.pillow_type = prefData.pillow_type;
      if (prefData.floor_preference) preferences.floor_preference = prefData.floor_preference;
      if (prefData.room_side) preferences.room_side = prefData.room_side;
      if (prefData.hardware_preferences) preferences.hardware = prefData.hardware_preferences;
      if (prefData.dietary_preferences) preferences.dietary = prefData.dietary_preferences;
      if (prefData.service_preferences) preferences.service = prefData.service_preferences;
    }

    const specialDates = prefData?.special_dates
      ? (prefData.special_dates as any[])
      : (guest.preferences as any)?.special_dates || [];

    const recentStays = (recentReservations || []).map(r => ({
      check_in: r.check_in_date,
      check_out: r.check_out_date,
      room_type: r.room_type,
      amount: parseFloat(r.total_amount || '0'),
      requests: r.special_requests ? [r.special_requests] : [],
      feedback: '',
    }));

    return {
      id: guest.id,
      name: guest.name,
      phone: guest.phone,
      vip_level: guest.vip_level,
      total_stays: guest.total_stays,
      total_spent: parseFloat(guest.total_spent || '0'),
      preferences,
      special_dates: specialDates,
      recent_stays: recentStays,
      ai_summary: prefData?.ai_summary || '',
    };
  } catch (error) {
    console.error('[MemberSystem] 客人数据查询失败:', error);
    return null;
  }
}

// ========== 偏好分析 Prompt ==========

function buildAnalyzePrompt(guest: any): string {
  const stayHistory = guest.recent_stays?.map((s: any) =>
    `- ${s.check_in} ~ ${s.check_out}: ${s.room_type}, ¥${s.amount}, 需求: ${s.requests?.join(',') || '无'}, 反馈: ${s.feedback || '无'}`
  ).join('\n') || '无历史入住记录';

  return `作为酒店客户关系专家，请分析以下客人的入住行为，生成偏好画像。

## 客人基本信息
- 姓名: ${guest.name}
- 会员等级: ${guest.vip_level}
- 累计入住: ${guest.total_stays}次
- 累计消费: ¥${guest.total_spent}

## 近期入住记录
${stayHistory}

## 已知偏好
${JSON.stringify(guest.preferences, null, 2)}

## 特殊日期
${guest.special_dates?.map((d: any) => `- ${d.label}: ${d.date}`).join('\n') || '无'}

请输出 JSON 格式的偏好分析：
\`\`\`json
{
  "roomPreferences": {
    "temperature": "偏好室温",
    "pillowType": "枕头偏好",
    "floorPreference": 楼层偏好数字,
    "roomSide": "景观偏好",
    "lighting": "灯光偏好",
    "noiseLevel": "安静度偏好"
  },
  "servicePreferences": {
    "checkInTime": "通常入住时间",
    "breakfast": "早餐偏好",
    "amenities": ["常用品"],
    "communicationStyle": "沟通风格"
  },
  "behavioralPatterns": {
    "bookingChannel": "常用预订渠道",
    "advanceBooking": "提前预订天数",
    "avgStayLength": "平均住宿天数",
    "spendPattern": "消费特征"
  },
  "marketingInsights": [
    "洞察1",
    "洞察2"
  ],
  "aiSummary": "一句话总结客人画像"
}
\`\`\`

只输出JSON，不要其他文字。`;
}

// ========== 客房个性化 Prompt ==========

function buildPersonalizePrompt(guest: any, currentStay: any): string {
  return `作为酒店管家，请根据客人偏好，生成客房个性化配置方案。

## 客人偏好
${JSON.stringify(guest.preferences, null, 2)}

## 本次入住信息
- 房型: ${currentStay.roomType}
- 房号: ${currentStay.roomNumber}
- 入住日期: ${currentStay.checkInDate}
- 退房日期: ${currentStay.checkOutDate}
- 特殊需求: ${currentStay.specialRequests || '无'}

请输出 JSON 格式的客房配置清单：
\`\`\`json
{
  "roomSetup": [
    { "item": "物品名称", "specification": "规格要求", "priority": "high/medium/low" }
  ],
  "welcomeAmenities": [
    { "item": "欢迎礼", "reason": "选择原因" }
  ],
  "environmentSettings": {
    "temperature": "室温设定",
    "lighting": "灯光模式",
    "music": "背景音乐",
    "scent": "香氛"
  },
  "specialNotes": ["注意事项"]
}
\`\`\`

只输出JSON，不要其他文字。`;
}

// ========== 营销建议 Prompt ==========

function buildMarketingPrompt(guest: any, upcomingDates: Array<{ type: string; date: string; label: string; daysUntil: number }>): string {
  const dateList = upcomingDates.map(d =>
    `- ${d.label}: ${d.date}（还有${d.daysUntil}天）`
  ).join('\n');

  return `作为酒店营销专家，请根据客人的特殊日期和偏好，生成个性化营销方案。

## 客人信息
- 姓名: ${guest.name}
- 会员等级: ${guest.vip_level}
- 累计入住: ${guest.total_stays}次
- 累计消费: ¥${guest.total_spent}
- 偏好: ${JSON.stringify(guest.preferences)}

## 即将到来的特殊日期
${dateList}

请为每个特殊日期生成营销方案，输出 JSON：
\`\`\`json
{
  "campaigns": [
    {
      "occasion": "场合名称",
      "occasionDate": "日期",
      "daysUntil": 距今天数,
      "type": "birthday/anniversary/welcome_back/upgrade/cross_sell",
      "suggestedActions": [
        {
          "action": "动作名称",
          "description": "详细描述",
          "estimatedCost": "预估成本",
          "expectedImpact": "预期效果"
        }
      ],
      "messageTemplate": "发送给客人的消息模板",
      "priority": "high/medium/low"
    }
  ]
}
\`\`\`

只输出JSON，不要其他文字。`;
}

// ========== API Route Handler ==========

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as MemberRequest;
    const { hotelId, action, guestId } = body;

    if (!hotelId || !action) {
      return NextResponse.json(
        { success: false, error: '缺少必要参数: hotelId, action' },
        { status: 400 }
      );
    }

    // 获取客人信息（从数据库查询）
    const guest = guestId ? await getGuestData(guestId, hotelId) : null;
    if (!guest && guestId) {
      return NextResponse.json(
        { success: false, error: `未找到客人: ${guestId}` },
        { status: 404 }
      );
    }

    switch (action) {
      case 'analyze': {
        if (!guest) {
          return NextResponse.json({ success: false, error: '请提供 guestId' }, { status: 400 });
        }

        const prompt = buildAnalyzePrompt(guest);
        const aiResult = await processAIRequest({
          feature: 'ai-pricing',
          prompt,
          model: 'deepseek',
          temperature: 0.3,
        });

        if (!aiResult.success) {
          return NextResponse.json({ success: false, error: aiResult.error });
        }

        let preferences: any = {};
        try {
          const jsonMatch = aiResult.content?.match(/```json\n?([\s\S]*?)\n?```/);
          preferences = JSON.parse(jsonMatch ? jsonMatch[1] : aiResult.content || '{}');
        } catch {
          preferences = { aiSummary: aiResult.content };
        }

        return NextResponse.json({
          success: true,
          data: {
            guestId: guest.id,
            guestName: guest.name,
            preferences,
            meta: { model: aiResult.model, tokens: aiResult.tokens, creditsUsed: aiResult.creditsUsed },
          },
        });
      }

      case 'personalize': {
        if (!guest || !body.currentStay) {
          return NextResponse.json(
            { success: false, error: '请提供 guestId 和 currentStay' },
            { status: 400 }
          );
        }

        const prompt = buildPersonalizePrompt(guest, body.currentStay);
        const aiResult = await processAIRequest({
          feature: 'ai-pricing',
          prompt,
          model: 'deepseek',
          temperature: 0.3,
        });

        if (!aiResult.success) {
          return NextResponse.json({ success: false, error: aiResult.error });
        }

        let setup: any = {};
        try {
          const jsonMatch = aiResult.content?.match(/```json\n?([\s\S]*?)\n?```/);
          setup = JSON.parse(jsonMatch ? jsonMatch[1] : aiResult.content || '{}');
        } catch {
          setup = { notes: aiResult.content };
        }

        return NextResponse.json({
          success: true,
          data: {
            guestId: guest.id,
            roomNumber: body.currentStay.roomNumber,
            setup,
            meta: { model: aiResult.model, tokens: aiResult.tokens, creditsUsed: aiResult.creditsUsed },
          },
        });
      }

      case 'marketing': {
        if (!guest) {
          return NextResponse.json({ success: false, error: '请提供 guestId' }, { status: 400 });
        }

        // 计算即将到来的特殊日期
        const today = new Date();
        const upcomingDates = (guest.special_dates || [])
          .map((d: any) => {
            const thisYearDate = new Date(today.getFullYear(), new Date(d.date).getMonth(), new Date(d.date).getDate());
            if (thisYearDate < today) thisYearDate.setFullYear(today.getFullYear() + 1);
            const daysUntil = Math.ceil((thisYearDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
            return { ...d, date: thisYearDate.toISOString().split('T')[0], daysUntil };
          })
          .filter((d: any) => d.daysUntil <= 30)
          .sort((a: any, b: any) => a.daysUntil - b.daysUntil);

        if (upcomingDates.length === 0) {
          return NextResponse.json({
            success: true,
            data: { guestId: guest.id, campaigns: [], message: '未来30天内无特殊日期' },
          });
        }

        const prompt = buildMarketingPrompt(guest, upcomingDates);
        const aiResult = await processAIRequest({
          feature: 'ai-pricing',
          prompt,
          model: 'deepseek',
          temperature: 0.5,
        });

        if (!aiResult.success) {
          return NextResponse.json({ success: false, error: aiResult.error });
        }

        let campaigns: any = {};
        try {
          const jsonMatch = aiResult.content?.match(/```json\n?([\s\S]*?)\n?```/);
          campaigns = JSON.parse(jsonMatch ? jsonMatch[1] : aiResult.content || '{}');
        } catch {
          campaigns = { campaigns: [{ raw: aiResult.content }] };
        }

        return NextResponse.json({
          success: true,
          data: {
            guestId: guest.id,
            campaigns: campaigns.campaigns || [],
            meta: { model: aiResult.model, tokens: aiResult.tokens, creditsUsed: aiResult.creditsUsed },
          },
        });
      }

      case 'query': {
        if (!guest) {
          return NextResponse.json({ success: false, error: '请提供 guestId' }, { status: 400 });
        }

        // 从数据库查询最新偏好数据
        const supabase = getSupabaseClient();
        const { data: latestPrefs } = await supabase
          .from('member_preferences')
          .select('*')
          .eq('guest_id', guestId)
          .eq('hotel_id', hotelId)
          .maybeSingle();

        // 合并客人基本信息和偏好数据
        const mergedPreferences = { ...guest.preferences };
        if (latestPrefs) {
          if (latestPrefs.room_temperature) mergedPreferences.room_temperature = latestPrefs.room_temperature;
          if (latestPrefs.pillow_type) mergedPreferences.pillow_type = latestPrefs.pillow_type;
          if (latestPrefs.floor_preference) mergedPreferences.floor_preference = latestPrefs.floor_preference;
          if (latestPrefs.room_side) mergedPreferences.room_side = latestPrefs.room_side;
          if (latestPrefs.hardware_preferences) mergedPreferences.hardware = latestPrefs.hardware_preferences;
          if (latestPrefs.dietary_preferences) mergedPreferences.dietary = latestPrefs.dietary_preferences;
          if (latestPrefs.service_preferences) mergedPreferences.service = latestPrefs.service_preferences;
        }

        return NextResponse.json({
          success: true,
          data: {
            guestId: guest.id,
            guestName: guest.name,
            vipLevel: guest.vip_level,
            preferences: mergedPreferences,
            specialDates: latestPrefs?.special_dates || guest.special_dates || [],
            recentStays: guest.recent_stays,
            aiSummary: latestPrefs?.ai_summary || guest.ai_summary || '',
            lastUpdated: latestPrefs?.updated_at || null,
          },
        });
      }

      default:
        return NextResponse.json(
          { success: false, error: `未知 action: ${action}，支持: analyze, personalize, marketing, query` },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('[MemberSystem] Error:', error);
    return NextResponse.json(
      { success: false, error: '会员智能系统服务异常' },
      { status: 500 }
    );
  }
}

/**
 * GET - 查询会员偏好
 * 查询参数: hotelId, guestId
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const hotelId = searchParams.get('hotelId');
    const guestId = searchParams.get('guestId');

    if (!hotelId || !guestId) {
      return NextResponse.json(
        { success: false, error: '缺少必要参数: hotelId, guestId' },
        { status: 400 }
      );
    }

    // 从数据库查询客人信息和偏好
    const supabase = getSupabaseClient();

    const { data: guest } = await supabase
      .from('guests')
      .select('id, name, vip_level')
      .eq('id', guestId)
      .eq('hotel_id', hotelId)
      .maybeSingle();

    if (!guest) {
      return NextResponse.json({ success: false, error: '未找到客人' }, { status: 404 });
    }

    const { data: prefs } = await supabase
      .from('member_preferences')
      .select('*')
      .eq('guest_id', guestId)
      .eq('hotel_id', hotelId)
      .maybeSingle();

    const preferences: Record<string, any> = {};
    if (prefs) {
      if (prefs.room_temperature) preferences.room_temperature = prefs.room_temperature;
      if (prefs.pillow_type) preferences.pillow_type = prefs.pillow_type;
      if (prefs.floor_preference) preferences.floor_preference = prefs.floor_preference;
      if (prefs.room_side) preferences.room_side = prefs.room_side;
      if (prefs.hardware_preferences) preferences.hardware = prefs.hardware_preferences;
      if (prefs.dietary_preferences) preferences.dietary = prefs.dietary_preferences;
      if (prefs.service_preferences) preferences.service = prefs.service_preferences;
    }

    return NextResponse.json({
      success: true,
      data: {
        guestId: guest.id,
        guestName: guest.name,
        vipLevel: guest.vip_level,
        preferences,
        specialDates: prefs?.special_dates || [],
        aiSummary: prefs?.ai_summary || '',
      },
    });
  } catch (error) {
    console.error('[MemberSystem] GET Error:', error);
    return NextResponse.json({ success: false, error: '查询失败' }, { status: 500 });
  }
}
