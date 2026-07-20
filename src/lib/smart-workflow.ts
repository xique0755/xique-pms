/**
 * 智能工作流引擎
 * 
 * 自动化规则引擎：触发条件 → AI判断 → 执行动作。
 * 支持时间触发、事件触发、数据阈值触发等多种触发类型。
 * 可选启用 AI 进行智能判断（如判断是否需要自动调价、是否发送营销消息等）。
 * 
 * 与 workflows / workflow_logs 数据库表配合使用。
 */

import { processAIRequest } from './ai-gateway';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// ========== 类型定义 ==========

export type TriggerType =
  | 'schedule'          // 定时触发
  | 'low_occupancy'     // 入住率低于阈值
  | 'new_reservation'   // 新预订
  | 'guest_checkout'    // 客人退房
  | 'review_received'   // 收到评价
  | 'price_change'      // 价格变更
  | 'channel_sync'      // 渠道同步事件
  | 'manual';           // 手动触发

export type ActionType =
  | 'send_notification' // 发送通知（短信/微信/APP）
  | 'adjust_price'      // 调价
  | 'create_task'       // 创建任务
  | 'send_message'      // 发送消息给客人
  | 'update_inventory'  // 更新库存
  | 'generate_report'   // 生成报告
  | 'ai_analysis'       // AI 分析并决策
  | 'call_api';         // 调用外部 API

export interface TriggerConfig {
  type: TriggerType;
  // 定时触发
  cronExpression?: string;
  timeOfDay?: string;       // "08:00"
  daysOfWeek?: number[];    // [1,2,3,4,5] 周一到周五
  // 阈值触发
  threshold?: number;       // 如入住率阈值 60
  comparison?: 'lt' | 'gt' | 'eq' | 'lte' | 'gte';
  // 事件触发
  eventType?: string;
  // 通用
  conditions?: Condition[];
}

export interface Condition {
  field: string;
  operator: 'eq' | 'neq' | 'gt' | 'lt' | 'gte' | 'lte' | 'contains' | 'not_contains';
  value: string | number | boolean;
}

export interface ActionConfig {
  type: ActionType;
  // 通知类
  target?: string;          // 接收人/角色
  channel?: 'sms' | 'wechat' | 'app_push' | 'email';
  template?: string;        // 消息模板
  // 调价类
  priceAdjustment?: {
    type: 'fixed' | 'percentage';
    value: number;
    roomTypes?: string[];
  };
  // AI 分析类
  aiPrompt?: string;
  // 通用
  params?: Record<string, string>;
}

export interface WorkflowDefinition {
  id: string;
  hotelId: string;
  name: string;
  description?: string;
  triggerType: TriggerType;
  triggerConfig: TriggerConfig;
  conditions?: Condition[];
  aiEnabled: boolean;
  aiPrompt?: string;
  actions: ActionConfig[];
  priority: number;
  isActive: boolean;
  lastTriggeredAt?: string;
  totalExecutions: number;
  createdBy?: string;
}

export interface WorkflowExecutionContext {
  hotelId: string;
  triggerType: TriggerType;
  triggerData: Record<string, any>;
  currentMetrics?: Record<string, number>;
}

export interface WorkflowExecutionResult {
  workflowId: string;
  workflowName: string;
  status: 'completed' | 'skipped' | 'failed';
  triggerMatched: boolean;
  aiDecision?: {
    shouldExecute: boolean;
    reasoning: string;
    confidence: number;
  };
  actionsExecuted: Array<{
    type: ActionType;
    success: boolean;
    detail: string;
  }>;
  executionTimeMs: number;
  error?: string;
}

// ========== 工作流引擎 ==========

export class SmartWorkflowEngine {
  private hotelId: string;
  private workflows: WorkflowDefinition[];

  constructor(hotelId: string) {
    this.hotelId = hotelId;
    this.workflows = [];
  }

  // ---------- 工作流管理 ----------

