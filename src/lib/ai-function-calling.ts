/**
 * AI Function Calling 增强通道
 * 
 * 基于 DeepSeek V4 的 Function Calling 能力，让 AI 能直接调用 PMS 内部工具。
 * 与现有 ai-gateway.ts 共存，作为增强通道——当需要 AI 执行操作（而非纯对话）时使用。
 * 
 * 使用 OpenAI 兼容接口调用 DeepSeek API，支持 tools/function_calling。
 * 
 * 环境变量：
 *   DEEPSEEK_API_KEY - DeepSeek API 密钥
 *   DEEPSEEK_BASE_URL - API 地址（默认 https://api.deepseek.com）
 */

import OpenAI from 'openai';
import { processAIRequest } from './ai-gateway';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// ========== DeepSeek 客户端初始化 ==========

function createDeepSeekClient(): OpenAI {
  return new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY || '',
    baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com',
  });
}

// ========== PMS 工具函数定义 ==========

export interface PMSToolDefinition {
  type: 'function';
  function: {
    name: string;
    description: string;
    parameters: {
      type: 'object';
      properties: Record<string, { type: string; description: string; enum?: string[] }>;
      required: string[];
    };
  };
}

/**
 * PMS 内部工具函数定义（供 DeepSeek Function Calling 使用）
 */
export const PMS_TOOLS: PMSToolDefinition[] = [
  {
    type: 'function',
    function: {
      name: 'get_room_status',
      description: '查询酒店当前房态，包括各房型可用房间数、脏房数、维修房数、在住客人数等',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          date: { type: 'string', description: '查询日期，格式 YYYY-MM-DD，默认今天' },
          room_type: { type: 'string', description: '房型名称，不传则查全部房型' },
        },
        required: ['hotel_id'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'check_in',
      description: '为客人办理入住，分配房间并更新房态',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          guest_name: { type: 'string', description: '客人姓名' },
          guest_phone: { type: 'string', description: '客人手机号' },
          room_type: { type: 'string', description: '房型名称' },
          room_number: { type: 'string', description: '指定房号（可选）' },
          nights: { type: 'string', description: '入住天数' },
          rate: { type: 'string', description: '房价（元/晚）' },
        },
        required: ['hotel_id', 'guest_name', 'room_type', 'nights'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'check_out',
      description: '为客人办理退房，结算费用并更新房态为脏房',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          room_number: { type: 'string', description: '退房房号' },
          include_minibar: { type: 'string', description: '是否包含迷你吧消费', enum: ['true', 'false'] },
        },
        required: ['hotel_id', 'room_number'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'adjust_price',
      description: '调整指定房型的房价，支持按日期范围批量调价',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          room_type_id: { type: 'string', description: '房型ID' },
          new_price: { type: 'string', description: '新房价（元/晚）' },
          start_date: { type: 'string', description: '生效开始日期 YYYY-MM-DD' },
          end_date: { type: 'string', description: '生效结束日期 YYYY-MM-DD' },
          reason: { type: 'string', description: '调价原因' },
        },
        required: ['hotel_id', 'room_type_id', 'new_price', 'start_date'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_daily_report',
      description: '生成酒店经营日报，包括入住率、营收、RevPAR、各渠道订单等核心数据',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          date: { type: 'string', description: '报告日期 YYYY-MM-DD，默认昨天' },
          include_forecast: { type: 'string', description: '是否包含未来7天预测', enum: ['true', 'false'] },
        },
        required: ['hotel_id'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'search_guest',
      description: '搜索客人信息，支持按姓名、手机号、会员卡号查询',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          keyword: { type: 'string', description: '搜索关键词（姓名/手机号/卡号）' },
          vip_only: { type: 'string', description: '是否只查VIP客人', enum: ['true', 'false'] },
        },
        required: ['hotel_id', 'keyword'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_reservations',
      description: '查询预订列表，支持按日期、状态、渠道筛选',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          check_in_date: { type: 'string', description: '入住日期 YYYY-MM-DD' },
          status: { type: 'string', description: '预订状态', enum: ['confirmed', 'checked_in', 'checked_out', 'cancelled', 'no_show'] },
          source: { type: 'string', description: '订单来源渠道' },
        },
        required: ['hotel_id'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'send_guest_message',
      description: '向在住客人发送消息（短信/微信/APP推送），用于服务通知或营销',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          guest_id: { type: 'string', description: '客人ID' },
          channel: { type: 'string', description: '发送渠道', enum: ['sms', 'wechat', 'app_push'] },
          message: { type: 'string', description: '消息内容' },
        },
        required: ['hotel_id', 'guest_id', 'channel', 'message'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'get_competitor_prices',
      description: '获取周边竞品酒店的实时房价数据，用于定价参考',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          date: { type: 'string', description: '查询日期 YYYY-MM-DD' },
          radius_km: { type: 'string', description: '竞品搜索半径（公里），默认3' },
        },
        required: ['hotel_id'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'create_workflow_rule',
      description: '创建自动化工作流规则，当触发条件满足时自动执行指定动作',
      parameters: {
        type: 'object',
        properties: {
          hotel_id: { type: 'string', description: '酒店ID' },
          name: { type: 'string', description: '规则名称' },
          trigger: { type: 'string', description: '触发条件类型', enum: ['low_occupancy', 'new_reservation', 'guest_checkout', 'review_received', 'price_change'] },
          condition: { type: 'string', description: '触发条件描述（自然语言）' },
          action: { type: 'string', description: '要执行的动作描述（自然语言）' },
        },
        required: ['hotel_id', 'name', 'trigger', 'action'],
      },
    },
  },
];

