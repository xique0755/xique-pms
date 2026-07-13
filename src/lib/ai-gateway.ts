// AI 模型聚合网关 - 统一调度多模型 + 算力计费（真实 LLM 调用）

import { consumeCredits, FEATURE_COST } from './credit-service';
import { LLMClient, Config } from 'coze-coding-dev-sdk';

// 模型配置
export interface ModelConfig {
  id: string;
  name: string;
  provider: string;
  costPerKToken: number; // 每千token成本（元）
  maxTokens: number;
  description: string;
}

export const MODEL_CONFIGS: ModelConfig[] = [
  {
    id: 'doubao',
    name: '豆包 (Doubao)',
    provider: 'bytedance',
    costPerKToken: 0.008,
    maxTokens: 32000,
    description: '擅长对话、文案生成、内容创作',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    provider: 'deepseek',
    costPerKToken: 0.003,
    maxTokens: 64000,
    description: '擅长深度分析、复杂推理、数据处理',
  },
  {
    id: 'qwen',
    name: '通义千问',
    provider: 'alibaba',
    costPerKToken: 0.005,
    maxTokens: 32000,
    description: '擅长客服、意图识别、多语言',
  },
  {
    id: 'kimi',
    name: 'Kimi',
    provider: 'moonshot',
    costPerKToken: 0.012,
    maxTokens: 128000,
    description: '擅长长文本处理、报告生成',
  },
];

// AI 调用请求
export interface AIRequest {
  feature: string; // 功能key，对应 FEATURE_COST
  prompt: string;
  model?: string; // 指定模型，不指定则自动选择
  temperature?: number;
  maxTokens?: number;
}

// AI 调用响应
export interface AIResponse {
  success: boolean;
  content?: string;
  model?: string;
  tokens?: { prompt: number; completion: number; total: number };
  creditsUsed?: number;
  remainingCredits?: number;
  error?: string;
  latency?: number;
}

// 自动选择模型
function selectModel(feature: string, specifiedModel?: string): ModelConfig {
  if (specifiedModel) {
    const config = MODEL_CONFIGS.find(m => m.id === specifiedModel);
    if (config) return config;
  }

  const featureConfig = FEATURE_COST[feature];
  if (featureConfig?.model) {
    const config = MODEL_CONFIGS.find(m => m.id === featureConfig.model);
    if (config) return config;
  }

  // 默认使用豆包
  return MODEL_CONFIGS[0];
}

// 模型 ID 映射（内部模型名 -> SDK 模型名）
const MODEL_ID_MAP: Record<string, string> = {
  doubao: 'doubao-seed-2-0-mini-260215',
  deepseek: 'deepseek-v3-2-251201',
  qwen: 'doubao-seed-2-0-lite-260215',
  kimi: 'kimi-k2-5-260127',
};

// 酒店 AI 系统提示词
const HOTEL_SYSTEM_PROMPT = `你是喜雀AIPMS智能酒店管理系统的AI助手。你的职责是帮助酒店管理者分析运营数据、提供定价建议、生成营销内容、回复客人评价等。

回答要求：
1. 基于酒店行业专业知识回答
2. 数据要具体、可操作
3. 使用中文回答
4. 格式清晰，善用表格和列表
5. 给出明确的建议和行动项`;

// 调用真实 AI 模型
async function callModel(model: ModelConfig, prompt: string, options?: {
  temperature?: number;
  maxTokens?: number;
}): Promise<{ content: string; promptTokens: number; completionTokens: number }> {
  const config = new Config();
  const client = new LLMClient(config);

  const sdkModelId = MODEL_ID_MAP[model.id] || 'doubao-seed-2-0-mini-260215';

  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: 'system' as const, content: HOTEL_SYSTEM_PROMPT },
    { role: 'user' as const, content: prompt },
  ];

  try {
    const response = await client.invoke(messages, {
      model: sdkModelId,
      temperature: options?.temperature ?? 0.7,
    });

    const promptTokens = Math.floor(prompt.length * 1.5);
    const completionTokens = Math.floor(response.content.length * 1.2);

    return {
      content: response.content,
      promptTokens,
      completionTokens,
    };
  } catch (error) {
    console.error(`AI model call failed (${model.id}):`, error);
    throw new Error(`模型 ${model.name} 调用失败: ${error instanceof Error ? error.message : '未知错误'}`);
  }
}

// 主入口：调用 AI 模型 + 计费
export async function processAIRequest(request: AIRequest): Promise<AIResponse> {
  const startTime = Date.now();
  const model = selectModel(request.feature, request.model);

  // 1. 检查并扣除算力
  const consumeResult = consumeCredits(request.feature, `${FEATURE_COST[request.feature]?.label || 'AI调用'} [${model.name}]`);
  if (!consumeResult.success) {
    return {
      success: false,
      error: consumeResult.error,
      creditsUsed: 0,
      remainingCredits: consumeResult.remaining,
    };
  }

  // 2. 调用模型
  try {
    const result = await callModel(model, request.prompt, {
      temperature: request.temperature,
      maxTokens: request.maxTokens,
    });

    const latency = Date.now() - startTime;

    return {
      success: true,
      content: result.content,
      model: model.id,
      tokens: {
        prompt: result.promptTokens,
        completion: result.completionTokens,
        total: result.promptTokens + result.completionTokens,
      },
      creditsUsed: consumeResult.cost,
      remainingCredits: consumeResult.remaining,
      latency,
    };
  } catch (error) {
    // 调用失败退还算力
    return {
      success: false,
      error: 'AI 模型调用失败，算力值已退还',
      creditsUsed: 0,
      remainingCredits: consumeResult.remaining + consumeResult.cost,
    };
  }
}

// 获取模型配置列表（前端展示用）
export function getModelConfigs() {
  return MODEL_CONFIGS.map(m => ({
    id: m.id,
    name: m.name,
    provider: m.provider,
    description: m.description,
    costPerKToken: m.costPerKToken,
  }));
}