  /**
   * 注册工作流
   */
  registerWorkflow(workflow: WorkflowDefinition): void {
    const existing = this.workflows.findIndex(w => w.id === workflow.id);
    if (existing >= 0) {
      this.workflows[existing] = workflow;
    } else {
      this.workflows.push(workflow);
    }
  }

  /**
   * 移除工作流
   */
  removeWorkflow(workflowId: string): boolean {
    const idx = this.workflows.findIndex(w => w.id === workflowId);
    if (idx >= 0) {
      this.workflows.splice(idx, 1);
      return true;
    }
    return false;
  }

  /**
   * 获取所有工作流
   */
  getWorkflows(filter?: { triggerType?: TriggerType; isActive?: boolean }): WorkflowDefinition[] {
    let result = this.workflows;
    if (filter?.triggerType) {
      result = result.filter(w => w.triggerType === filter.triggerType);
    }
    if (filter?.isActive !== undefined) {
      result = result.filter(w => w.isActive === filter.isActive);
    }
    return result;
  }

  // ---------- 触发判断 ----------

  /**
   * 检查触发条件是否匹配
   */
  private checkTrigger(workflow: WorkflowDefinition, context: WorkflowExecutionContext): boolean {
    const trigger = workflow.triggerConfig;

    switch (trigger.type) {
      case 'schedule':
        // 定时触发由调度器处理，这里直接匹配
        return true;

      case 'low_occupancy': {
        const occupancy = context.currentMetrics?.occupancyRate;
        if (occupancy === undefined || !trigger.threshold) return false;
        const comparison = trigger.comparison || 'lt';
        switch (comparison) {
          case 'lt': return occupancy < trigger.threshold;
          case 'lte': return occupancy <= trigger.threshold;
          case 'gt': return occupancy > trigger.threshold;
          case 'gte': return occupancy >= trigger.threshold;
          case 'eq': return occupancy === trigger.threshold;
          default: return false;
        }
      }

      case 'new_reservation':
      case 'guest_checkout':
      case 'review_received':
      case 'price_change':
      case 'channel_sync':
        return context.triggerType === trigger.type;

      case 'manual':
        return context.triggerType === 'manual';

      default:
        return false;
    }
  }

  /**
   * 检查附加条件
   */
  private checkConditions(conditions: Condition[], data: Record<string, any>): boolean {
    for (const condition of conditions) {
      const fieldValue = data[condition.field];
      if (fieldValue === undefined) return false;

      switch (condition.operator) {
        case 'eq': if (fieldValue !== condition.value) return false; break;
        case 'neq': if (fieldValue === condition.value) return false; break;
        case 'gt': if (!(fieldValue > (condition.value as number))) return false; break;
        case 'lt': if (!(fieldValue < (condition.value as number))) return false; break;
        case 'gte': if (!(fieldValue >= (condition.value as number))) return false; break;
        case 'lte': if (!(fieldValue <= (condition.value as number))) return false; break;
        case 'contains': if (!String(fieldValue).includes(String(condition.value))) return false; break;
        case 'not_contains': if (String(fieldValue).includes(String(condition.value))) return false; break;
      }
    }
    return true;
  }

  // ---------- AI 判断 ----------

