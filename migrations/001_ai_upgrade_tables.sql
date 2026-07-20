-- ================================================================
-- AI 升级模块 - 数据库迁移脚本
-- 新增 7 张表，支持 AI 定价/会员偏好/OTA同步/工作流/任务队列
-- 执行方式: 在 Supabase SQL Editor 中执行，或通过 drizzle-kit push
-- 日期: 2026-07-20
-- ================================================================

-- 1. 定价建议表
CREATE TABLE IF NOT EXISTS "pricing_suggestions" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "room_type_id" varchar(36) REFERENCES "room_types"("id"),
  "target_date" timestamp with time zone NOT NULL,
  "suggested_price" numeric(10,2) NOT NULL,
  "current_price" numeric(10,2),
  "occupancy_rate" numeric(5,2),
  "competitor_avg_price" numeric(10,2),
  "confidence" numeric(5,4) DEFAULT 0.75,
  "reasoning" text,
  "status" varchar(20) NOT NULL DEFAULT 'pending',
  "applied" boolean DEFAULT false,
  "applied_at" timestamp with time zone,
  "model_used" varchar(50),
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone
);
CREATE INDEX IF NOT EXISTS "pricing_suggestions_hotel_id_idx" ON "pricing_suggestions"("hotel_id");
CREATE INDEX IF NOT EXISTS "pricing_suggestions_target_date_idx" ON "pricing_suggestions"("target_date");
CREATE INDEX IF NOT EXISTS "pricing_suggestions_status_idx" ON "pricing_suggestions"("status");

-- 2. 会员偏好表
CREATE TABLE IF NOT EXISTS "member_preferences" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "guest_id" varchar(36) NOT NULL REFERENCES "guests"("id") ON DELETE CASCADE,
  "room_temperature" varchar(10),
  "pillow_type" varchar(50),
  "floor_preference" integer,
  "room_side" varchar(30),
  "hardware_preferences" jsonb,
  "dietary_preferences" jsonb,
  "service_preferences" jsonb,
  "behavioral_history" jsonb,
  "special_dates" jsonb,
  "ai_summary" text,
  "last_synced_at" timestamp with time zone,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone
);
CREATE INDEX IF NOT EXISTS "member_preferences_hotel_id_idx" ON "member_preferences"("hotel_id");
CREATE INDEX IF NOT EXISTS "member_preferences_guest_id_idx" ON "member_preferences"("guest_id");

-- 3. OTA 渠道配置表
CREATE TABLE IF NOT EXISTS "ota_channels" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "channel_code" varchar(30) NOT NULL,
  "channel_name" varchar(100) NOT NULL,
  "api_endpoint" text,
  "api_key" text,
  "api_secret" text,
  "hotel_code_on_channel" varchar(100),
  "sync_enabled" boolean NOT NULL DEFAULT false,
  "sync_interval_minutes" integer DEFAULT 30,
  "room_mapping" jsonb,
  "last_sync_at" timestamp with time zone,
  "status" varchar(20) NOT NULL DEFAULT 'active',
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone
);
CREATE INDEX IF NOT EXISTS "ota_channels_hotel_id_idx" ON "ota_channels"("hotel_id");
CREATE INDEX IF NOT EXISTS "ota_channels_channel_code_idx" ON "ota_channels"("channel_code");
CREATE INDEX IF NOT EXISTS "ota_channels_status_idx" ON "ota_channels"("status");

-- 4. OTA 同步日志表
CREATE TABLE IF NOT EXISTS "ota_sync_log" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "channel_id" varchar(36) NOT NULL REFERENCES "ota_channels"("id"),
  "sync_type" varchar(30) NOT NULL,
  "direction" varchar(10) NOT NULL,
  "status" varchar(20) NOT NULL DEFAULT 'success',
  "records_synced" integer DEFAULT 0,
  "error_message" text,
  "request_payload" jsonb,
  "response_payload" jsonb,
  "started_at" timestamp with time zone,
  "completed_at" timestamp with time zone,
  "created_at" timestamp with time zone NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "ota_sync_log_hotel_id_idx" ON "ota_sync_log"("hotel_id");
CREATE INDEX IF NOT EXISTS "ota_sync_log_channel_id_idx" ON "ota_sync_log"("channel_id");
CREATE INDEX IF NOT EXISTS "ota_sync_log_created_at_idx" ON "ota_sync_log"("created_at");

-- 5. 工作流定义表
CREATE TABLE IF NOT EXISTS "workflows" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "name" varchar(200) NOT NULL,
  "description" text,
  "trigger_type" varchar(30) NOT NULL,
  "trigger_config" jsonb NOT NULL,
  "conditions" jsonb,
  "ai_enabled" boolean DEFAULT false,
  "ai_prompt" text,
  "actions" jsonb NOT NULL,
  "priority" integer DEFAULT 0,
  "is_active" boolean NOT NULL DEFAULT true,
  "last_triggered_at" timestamp with time zone,
  "total_executions" integer DEFAULT 0,
  "created_by" varchar(36),
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone
);
CREATE INDEX IF NOT EXISTS "workflows_hotel_id_idx" ON "workflows"("hotel_id");
CREATE INDEX IF NOT EXISTS "workflows_trigger_type_idx" ON "workflows"("trigger_type");
CREATE INDEX IF NOT EXISTS "workflows_is_active_idx" ON "workflows"("is_active");

-- 6. 工作流执行日志表
CREATE TABLE IF NOT EXISTS "workflow_logs" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "workflow_id" varchar(36) NOT NULL REFERENCES "workflows"("id") ON DELETE CASCADE,
  "trigger_data" jsonb,
  "ai_decision" jsonb,
  "actions_executed" jsonb,
  "status" varchar(20) NOT NULL DEFAULT 'completed',
  "error_message" text,
  "execution_time_ms" integer,
  "created_at" timestamp with time zone NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "workflow_logs_hotel_id_idx" ON "workflow_logs"("hotel_id");
CREATE INDEX IF NOT EXISTS "workflow_logs_workflow_id_idx" ON "workflow_logs"("workflow_id");
CREATE INDEX IF NOT EXISTS "workflow_logs_status_idx" ON "workflow_logs"("status");
CREATE INDEX IF NOT EXISTS "workflow_logs_created_at_idx" ON "workflow_logs"("created_at");

-- 7. AI 任务队列表
CREATE TABLE IF NOT EXISTS "ai_task_queue" (
  "id" varchar(36) PRIMARY KEY DEFAULT gen_random_uuid(),
  "hotel_id" varchar(36) NOT NULL REFERENCES "hotels"("id") ON DELETE CASCADE,
  "task_type" varchar(50) NOT NULL,
  "priority" integer DEFAULT 0,
  "payload" jsonb NOT NULL,
  "status" varchar(20) NOT NULL DEFAULT 'pending',
  "result" jsonb,
  "error_message" text,
  "retry_count" integer DEFAULT 0,
  "max_retries" integer DEFAULT 3,
  "scheduled_at" timestamp with time zone,
  "started_at" timestamp with time zone,
  "completed_at" timestamp with time zone,
  "created_by" varchar(36),
  "created_at" timestamp with time zone NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "ai_task_queue_hotel_id_idx" ON "ai_task_queue"("hotel_id");
CREATE INDEX IF NOT EXISTS "ai_task_queue_status_idx" ON "ai_task_queue"("status");
CREATE INDEX IF NOT EXISTS "ai_task_queue_task_type_idx" ON "ai_task_queue"("task_type");
CREATE INDEX IF NOT EXISTS "ai_task_queue_priority_idx" ON "ai_task_queue"("priority");
