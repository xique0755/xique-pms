# 喜雀PMS AI升级模块集成清单

## 📋 文件变更概览

### 新增文件（5个）

| 文件路径 | 用途 | 行数 |
|---------|------|------|
| `src/lib/ai-function-calling.ts` | DeepSeek V4 Function Calling 增强通道 | ~310行 |
| `src/lib/ota-smart-connector.ts` | OTA 渠道智能连接器 | ~350行 |
| `src/lib/smart-workflow.ts` | 智能工作流引擎 | ~370行 |
| `src/app/api/ai/revenue/route.ts` | 收益优化器 API | ~220行 |
| `src/app/api/ai/member/route.ts` | 会员智能系统 API | ~300行 |

### 修改文件（2个）

| 文件路径 | 修改内容 |
|---------|---------|
| `src/storage/database/shared/schema.ts` | 追加 7 张新表定义（+193行） |
| `src/lib/credit-service.ts` | 追加 7 个新功能算力计费配置（+8行） |

---

## 🗄️ 新增数据库表（7张）

| 表名 | 用途 | 关联 |
|------|------|------|
| `pricing_suggestions` | AI定价建议存储 | hotels, room_types |
| `member_preferences` | 会员偏好画像 | hotels, guests |
| `ota_channels` | OTA渠道配置 | hotels |
| `ota_sync_log` | OTA同步日志 | hotels, ota_channels |
| `workflows` | 自动化工作流规则 | hotels |
| `workflow_logs` | 工作流执行日志 | hotels, workflows |
| `ai_task_queue` | AI异步任务队列 | hotels |

---

## 🔌 架构关系

```
┌─────────────────────────────────────────────────────┐
│                    前端页面                           │
│  ai-workbench / ai-master / revenue-board / member  │
└──────────┬──────────────┬──────────────┬────────────┘
           │              │              │
     ┌─────▼─────┐  ┌────▼────┐  ┌─────▼──────┐
     │ /api/ai/* │  │ 已有API │  │ 新增API     │
     │ (已有)    │  │         │  │ revenue/    │
     │           │  │         │  │ member      │
     └─────┬─────┘  └────┬────┘  └─────┬──────┘
           │              │              │
     ┌─────▼──────────────▼──────────────▼──────┐
     │          ai-gateway.ts (现有)              │
     │    processAIRequest → 多模型调度 + 计费     │
     └─────────────────┬────────────────────────┘
                       │
     ┌─────────────────▼────────────────────────┐
     │     ai-function-calling.ts (新增)         │
     │  DeepSeek V4 Function Calling 增强通道    │
     │  10个PMS工具函数（查房/入住/退房/调价...）  │
     └──────────────────────────────────────────┘
                       │
     ┌─────────┬───────┴────────┬──────────┐
     │         │                │          │
 ┌───▼───┐ ┌───▼────┐ ┌───────▼──┐ ┌────▼─────┐
 │revenue│ │member  │ │ota-smart │ │workflow  │
 │优化器 │ │智能系统│ │connector │ │引擎      │
 └───────┘ └────────┘ └──────────┘ └──────────┘
```

---

## 🔑 需要配置的环境变量

```bash
# 新增（ai-function-calling.ts 使用）
DEEPSEEK_API_KEY=sk-xxx          # DeepSeek API 密钥
DEEPSEEK_BASE_URL=https://api.deepseek.com  # 可选，默认值已内置

# 新增（npm依赖）
# openai  ← 需要安装，用于 OpenAI 兼容接口调用 DeepSeek
```

---

## 📦 需要安装的依赖

```bash
pnpm add openai
```

`openai` 包用于 ai-function-calling.ts 中调用 DeepSeek 的 Function Calling 接口（DeepSeek 兼容 OpenAI API 格式）。

---

## ✅ 下一步工作

### 优先级 P0（立即可做）

1. **安装 openai 依赖**
   ```bash
   pnpm add openai
   ```

2. **配置 DEEPSEEK_API_KEY 环境变量**
   - 在 `.env.local` 中添加 `DEEPSEEK_API_KEY=你的密钥`

3. **数据库迁移**
   - 运行 `pnpm drizzle-kit push` 或 `pnpm drizzle-kit migrate` 创建 7 张新表
   - 或手动执行生成的 SQL

### 优先级 P1（功能对接）

4. **收益优化器 API 对接数据库**
   - 将 `route.ts` 中的 TODO 部分替换为 Drizzle ORM 查询
   - `pricingSuggestions` 表的 CRUD 操作

5. **会员系统 API 对接数据库**
   - 将 Mock 数据替换为 `memberPreferences` 表查询
   - 对接 `guests` 表获取真实客人数据

6. **OTA 连接器对接真实 API**
   - 实现各 OTA 平台的 API 签名/鉴权
   - 实现 `syncSingleChannel` 中的真实 HTTP 请求
   - 对接 `ota_channels` / `ota_sync_log` 表

### 优先级 P2（功能完善）

7. **工作流引擎持久化**
   - 将工作流定义持久化到 `workflows` 表
   - 执行日志写入 `workflow_logs` 表
   - 实现定时任务调度器（Cron Job / Node-cron）

8. **AI 任务队列消费者**
   - 实现 `ai_task_queue` 表的消费者逻辑
   - 支持重试、超时、优先级排序

9. **前端页面开发**
   - 收益优化面板（可视化定价建议）
   - 会员画像详情卡片
   - OTA 同步状态仪表盘
   - 工作流规则编辑器

### 优先级 P3（优化增强）

10. **Function Calling 工具执行器替换**
    - 将 `createDefaultToolExecutor()` 的 Mock 实现替换为真实数据库操作
    - 添加权限校验（如退房需主管确认）

11. **性能优化**
    - OTA 同步并发化（Promise.allSettled）
    - AI 调用增加缓存层（相似请求复用结果）
    - 工作流引擎异步化

---

## ⚠️ 注意事项

1. **不破坏现有功能**：所有新增文件为扩展，未修改任何现有文件的核心逻辑
2. **算力计费已集成**：新增7个功能的算力消耗已配置在 credit-service.ts
3. **代码风格一致**：使用 TypeScript 严格模式、export interface/type、async/await
4. **数据库表已含索引**：每张新表都按查询模式建了合理的索引
5. **降级策略**：ai-function-calling.ts 提供 fallback 到现有 ai-gateway 的降级通道