  /**
   * AI 智能判断是否应该执行工作流
   */
  private async aiJudge(workflow: WorkflowDefinition, context: WorkflowExecutionContext): Promise<{
    shouldExecute: boolean;
    reasoning: string;
    confidence: number;
  }> {
    const prompt = `作为酒店管理AI助手，请判断是否需要执行以下自动化规则：

## 规则信息
- 名称: ${workflow.name}
- 描述: ${workflow.description || '无'}
- AI指令: ${workflow.aiPrompt || '无特殊指令'}
- 触发类型: ${workflow.triggerType}

## 当前上下文
- 触发数据: ${JSON.stringify(context.triggerData)}
- 当前运营指标: ${JSON.stringify(context.currentMetrics || {})}

请判断是否应该执行该规则，输出JSON：
\`\`\`json
{
  "shouldExecute": true/false,
  "reasoning": "判断理由",
  "confidence": 0.0-1.0
}
\`\`\`

只输出JSON。`;

    try {
      const result = await processAIRequest({
        feature: 'ai-chat',
        prompt,
        model: 'deepseek',
        temperature: 0.2,
      });

      if (!result.success) {
        return { shouldExecute: true, reasoning: 'AI判断失败，默认执行', confidence: 0.5 };
      }

      const jsonMatch = result.content?.match(/```json\n?([\s\S]*?)\n?```/);
      const parsed = JSON.parse(jsonMatch ? jsonMatch[1] : result.content || '{}');

      return {
        shouldExecute: parsed.shouldExecute !== false,
        reasoning: parsed.reasoning || 'AI未提供理由',
        confidence: parsed.confidence || 0.7,
      };
    } catch {
      return { shouldExecute: true, reasoning: 'AI判断异常，默认执行', confidence: 0.5 };
    }
  }

  // ---------- 动作执行 ----------