// ========== 工具函数执行接口 ==========

/**
 * 工具函数执行结果
 */
export interface ToolExecutionResult {
  tool_call_id: string;
  name: string;
  content: string;
}

/**
 * 工具执行器类型 - 外部注入，解耦业务逻辑
 * 实际使用时由上层传入具体的数据库查询和业务操作实现
 */
export type ToolExecutor = (
  toolName: string,
  args: Record<string, string>
) => Promise<string>;

// ========== Function Calling 核心逻辑 ==========

export interface FunctionCallingRequest {
  hotelId: string;
  messages: Array<{ role: 'system' | 'user' | 'assistant' | 'tool'; content: string; tool_call_id?: string; name?: string }>;
  tools?: PMSToolDefinition[];
  maxIterations?: number;
}

export interface FunctionCallingResponse {
  success: boolean;
  finalMessage: string;
  toolCalls: Array<{
    name: string;
    args: Record<string, string>;
    result: string;
  }>;
  totalTokens?: number;
  iterations: number;
}

/**
 * 执行 Function Calling 会话
 * 
 * 流程：用户消息 → DeepSeek 判断是否需要调用工具 → 执行工具 → 返回结果 → DeepSeek 继续推理 → 循环直到不再调用工具
 * 
 * @param request - Function Calling 请求参数
 * @param toolExecutor - 工具执行器（由业务层注入）
 */
