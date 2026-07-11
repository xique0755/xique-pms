// AI 模型聚合网关 - 统一调度多模型 + 算力计费

import { consumeCredits, FEATURE_COST } from './credit-service';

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

// 模拟 AI 响应（生产环境替换为真实 API 调用）
async function callModel(model: ModelConfig, prompt: string, _options?: {
  temperature?: number;
  maxTokens?: number;
}): Promise<{ content: string; promptTokens: number; completionTokens: number }> {
  // 模拟 API 延迟
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1500));

  const promptTokens = Math.floor(prompt.length * 1.5);
  const completionTokens = Math.floor(200 + Math.random() * 800);

  // 根据功能类型生成模拟响应
  let content = '';

  if (prompt.includes('日报') || prompt.includes('经营')) {
    content = `## 今日经营日报摘要

### 核心指标
- **入住率**: 78.5%（较昨日 +3.2%）
- **平均房价 (ADR)**: ¥658（较昨日 +¥22）
- **每间可用房收入 (RevPAR)**: ¥516.53
- **总营收**: ¥52,380（较昨日 +8.5%）

### 房态概况
- 总房间数: 120间
- 已入住: 94间 | 空闲: 15间 | 待清洁: 8间 | 维修: 3间
- 今日预抵: 18间 | 今日预离: 22间

### 渠道分布
- OTA渠道: 52%（携程28%，美团15%，其他9%）
- 直销渠道: 35%（小程序18%，前台17%）
- 协议客户: 13%

### AI 建议
1. 周末预计入住率将达92%，建议适当上调房价10-15%
2. 携程评分近期下降至4.6，建议重点关注差评回复
3. 下周三有大型会议，建议提前锁定团队房`;
  } else if (prompt.includes('定价') || prompt.includes('价格')) {
    content = `## 智能定价建议

基于历史数据、竞品分析和需求预测，建议如下调整：

| 房型 | 当前价 | 建议价 | 调整幅度 | 预期收益变化 |
|------|--------|--------|---------|------------|
| 标准大床房 | ¥458 | ¥488 | +6.5% | +¥1,440/天 |
| 豪华大床房 | ¥658 | ¥698 | +6.1% | +¥1,600/天 |
| 山景套房 | ¥880 | ¥928 | +5.5% | +¥960/天 |
| 总统套房 | ¥2,880 | ¥3,180 | +10.4% | +¥600/天 |

### 定价依据
1. **需求弹性**: 本周末预订率已达72%，属于高需求时段
2. **竞品对标**: 周边同档次酒店周末均价上浮8-12%
3. **历史趋势**: 近4周同期入住率均超过75%

### 风险提示
- 如连续3天入住率低于60%，建议回调价格`;
  } else if (prompt.includes('评价') || prompt.includes('回复')) {
    content = `## AI 评价回复建议

**客人评价**: "房间很干净，早餐品种丰富，就是隔音不太好，晚上有点吵。"

**推荐回复**:

> 尊敬的宾客，感谢您选择入住并分享宝贵体验！很高兴您对房间卫生和早餐品种的认可，这是我们团队一直以来的坚持。关于您提到的隔音问题，我们已安排工程部门进行排查和优化，同时前台备有耳塞可供借用。期待您下次光临，我们一定给您更完美的入住体验！

**回复策略**: 先感谢肯定 → 正面回应问题 → 说明改进措施 → 表达期待`;
  } else if (prompt.includes('小红书') || prompt.includes('笔记')) {
    content = `## 小红书种草笔记

**标题**: 这家酒店美到失语！落地窗看日落绝了🌅

**正文**:
姐妹们！！这家酒店我真的要吹爆！

📍位置：市中心但超安静，步行5分钟到商圈
🏨房间：落地窗正对江景，日落时分美哭了
🛏️床品：80支长绒棉，睡感绝绝子
🍳早餐：品种超多，现做松饼必吃！

💰人均500+，性价比绝了
📸拍照点：大堂旋转楼梯、顶楼无边泳池、房间落地窗

⚠️Tips：
1. 提前预约高楼层江景房
2. 顶楼泳池日落时段最美
3. 早餐7:30去人最少

#酒店推荐 #度假 #周末去哪儿 #网红酒店`;
  } else {
    content = `收到您的问题，我来为您分析：

"${prompt.slice(0, 50)}${prompt.length > 50 ? '...' : ''}"

基于当前酒店运营数据，我的建议如下：

1. **核心指标正常**：入住率、ADR、RevPAR 均在健康区间
2. **关注点**：建议关注近期OTA渠道评分变化
3. **优化建议**：可以通过调整价格策略和渠道分配来提升收益

如需更详细的分析，请告诉我具体关注的方面。`;
  }

  return { content, promptTokens, completionTokens };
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