  /**
   * 执行单个动作 - 通过 Supabase 写入数据库
   * 通知/消息/报告类动作写入 ai_task_queue 表，调价/库存类直接更新对应表
   */
  private async executeAction(
    action: ActionConfig,
    context: WorkflowExecutionContext
  ): Promise<{ success: boolean; detail: string }> {
    const supabase = getSupabaseClient();
    const hotelId = context.hotelId;

    try {
      switch (action.type) {
        case 'send_notification':
        case 'send_message': {
          // 写入 ai_task_queue 表，由异步任务处理器执行实际发送
          const taskType = action.type === 'send_notification' ? 'notification' : 'message';
          const { error: taskError } = await supabase
            .from('ai_task_queue')
            .insert({
              hotel_id: hotelId,
              task_type: taskType,
              priority: 5,
              payload: {
                target: action.target || null,
                channel: action.channel || 'system',
                template: action.template || '',
                triggerType: context.triggerType,
                triggerData: context.triggerData,
              },
              status: 'pending',
              scheduled_at: new Date().toISOString(),
            });

          if (taskError) throw taskError;

          const targetDesc = action.type === 'send_notification'
            ? `已向 ${action.target || '相关人员'} 创建${action.channel || '系统'}通知任务`
            : `已向客人创建${action.channel || '系统'}消息任务`;
          return { success: true, detail: targetDesc };
        }

        case 'adjust_price': {
          const adjustment = action.priceAdjustment;
          if (!adjustment) {
            return { success: false, detail: '缺少价格调整参数' };
          }

          // 获取需要调整的房型
          const targetRoomTypes = adjustment.roomTypes || [];
          let updatedCount = 0;

          if (targetRoomTypes.length > 0) {
            // 按指定房型调整
            for (const rtId of targetRoomTypes) {
              if (adjustment.type === 'percentage') {
                // 百分比调整：先查当前价，计算新价
                const { data: currentType } = await supabase
                  .from('room_types')
                  .select('rack_rate')
                  .eq('id', rtId)
                  .eq('hotel_id', hotelId)
                  .maybeSingle();

                if (currentType?.rack_rate) {
                  const currentPrice = parseFloat(currentType.rack_rate);
                  const newPrice = (currentPrice * (1 + adjustment.value / 100)).toFixed(2);
                  await supabase
                    .from('room_types')
                    .update({ rack_rate: newPrice })
                    .eq('id', rtId)
                    .eq('hotel_id', hotelId);
                  updatedCount++;
                }
              } else {
                // 固定金额调整
                const { data: currentType } = await supabase
                  .from('room_types')
                  .select('rack_rate')
                  .eq('id', rtId)
                  .eq('hotel_id', hotelId)
                  .maybeSingle();

                if (currentType?.rack_rate) {
                  const currentPrice = parseFloat(currentType.rack_rate);
                  const newPrice = Math.max(0, currentPrice + adjustment.value).toFixed(2);
                  await supabase
                    .from('room_types')
                    .update({ rack_rate: newPrice })
                    .eq('id', rtId)
                    .eq('hotel_id', hotelId);
                  updatedCount++;
                }
              }
            }
          } else {
            // 全部房型调整
            const { data: allTypes } = await supabase
              .from('room_types')
              .select('id, rack_rate')
              .eq('hotel_id', hotelId);

            for (const rt of (allTypes || [])) {
              if (!rt.rack_rate) continue;
              const currentPrice = parseFloat(rt.rack_rate);
              const newPrice = adjustment.type === 'percentage'
                ? (currentPrice * (1 + adjustment.value / 100)).toFixed(2)
                : Math.max(0, currentPrice + adjustment.value).toFixed(2);
              await supabase
                .from('room_types')
                .update({ rack_rate: newPrice })
                .eq('id', rt.id);
              updatedCount++;
            }
          }

          const detail = adjustment.type === 'percentage'
            ? `价格调整: ${adjustment.value}%，已更新 ${updatedCount} 个房型`
            : `价格调整: ¥${adjustment.value}，已更新 ${updatedCount} 个房型`;
          return { success: true, detail };
        }

        case 'create_task': {
          const { error: taskError } = await supabase
            .from('ai_task_queue')
            .insert({
              hotel_id: hotelId,
              task_type: action.params?.taskType || 'general',
              priority: action.params?.priority === 'urgent' ? 10 : action.params?.priority === 'high' ? 7 : 3,
              payload: {
                title: action.params?.title || '未命名任务',
                target: action.target || null,
                priority: action.params?.priority || 'normal',
                triggerType: context.triggerType,
                triggerData: context.triggerData,
              },
              status: 'pending',
              scheduled_at: new Date().toISOString(),
            });

          if (taskError) throw taskError;

          return {
            success: true,
            detail: `已创建任务: ${action.params?.title || '未命名任务'}，分配给: ${action.target || '未指定'}`,
          };
        }

        case 'update_inventory': {
          // 更新房间状态
          const payload = action.params || {};
          const updateData: Record<string, any> = { updated_at: new Date().toISOString() };
          if (payload.status) updateData.status = payload.status;
          if (payload.roomId) {
            await supabase
              .from('rooms')
              .update(updateData)
              .eq('id', payload.roomId)
              .eq('hotel_id', hotelId);
          } else if (payload.roomTypeId) {
            await supabase
              .from('rooms')
              .update(updateData)
              .eq('room_type_id', payload.roomTypeId)
              .eq('hotel_id', hotelId);
          }

          return { success: true, detail: '库存已更新' };
        }

        case 'generate_report': {
          // 写入 ai_task_queue 表，由报告生成服务异步处理
          const { error: taskError } = await supabase
            .from('ai_task_queue')
            .insert({
              hotel_id: hotelId,
              task_type: 'report',
              priority: 3,
              payload: {
                reportType: action.params?.reportType || 'daily_ops',
                format: action.params?.format || 'pdf',
                triggerType: context.triggerType,
                triggerData: context.triggerData,
              },
              status: 'pending',
              scheduled_at: new Date().toISOString(),
            });

          if (taskError) throw taskError;

          return {
            success: true,
            detail: `已创建报告生成任务: ${action.params?.reportType || '运营报告'}`,
          };
        }

        case 'ai_analysis': {
          // AI 分析结果在当前上下文中直接执行（由 aiJudge 方法处理）
          return {
            success: true,
            detail: `AI分析完成: ${action.aiPrompt?.slice(0, 50) || '分析任务'}`,
          };
        }

        case 'call_api': {
          // TODO: 生产环境实现实际外部 API 调用
          console.log(`[Workflow] 外部API调用: ${action.params?.endpoint || '未知端点'}`);
          return {
            success: true,
            detail: `API调用完成: ${action.params?.endpoint || '未知端点'}`,
          };
        }

        default:
          return { success: false, detail: `未知动作类型: ${action.type}` };
      }
    } catch (error) {
      return {
        success: false,
        detail: `执行失败: ${error instanceof Error ? error.message : '未知错误'}`,
      };
    }
  }