export async function executeFunctionCalling(
  request: FunctionCallingRequest,
  toolExecutor: ToolExecutor
): Promise<FunctionCallingResponse> {
  const client = createDeepSeekClient();
  const maxIterations = request.maxIterations || 5;
  const tools = request.tools || PMS_TOOLS;
  const messages = [...request.messages];
  const allToolCalls: FunctionCallingResponse['toolCalls'] = [];

  // 系统提示词补充
  if (messages[0]?.role !== 'system') {
    messages.unshift({
      role: 'system',
      content: `你是喜雀PMS智能酒店管理系统的AI助手。你可以通过工具函数直接操作酒店管理系统。
当用户请求涉及房态查询、入住退房、价格调整、预订管理等操作时，请主动调用对应的工具函数。
回答使用中文，格式清晰。当前酒店ID：${request.hotelId}`,
    });
  }

  for (let iteration = 0; iteration < maxIterations; iteration++) {
    try {
      const response = await client.chat.completions.create({
        model: 'deepseek-chat',
        messages: messages as any,
        tools: tools as any,
        temperature: 0.7,
      });

      const choice = response.choices[0];
      const finishReason = choice.finish_reason;

      // 如果模型决定调用工具
      if (finishReason === 'tool_calls' && choice.message.tool_calls) {
        // 将 assistant 消息（含 tool_calls）加入上下文
        messages.push({
          role: 'assistant',
          content: choice.message.content || '',
        });

        // 执行每个工具调用
        for (const toolCall of choice.message.tool_calls) {
          const fnName = toolCall.function.name;
          let fnArgs: Record<string, string> = {};

          try {
            fnArgs = JSON.parse(toolCall.function.arguments || '{}');
          } catch {
            fnArgs = {};
          }

          // 自动注入 hotel_id（如果工具需要但用户未传）
          if (!fnArgs.hotel_id && request.hotelId) {
            fnArgs.hotel_id = request.hotelId;
          }

          // 执行工具
          const result = await toolExecutor(fnName, fnArgs);

          // 将工具结果加入上下文
          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            name: fnName,
            content: result,
          });

          allToolCalls.push({
            name: fnName,
            args: fnArgs,
            result,
          });
        }

        // 继续循环，让模型基于工具结果继续推理
        continue;
      }

      // 模型不再调用工具，返回最终回复
      return {
        success: true,
        finalMessage: choice.message.content || '操作已完成。',
        toolCalls: allToolCalls,
        totalTokens: response.usage?.total_tokens,
        iterations: iteration + 1,
      };
    } catch (error) {
      console.error('[FunctionCalling] Iteration error:', error);
      return {
        success: false,
        finalMessage: `AI 调用失败: ${error instanceof Error ? error.message : '未知错误'}`,
        toolCalls: allToolCalls,
        iterations: iteration + 1,
      };
    }
  }

  return {
    success: true,
    finalMessage: '已达到最大推理轮次，以上是目前的结果。',
    toolCalls: allToolCalls,
    iterations: maxIterations,
  };
}

// ========== 降级通道：通过现有 ai-gateway 回退 ==========

/**
 * 当 DeepSeek API 不可用时，降级使用现有 ai-gateway 的 processAIRequest
 * 将工具描述注入 prompt，让模型模拟输出 JSON 格式的工具调用指令
 */
export async function executeFunctionCallingFallback(
  request: FunctionCallingRequest
): Promise<FunctionCallingResponse> {
  const toolsDescription = PMS_TOOLS.map(t => {
    const params = Object.entries(t.function.parameters.properties)
      .map(([key, val]) => `    - ${key}: ${val.description}${val.enum ? ` (可选值: ${val.enum.join('/')})` : ''}`)
      .join('\n');
    return `### ${t.function.name}\n${t.function.description}\n参数:\n${params}`;
  }).join('\n\n');

  const userMessages = request.messages
    .filter(m => m.role === 'user' || m.role === 'assistant')
    .map(m => `${m.role === 'user' ? '用户' : 'AI'}: ${m.content}`)
    .join('\n');

  const prompt = `你需要帮用户完成酒店操作。以下是你可以调用的工具函数：

${toolsDescription}

请分析用户需求，如果需要调用工具，请以如下JSON格式输出：
\`\`\`json
{
  "tool_calls": [
    {
      "name": "工具名",
      "args": { "参数名": "参数值" }
    }
  ],
  "response": "给用户的回复"
}
\`\`\`

如果不需要调用工具，直接回复用户即可。

当前酒店ID: ${request.hotelId}

用户请求：
${userMessages}`;

  const result = await processAIRequest({
    feature: 'ai-chat',
    prompt,
    model: 'deepseek',
    temperature: 0.3,
  });

  if (!result.success) {
    return {
      success: false,
      finalMessage: result.error || 'AI 调用失败',
      toolCalls: [],
      iterations: 1,
    };
  }

  // 尝试解析 JSON 工具调用
  let finalMessage = result.content || '';
  const toolCalls: FunctionCallingResponse['toolCalls'] = [];

  try {
    const jsonMatch = result.content?.match(/```json\n?([\s\S]*?)\n?```/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[1]);
      finalMessage = parsed.response || '';
      if (parsed.tool_calls) {
        for (const tc of parsed.tool_calls) {
          toolCalls.push({
            name: tc.name,
            args: tc.args || {},
            result: '[待执行]',
          });
        }
      }
    }
  } catch {
    // JSON 解析失败，返回原始文本
  }

  return {
    success: true,
    finalMessage,
    toolCalls,
    iterations: 1,
  };
}

// ========== 默认工具执行器（真实数据库实现） ==========

