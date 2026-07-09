# AGENTS.md - 喜雀AIPMS

## 项目概览

喜雀AIPMS 是一款 AI 驱动的智能酒店管理系统（Property Management System），基于 Next.js 16 + React 19 + TypeScript 构建。

## 技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI**: shadcn/ui + Tailwind CSS 4
- **Charts**: Recharts
- **Icons**: Lucide React

## 目录结构

```
src/
├── app/
│   ├── layout.tsx          # 根布局（侧边栏 + 顶栏）
│   ├── page.tsx            # 运营总览仪表盘
│   ├── rooms/page.tsx      # 房态管理
│   ├── reservations/page.tsx # 预订管理
│   ├── guests/page.tsx     # 宾客中心
│   ├── ai-assistant/page.tsx # AI 智能助手
│   ├── settings/page.tsx   # 系统设置
│   └── globals.css         # 全局样式 + 品牌色
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx     # 侧边栏导航
│   │   └── header.tsx      # 顶部栏
│   └── ui/                 # shadcn/ui 组件
├── lib/
│   ├── utils.ts            # 工具函数
│   └── mock-data.ts        # 模拟数据（房间、预订、营收）
└── hooks/
```

## 核心功能

1. **运营总览**：入住率、营收趋势、房态分布、最新预订
2. **房态管理**：按楼层可视化房态，支持筛选/搜索/详情面板
3. **预订管理**：预订列表、状态筛选、来源筛选、新建预订
4. **宾客中心**：宾客档案、VIP等级、消费记录、偏好记录
5. **AI 助手**：对话式交互，运营分析、营收预测、优化建议
6. **系统设置**：酒店信息、通知、安全、外观配置

## 设计规范

- 品牌主色：琥珀金 `#D4A853`
- 侧边栏：墨石墨 `#1A1F2E`
- 内容区背景：暖灰白 `oklch(0.975 0.003 80)`
- 详见 `DESIGN.md`

## 开发命令

- `pnpm dev` - 启动开发服务
- `pnpm build` - 构建生产版本
- `pnpm start` - 启动生产服务
- `pnpm ts-check` - TypeScript 类型检查
- `pnpm lint` - ESLint 检查