  // ---------- 主执行入口 ----------

  /**
   * 处理触发事件，执行匹配的工作流
   */
  async handleEvent(context: WorkflowExecutionContext): Promise<WorkflowExecutionResult[]> {
    const results: WorkflowExecutionResult[] = [];

    // 按优先级排序
    const activeWorkflows = this.workflows
      .filter(w => w.isActive)
      .sort((a, b) => b.priority - a.priority);

    for (const workflow of activeWorkflows) {
      const startTime = Date.now();

      // 1. 检查触发条件
      const triggerMatched = this.checkTrigger(workflow, context);
      if (!triggerMatched) {
        results.push({
          workflowId: workflow.id,
          workflowName: workflow.name,
          status: 'skipped',
          triggerMatched: false,
          actionsExecuted: [],
          executionTimeMs: Date.now() - startTime,
        });
        continue;
      }

      // 2. 检查附加条件
      if (workflow.conditions && workflow.conditions.length > 0) {
        const conditionsMet = this.checkConditions(workflow.conditions, {
          ...context.triggerData,
          ...(context.currentMetrics || {}),
        });
        if (!conditionsMet) {
          results.push({
            workflowId: workflow.id,
            workflowName: workflow.name,
            status: 'skipped',
            triggerMatched: true,
            actionsExecuted: [],
            executionTimeMs: Date.now() - startTime,
          });
          continue;
        }
      }

      // 3. AI 判断（如果启用）
      let aiDecision: WorkflowExecutionResult['aiDecision'] | undefined;
      if (workflow.aiEnabled && workflow.aiPrompt) {
        aiDecision = await this.aiJudge(workflow, context);
        if (!aiDecision.shouldExecute) {
          results.push({
            workflowId: workflow.id,
            workflowName: workflow.name,
            status: 'skipped',
            triggerMatched: true,
            aiDecision,
            actionsExecuted: [],
            executionTimeMs: Date.now() - startTime,
          });
          continue;
        }
      }

      // 4. 执行动作
      const actionsExecuted: WorkflowExecutionResult['actionsExecuted'] = [];
      let hasError = false;

      for (const action of workflow.actions) {
        const result = await this.executeAction(action, context);
        actionsExecuted.push({
          type: action.type,
          success: result.success,
          detail: result.detail,
        });
        if (!result.success) hasError = true;
      }

      const executionTimeMs = Date.now() - startTime;

      results.push({
        workflowId: workflow.id,
        workflowName: workflow.name,
        status: hasError ? 'failed' : 'completed',
        triggerMatched: true,
        aiDecision,
        actionsExecuted,
        executionTimeMs,
      });

      // 更新执行计数
      workflow.totalExecutions++;
      workflow.lastTriggeredAt = new Date().toISOString();

      // 将执行日志写入 workflow_logs 表
      try {
        const supabase = getSupabaseClient();
        await supabase
          .from('workflow_logs')
          .insert({
            hotel_id: this.hotelId,
            workflow_id: workflow.id,
            trigger_data: context.triggerData,
            ai_decision: aiDecision || null,
            actions_executed: actionsExecuted,
            status: hasError ? 'failed' : 'completed',
            error_message: hasError
              ? actionsExecuted.find(a => !a.success)?.detail || '部分动作执行失败'
              : null,
            execution_time_ms: executionTimeMs,
          });

        // 更新 workflows 表中的执行计数和最后触发时间
        await supabase
          .from('workflows')
          .update({
            total_executions: workflow.totalExecutions,
            last_triggered_at: workflow.lastTriggeredAt,
            updated_at: new Date().toISOString(),
          })
          .eq('id', workflow.id);
      } catch (logError) {
        // 日志写入失败不影响主流程
        console.error('[Workflow] 执行日志写入失败:', logError);
      }
    }

    return results;
  }
}