/**
 * 默认工具执行器 - 通过 Supabase 查询真实数据库
 * 每个工具函数对应一个数据库操作
 */
export function createDefaultToolExecutor(): ToolExecutor {
  return async (toolName: string, args: Record<string, string>): Promise<string> => {
    const supabase = getSupabaseClient();
    const hotelId = args.hotel_id || '';

    try {
      switch (toolName) {
        case 'get_room_status': {
          // 查询所有房间及房型信息
          const { data: rooms, error } = await supabase
            .from('rooms')
            .select('id, room_number, status, room_type_id, room_types!inner(id, name)')
            .eq('hotel_id', hotelId);

          if (error) throw error;

          const roomList = rooms || [];
          const totalRooms = roomList.length;

          // 统计各状态房间数
          const statusCounts: Record<string, number> = {};
          for (const r of roomList) {
            statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
          }

          // 按房型分组统计
          const typeMap: Record<string, { type: string; total: number; available: number; occupied: number; dirty: number }> = {};
          for (const r of roomList) {
            const typeName = (r as any).room_types?.name || '未知房型';
            if (!typeMap[typeName]) {
              typeMap[typeName] = { type: typeName, total: 0, available: 0, occupied: 0, dirty: 0 };
            }
            typeMap[typeName].total++;
            if (r.status === 'vacant_clean') typeMap[typeName].available++;
            else if (r.status === 'occupied') typeMap[typeName].occupied++;
            else if (r.status === 'vacant_dirty') typeMap[typeName].dirty++;
          }

          const occupied = statusCounts['occupied'] || 0;
          const available = statusCounts['vacant_clean'] || 0;
          const dirty = statusCounts['vacant_dirty'] || 0;
          const maintenance = statusCounts['maintenance'] || 0;
          const occupancyRate = totalRooms > 0 ? ((occupied / totalRooms) * 100).toFixed(1) + '%' : '0%';

          return JSON.stringify({
            total_rooms: totalRooms,
            available,
            occupied,
            dirty,
            maintenance,
            occupancy_rate: occupancyRate,
            by_type: Object.values(typeMap),
          });
        }

        case 'check_in': {
          const { guest_name, guest_phone, room_type, room_number, nights, rate } = args;
          const nightsNum = parseInt(nights) || 1;
          const checkInDate = new Date().toISOString();
          const checkOutDate = new Date(Date.now() + nightsNum * 86400000).toISOString();

          // 查找或创建客人记录
          let guestId: string | null = null;
          if (guest_phone) {
            const { data: existingGuest } = await supabase
              .from('guests')
              .select('id')
              .eq('hotel_id', hotelId)
              .eq('phone', guest_phone)
              .maybeSingle();
            guestId = existingGuest?.id || null;
          }

          if (!guestId && guest_name) {
            const { data: newGuest, error: insertError } = await supabase
              .from('guests')
              .insert({ hotel_id: hotelId, name: guest_name, phone: guest_phone || null })
              .select('id')
              .single();
            if (insertError) throw insertError;
            guestId = newGuest.id;
          }

          // 查找可用房间
          let roomQuery = supabase
            .from('rooms')
            .select('id, room_number, room_type_id, room_types!inner(name, rack_rate)')
            .eq('hotel_id', hotelId)
            .eq('status', 'vacant_clean');

          if (room_number) {
            roomQuery = roomQuery.eq('room_number', room_number);
          } else if (room_type) {
            roomQuery = roomQuery.filter('room_types.name', 'eq', room_type);
          }

          const { data: availableRooms, error: roomError } = await roomQuery.limit(1);
          if (roomError) throw roomError;
          if (!availableRooms || availableRooms.length === 0) {
            return JSON.stringify({ success: false, error: '无可用房间' });
          }

          const room = availableRooms[0];
          const roomRate = rate || (room as any).room_types?.rack_rate || '0';
          const totalAmount = (parseFloat(roomRate) * nightsNum).toFixed(2);

          // 创建预订记录（状态为 checked_in）
          const { data: reservation, error: resError } = await supabase
            .from('reservations')
            .insert({
              hotel_id: hotelId,
              guest_id: guestId,
              room_id: room.id,
              check_in_date: checkInDate,
              check_out_date: checkOutDate,
              nights: nightsNum,
              room_type: room_type || (room as any).room_types?.name || null,
              rate: roomRate,
              total_amount: totalAmount,
              status: 'checked_in',
              source: 'walk_in',
            })
            .select('id')
            .single();
          if (resError) throw resError;

          // 更新房间状态为在住
          await supabase
            .from('rooms')
            .update({ status: 'occupied', current_guest_id: guestId, updated_at: new Date().toISOString() })
            .eq('id', room.id);

          return JSON.stringify({
            success: true,
            reservation_id: reservation.id,
            room_number: room.room_number,
            guest_name,
            check_in_time: checkInDate,
            check_out_date: checkOutDate,
            total_amount: totalAmount,
          });
        }

        case 'check_out': {
          const { room_number, include_minibar } = args;

          // 查找该房间当前在住预订
          const { data: roomData } = await supabase
            .from('rooms')
            .select('id, current_guest_id')
            .eq('hotel_id', hotelId)
            .eq('room_number', room_number)
            .single();

          if (!roomData) {
            return JSON.stringify({ success: false, error: `未找到房间: ${room_number}` });
          }

          const { data: activeReservation } = await supabase
            .from('reservations')
            .select('id, total_amount, rate, nights, check_in_date')
            .eq('hotel_id', hotelId)
            .eq('room_id', roomData.id)
            .eq('status', 'checked_in')
            .order('check_in_date', { ascending: false })
            .limit(1)
            .maybeSingle();

          let totalCharge = '0.00';
          let minibarCharge = '0.00';

          if (activeReservation) {
            totalCharge = activeReservation.total_amount || '0.00';
            if (include_minibar === 'true') {
              minibarCharge = '128.00'; // 迷你吧固定消费
              totalCharge = (parseFloat(totalCharge) + parseFloat(minibarCharge)).toFixed(2);
            }

            // 更新预订状态
            await supabase
              .from('reservations')
              .update({ status: 'checked_out', updated_at: new Date().toISOString() })
              .eq('id', activeReservation.id);

            // 写入交易记录
            await supabase
              .from('transactions')
              .insert({
                hotel_id: hotelId,
                reservation_id: activeReservation.id,
                guest_id: roomData.current_guest_id,
                type: 'checkout',
                amount: totalCharge,
                payment_method: 'front_desk',
                status: 'completed',
              });
          }

          // 更新房间状态为脏房
          await supabase
            .from('rooms')
            .update({
              status: 'vacant_dirty',
              current_guest_id: null,
              updated_at: new Date().toISOString(),
            })
            .eq('id', roomData.id);

          return JSON.stringify({
            success: true,
            room_number,
            total_charge: `¥${totalCharge}`,
            minibar_charge: `¥${minibarCharge}`,
            checkout_time: new Date().toISOString(),
          });
        }

        case 'adjust_price': {
          const { room_type_id, new_price, start_date, reason } = args;

          // 查询当前价格
          const { data: currentType } = await supabase
            .from('room_types')
            .select('rack_rate')
            .eq('id', room_type_id)
            .eq('hotel_id', hotelId)
            .maybeSingle();

          const oldPrice = currentType?.rack_rate || '0';

          // 更新门市价
          const { error: updateError } = await supabase
            .from('room_types')
            .update({ rack_rate: new_price })
            .eq('id', room_type_id)
            .eq('hotel_id', hotelId);

          if (updateError) throw updateError;

          return JSON.stringify({
            success: true,
            room_type_id,
            old_price: `¥${oldPrice}`,
            new_price: `¥${new_price}`,
            effective_date: start_date,
            reason: reason || '',
          });
        }

        case 'get_daily_report': {
          const reportDate = args.date || new Date(Date.now() - 86400000).toISOString().split('T')[0];
          const dayStart = `${reportDate}T00:00:00+08:00`;
          const dayEnd = `${reportDate}T23:59:59+08:00`;
          const nextDay = new Date(reportDate);
          nextDay.setDate(nextDay.getDate() + 1);
          const nextDayStr = nextDay.toISOString().split('T')[0];

          // 查询当天总房间数
          const { count: totalRooms } = await supabase
            .from('rooms')
            .select('*', { count: 'exact', head: true })
            .eq('hotel_id', hotelId);

          // 查询当天入住的预订
          const { data: checkIns } = await supabase
            .from('reservations')
            .select('id, total_amount, source, rate')
            .eq('hotel_id', hotelId)
            .gte('check_in_date', dayStart)
            .lte('check_in_date', dayEnd);

          // 查询当天退房的预订
          const { data: checkOuts } = await supabase
            .from('reservations')
            .select('id')
            .eq('hotel_id', hotelId)
            .gte('check_out_date', dayStart)
            .lte('check_out_date', dayEnd)
            .eq('status', 'checked_out');

          // 查询当天交易
          const { data: dayTransactions } = await supabase
            .from('transactions')
            .select('amount, channel')
            .eq('hotel_id', hotelId)
            .gte('created_at', dayStart)
            .lte('created_at', dayEnd)
            .eq('status', 'completed');

          // 查询明天到达的预订
          const tomorrowStart = `${nextDayStr}T00:00:00+08:00`;
          const tomorrowEnd = `${nextDayStr}T23:59:59+08:00`;
          const { count: arrivalsTomorrow } = await supabase
            .from('reservations')
            .select('*', { count: 'exact', head: true })
            .eq('hotel_id', hotelId)
            .eq('status', 'confirmed')
            .gte('check_in_date', tomorrowStart)
            .lte('check_in_date', tomorrowEnd);

          // 计算营收数据
          const roomRevenue = (dayTransactions || []).reduce((sum, t) => sum + parseFloat(t.amount || '0'), 0);
          const totalRevenue = roomRevenue;
          const occupiedCount = checkIns?.length || 0;
          const totalRoomCount = totalRooms || 1;
          const occupancyRate = ((occupiedCount / totalRoomCount) * 100).toFixed(1);
          const avgRate = checkIns && checkIns.length > 0
            ? (checkIns.reduce((sum, r) => sum + parseFloat(r.rate || '0'), 0) / checkIns.length).toFixed(0)
            : '0';
          const revpar = ((totalRevenue / totalRoomCount)).toFixed(2);

          // 渠道分布
          const channelMap: Record<string, { orders: number; revenue: number }> = {};
          for (const r of (checkIns || [])) {
            const ch = r.source || '其他';
            if (!channelMap[ch]) channelMap[ch] = { orders: 0, revenue: 0 };
            channelMap[ch].orders++;
            channelMap[ch].revenue += parseFloat(r.total_amount || '0');
          }
          const channelBreakdown = Object.entries(channelMap).map(([channel, data]) => ({
            channel,
            orders: data.orders,
            revenue: `¥${data.revenue.toFixed(0)}`,
          }));

          return JSON.stringify({
            date: reportDate,
            occupancy_rate: `${occupancyRate}%`,
            revpar: `¥${revpar}`,
            total_revenue: `¥${totalRevenue.toFixed(0)}`,
            room_revenue: `¥${roomRevenue.toFixed(0)}`,
            other_revenue: `¥${(totalRevenue - roomRevenue).toFixed(0)}`,
            check_ins: checkIns?.length || 0,
            check_outs: checkOuts?.length || 0,
            arrivals_tomorrow: arrivalsTomorrow || 0,
            avg_daily_rate: `¥${avgRate}`,
            channel_breakdown: channelBreakdown,
          });
        }

        case 'search_guest': {
          const { keyword, vip_only } = args;

          let query = supabase
            .from('guests')
            .select('id, name, phone, vip_level, total_stays, total_spent, created_at')
            .eq('hotel_id', hotelId);

          // 支持按姓名或手机号搜索
          if (keyword) {
            query = query.or(`name.ilike.%${keyword}%,phone.ilike.%${keyword}%`);
          }
          if (vip_only === 'true') {
            query = query.neq('vip_level', 'normal');
          }

          const { data: guests, error: searchError } = await query.limit(20);
          if (searchError) throw searchError;

          return JSON.stringify({
            found: (guests?.length || 0) > 0,
            count: guests?.length || 0,
            guests: (guests || []).map(g => ({
              id: g.id,
              name: g.name,
              phone: g.phone ? g.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') : '',
              vip_level: g.vip_level,
              total_stays: g.total_stays,
              total_spent: `¥${g.total_spent || '0'}`,
              created_at: g.created_at,
            })),
          });
        }

        case 'get_reservations': {
          const { check_in_date, status, source } = args;

          let query = supabase
            .from('reservations')
            .select('id, guest_id, room_id, check_in_date, check_out_date, nights, room_type, rate, total_amount, status, source, guests(name, phone, vip_level)')
            .eq('hotel_id', hotelId);

          if (check_in_date) {
            query = query.gte('check_in_date', `${check_in_date}T00:00:00+08:00`)
              .lte('check_in_date', `${check_in_date}T23:59:59+08:00`);
          }
          if (status) {
            query = query.eq('status', status);
          }
          if (source) {
            query = query.eq('source', source);
          }

          const { data: reservations, error: resError } = await query.order('check_in_date', { ascending: false }).limit(50);
          if (resError) throw resError;

          return JSON.stringify({
            total: reservations?.length || 0,
            reservations: (reservations || []).map(r => ({
              id: r.id,
              guest: (r as any).guests?.name || '散客',
              guest_phone: (r as any).guests?.phone || '',
              vip_level: (r as any).guests?.vip_level || 'normal',
              room_type: r.room_type,
              check_in: r.check_in_date,
              check_out: r.check_out_date,
              nights: r.nights,
              rate: r.rate,
              total_amount: r.total_amount,
              status: r.status,
              source: r.source,
            })),
          });
        }

        case 'send_guest_message': {
          // TODO: 生产环境替换为真实消息发送系统（短信/微信/APP推送）
          // 当前仅记录日志，待消息系统集成后接入
          console.log(`[MockMessage] 发送消息给客人 ${args.guest_id}，渠道: ${args.channel}，内容: ${args.message}`);
          return JSON.stringify({
            success: true,
            channel: args.channel,
            guest_id: args.guest_id,
            sent_at: new Date().toISOString(),
            note: '当前为模拟发送，待消息系统集成',
          });
        }

        case 'get_competitor_prices': {
          // TODO: 生产环境替换为真实竞品数据源（如爬虫、第三方数据服务）
          // 当前返回模拟数据，待竞品数据接入后替换
          const queryDate = args.date || new Date().toISOString().split('T')[0];
          console.log(`[MockCompetitor] 查询竞品价格，酒店: ${hotelId}，日期: ${queryDate}`);
          return JSON.stringify({
            date: queryDate,
            competitors: [
              { name: '周边竞品A', distance: '0.5km', avg_price: '¥298', note: '模拟数据' },
              { name: '周边竞品B', distance: '0.8km', avg_price: '¥358', note: '模拟数据' },
              { name: '周边竞品C', distance: '1.2km', avg_price: '¥428', note: '模拟数据' },
            ],
            avg_competitor_price: '¥361',
            note: '当前为模拟数据，待竞品数据源接入',
          });
        }

        case 'create_workflow_rule': {
          const { name, trigger, condition, action } = args;

          // 构建触发条件配置
          const triggerConfig: Record<string, any> = { type: trigger };
          if (condition) {
            triggerConfig.condition = condition;
          }

          // 构建动作配置
          const actionsConfig = [{ type: action, params: { description: action } }];

          const { data: workflow, error: wfError } = await supabase
            .from('workflows')
            .insert({
              hotel_id: hotelId,
              name: name || 'AI创建的工作流规则',
              trigger_type: trigger,
              trigger_config: triggerConfig,
              conditions: condition ? [{ field: 'auto', operator: 'contains', value: condition }] : null,
              actions: actionsConfig,
              ai_enabled: true,
              ai_prompt: condition || null,
              is_active: true,
              priority: 5,
            })
            .select('id')
            .single();

          if (wfError) throw wfError;

          return JSON.stringify({
            success: true,
            workflow_id: workflow.id,
            name,
            trigger,
            message: '自动化规则已创建并启用',
          });
        }

        default:
          return JSON.stringify({ error: `未知工具: ${toolName}` });
      }
    } catch (error) {
      console.error(`[ToolExecutor] ${toolName} 执行失败:`, error);
      return JSON.stringify({
        error: `工具 ${toolName} 执行失败`,
        detail: error instanceof Error ? error.message : '未知错误',
      });
    }
  };
}