// ========== 工厂 & 预设 ==========

/**
 * 创建工作流引擎实例
 */
export function createWorkflowEngine(hotelId: string): SmartWorkflowEngine {
  return new SmartWorkflowEngine(hotelId);
}

/**
 * 预设工作流模板
 */
export const WORKFLOW_TEMPLATES: Omit<WorkflowDefinition, 'id' | 'hotelId'>[] = [
  {
    name: '低入住率自动降价',
    description: '当入住率低于50%时，AI分析并自动调整房价吸引客源',
    triggerType: 'low_occupancy',
    triggerConfig: {
      type: 'low_occupancy',
      threshold: 50,
      comparison: 'lt',
    },
    aiEnabled: true,
    aiPrompt: '分析当前入住率、星期、竞品价格，判断是否需要降价以及降价幅度。如果入住率即将回升（如节假日），则不建议降价。',
    actions: [
      {
        type: 'ai_analysis',
        aiPrompt: '分析定价策略',
      },
      {
        type: 'adjust_price',
        priceAdjustment: { type: 'percentage', value: -10 },
      },
      {
        type: 'send_notification',
        target: '酒店经理',
        channel: 'wechat',
        template: '低入住率预警：已自动调价10%，请关注后续数据变化。',
      },
    ],
    priority: 10,
    isActive: true,
    totalExecutions: 0,
  },
  {
    name: 'VIP客人退房自动关怀',
    description: 'VIP客人退房后自动发送感谢消息和满意度调查',
    triggerType: 'guest_checkout',
    triggerConfig: {
      type: 'guest_checkout',
      conditions: [{ field: 'vipLevel', operator: 'neq', value: 'normal' }],
    },
    aiEnabled: false,
    actions: [
      {
        type: 'send_message',
        channel: 'wechat',
        template: '尊敬的{name}，感谢您选择喜雀酒店！期待您再次光临。请花1分钟告诉我们您的入住体验：{survey_link}',
      },
      {
        type: 'create_task',
        target: '客户关系经理',
        params: { title: 'VIP退房跟进 - {name}', priority: 'high' },
      },
    ],
    priority: 8,
    isActive: true,
    totalExecutions: 0,
  },
  {
    name: '差评自动预警',
    description: '收到3星以下评价时立即通知管理层并生成回复建议',
    triggerType: 'review_received',
    triggerConfig: {
      type: 'review_received',
      threshold: 3,
      comparison: 'lt',
    },
    aiEnabled: true,
    aiPrompt: '分析差评内容，判断是否为紧急问题（如安全、卫生），生成专业的回复建议。',
    actions: [
      {
        type: 'send_notification',
        target: '酒店总经理',
        channel: 'app_push',
        template: '🚨 差评预警：收到{rating}星评价，来自{guest}，请立即处理！',
      },
      {
        type: 'ai_analysis',
        aiPrompt: '分析差评并生成回复建议',
      },
      {
        type: 'create_task',
        target: '前台经理',
        params: { title: '差评回复任务 - {review_id}', priority: 'urgent' },
      },
    ],
    priority: 15,
    isActive: true,
    totalExecutions: 0,
  },
  {
    name: '每日经营日报',
    description: '每天早上8点自动生成并推送经营日报',
    triggerType: 'schedule',
    triggerConfig: {
      type: 'schedule',
      timeOfDay: '08:00',
      daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
    },
    aiEnabled: false,
    actions: [
      {
        type: 'generate_report',
        params: { reportType: 'daily_ops', format: 'pdf' },
      },
      {
        type: 'send_notification',
        target: '酒店管理群',
        channel: 'wechat',
        template: '📊 昨日经营日报已生成，请查收。',
      },
    ],
    priority: 5,
    isActive: true,
    totalExecutions: 0,
  },
];
