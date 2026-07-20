import { sql } from "drizzle-orm";
import {
  pgTable, serial, varchar, text, integer, numeric, boolean, timestamp, jsonb, index,
} from "drizzle-orm/pg-core";

// ========== 系统表（禁止删除） ==========
export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updated_at: timestamp("updated_at", { withTimezone: true, mode: "string" }).defaultNow(),
});

// ========== 酒店表 ==========
export const hotels = pgTable(
  "hotels",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    name: varchar("name", { length: 200 }).notNull(),
    brand: varchar("brand", { length: 100 }),
    star_level: varchar("star_level", { length: 20 }),
    province: varchar("province", { length: 50 }),
    city: varchar("city", { length: 50 }),
    address: text("address"),
    contact_name: varchar("contact_name", { length: 100 }),
    contact_phone: varchar("contact_phone", { length: 20 }),
    contact_email: varchar("contact_email", { length: 200 }),
    room_count: integer("room_count").default(0),
    package: varchar("package", { length: 50 }).default("basic"),
    status: varchar("status", { length: 30 }).default("active").notNull(),
    contract_start: timestamp("contract_start", { withTimezone: true }),
    contract_end: timestamp("contract_end", { withTimezone: true }),
    wechat_sub_mch_id: varchar("wechat_sub_mch_id", { length: 100 }),
    alipay_sub_pid: varchar("alipay_sub_pid", { length: 100 }),
    metadata: jsonb("metadata"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("hotels_status_idx").on(table.status),
    index("hotels_city_idx").on(table.city),
  ]
);

// ========== 房型表 ==========
export const roomTypes = pgTable(
  "room_types",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 100 }).notNull(),
    bed_type: varchar("bed_type", { length: 50 }),
    area_sqm: numeric("area_sqm", { precision: 6, scale: 2 }),
    max_guests: integer("max_guests").default(2),
    rack_rate: numeric("rack_rate", { precision: 10, scale: 2 }),
    total_count: integer("total_count").default(0),
    status: varchar("status", { length: 20 }).default("active").notNull(),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("room_types_hotel_id_idx").on(table.hotel_id),
  ]
);

// ========== 房间表 ==========
export const rooms = pgTable(
  "rooms",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    room_type_id: varchar("room_type_id", { length: 36 }).notNull().references(() => roomTypes.id),
    room_number: varchar("room_number", { length: 20 }).notNull(),
    floor: integer("floor"),
    status: varchar("status", { length: 20 }).default("vacant_clean").notNull(),
    current_guest_id: varchar("current_guest_id", { length: 36 }),
    notes: text("notes"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("rooms_hotel_id_idx").on(table.hotel_id),
    index("rooms_status_idx").on(table.status),
    index("rooms_room_type_id_idx").on(table.room_type_id),
  ]
);

// ========== 宾客表 ==========
export const guests = pgTable(
  "guests",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 100 }).notNull(),
    phone: varchar("phone", { length: 20 }),
    id_card: varchar("id_card", { length: 30 }),
    email: varchar("email", { length: 200 }),
    vip_level: varchar("vip_level", { length: 20 }).default("normal"),
    total_stays: integer("total_stays").default(0),
    total_spent: numeric("total_spent", { precision: 12, scale: 2 }).default("0"),
    preferences: jsonb("preferences"),
    tags: jsonb("tags"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("guests_hotel_id_idx").on(table.hotel_id),
    index("guests_phone_idx").on(table.phone),
    index("guests_vip_level_idx").on(table.vip_level),
  ]
);

// ========== 预订表 ==========
export const reservations = pgTable(
  "reservations",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    guest_id: varchar("guest_id", { length: 36 }).references(() => guests.id),
    room_id: varchar("room_id", { length: 36 }).references(() => rooms.id),
    confirmation_number: varchar("confirmation_number", { length: 50 }),
    check_in_date: timestamp("check_in_date", { withTimezone: true }).notNull(),
    check_out_date: timestamp("check_out_date", { withTimezone: true }).notNull(),
    nights: integer("nights"),
    room_type: varchar("room_type", { length: 100 }),
    rate: numeric("rate", { precision: 10, scale: 2 }),
    total_amount: numeric("total_amount", { precision: 12, scale: 2 }),
    status: varchar("status", { length: 30 }).default("confirmed").notNull(),
    source: varchar("source", { length: 50 }),
    channel_order_id: varchar("channel_order_id", { length: 100 }),
    special_requests: text("special_requests"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("reservations_hotel_id_idx").on(table.hotel_id),
    index("reservations_guest_id_idx").on(table.guest_id),
    index("reservations_status_idx").on(table.status),
    index("reservations_check_in_idx").on(table.check_in_date),
  ]
);

// ========== 交易记录表 ==========
export const transactions = pgTable(
  "transactions",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    reservation_id: varchar("reservation_id", { length: 36 }).references(() => reservations.id),
    guest_id: varchar("guest_id", { length: 36 }).references(() => guests.id),
    type: varchar("type", { length: 30 }).notNull(),
    amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
    payment_method: varchar("payment_method", { length: 30 }),
    channel: varchar("channel", { length: 50 }),
    status: varchar("status", { length: 20 }).default("completed").notNull(),
    reference_no: varchar("reference_no", { length: 100 }),
    notes: text("notes"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("transactions_hotel_id_idx").on(table.hotel_id),
    index("transactions_type_idx").on(table.type),
    index("transactions_created_at_idx").on(table.created_at),
  ]
);

// ========== 算力账户表 ==========
export const creditAccounts = pgTable(
  "credit_accounts",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    balance: integer("balance").default(0).notNull(),
    total_recharged: integer("total_recharged").default(0),
    total_consumed: integer("total_consumed").default(0),
    level: varchar("level", { length: 30 }).default("basic"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("credit_accounts_hotel_id_idx").on(table.hotel_id),
  ]
);

// ========== 算力交易记录表 ==========
export const creditTransactions = pgTable(
  "credit_transactions",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    account_id: varchar("account_id", { length: 36 }).notNull().references(() => creditAccounts.id),
    type: varchar("type", { length: 20 }).notNull(),
    amount: integer("amount").notNull(),
    balance_after: integer("balance_after"),
    channel: varchar("channel", { length: 50 }),
    model: varchar("model", { length: 50 }),
    tokens: integer("tokens"),
    title: varchar("title", { length: 200 }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("credit_transactions_hotel_id_idx").on(table.hotel_id),
    index("credit_transactions_account_id_idx").on(table.account_id),
    index("credit_transactions_created_at_idx").on(table.created_at),
  ]
);

// ========== 审计日志表 ==========
export const auditLogs = pgTable(
  "audit_logs",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).references(() => hotels.id),
    user_id: varchar("user_id", { length: 36 }),
    action: varchar("action", { length: 50 }).notNull(),
    resource_type: varchar("resource_type", { length: 50 }),
    resource_id: varchar("resource_id", { length: 36 }),
    detail: jsonb("detail"),
    ip_address: varchar("ip_address", { length: 50 }),
    user_agent: text("user_agent"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("audit_logs_hotel_id_idx").on(table.hotel_id),
    index("audit_logs_action_idx").on(table.action),
    index("audit_logs_created_at_idx").on(table.created_at),
  ]
);

// ========== 系统用户表 ==========
export const users = pgTable(
  "users",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    username: varchar("username", { length: 100 }).notNull(),
    password_hash: varchar("password_hash", { length: 200 }).notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    role: varchar("role", { length: 30 }).default("receptionist").notNull(),
    phone: varchar("phone", { length: 20 }),
    email: varchar("email", { length: 200 }),
    is_active: boolean("is_active").default(true).notNull(),
    last_login_at: timestamp("last_login_at", { withTimezone: true }),
    login_fail_count: integer("login_fail_count").default(0),
    locked_until: timestamp("locked_until", { withTimezone: true }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("users_hotel_id_idx").on(table.hotel_id),
    index("users_username_idx").on(table.username),
    index("users_role_idx").on(table.role),
  ]
);


// ================================================================
// AI 升级模块 - 新增表定义（以下追加于 2026-07-20）
// ================================================================

// ========== 定价建议表 ==========
export const pricingSuggestions = pgTable(
  "pricing_suggestions",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    room_type_id: varchar("room_type_id", { length: 36 }).references(() => roomTypes.id),
    target_date: timestamp("target_date", { withTimezone: true }).notNull(),
    suggested_price: numeric("suggested_price", { precision: 10, scale: 2 }).notNull(),
    current_price: numeric("current_price", { precision: 10, scale: 2 }),
    occupancy_rate: numeric("occupancy_rate", { precision: 5, scale: 2 }),
    competitor_avg_price: numeric("competitor_avg_price", { precision: 10, scale: 2 }),
    confidence: numeric("confidence", { precision: 5, scale: 4 }).default("0.75"),
    reasoning: text("reasoning"),
    status: varchar("status", { length: 20 }).default("pending").notNull(),
    applied: boolean("applied").default(false),
    applied_at: timestamp("applied_at", { withTimezone: true }),
    model_used: varchar("model_used", { length: 50 }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("pricing_suggestions_hotel_id_idx").on(table.hotel_id),
    index("pricing_suggestions_target_date_idx").on(table.target_date),
    index("pricing_suggestions_status_idx").on(table.status),
  ]
);

// ========== 会员偏好表 ==========
export const memberPreferences = pgTable(
  "member_preferences",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    guest_id: varchar("guest_id", { length: 36 }).notNull().references(() => guests.id, { onDelete: "cascade" }),
    room_temperature: varchar("room_temperature", { length: 10 }),
    pillow_type: varchar("pillow_type", { length: 50 }),
    floor_preference: integer("floor_preference"),
    room_side: varchar("room_side", { length: 30 }),
    hardware_preferences: jsonb("hardware_preferences"),
    dietary_preferences: jsonb("dietary_preferences"),
    service_preferences: jsonb("service_preferences"),
    behavioral_history: jsonb("behavioral_history"),
    special_dates: jsonb("special_dates"),
    ai_summary: text("ai_summary"),
    last_synced_at: timestamp("last_synced_at", { withTimezone: true }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("member_preferences_hotel_id_idx").on(table.hotel_id),
    index("member_preferences_guest_id_idx").on(table.guest_id),
  ]
);

// ========== OTA 渠道配置表 ==========
export const otaChannels = pgTable(
  "ota_channels",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    channel_code: varchar("channel_code", { length: 30 }).notNull(),
    channel_name: varchar("channel_name", { length: 100 }).notNull(),
    api_endpoint: text("api_endpoint"),
    api_key: text("api_key"),
    api_secret: text("api_secret"),
    hotel_code_on_channel: varchar("hotel_code_on_channel", { length: 100 }),
    sync_enabled: boolean("sync_enabled").default(false).notNull(),
    sync_interval_minutes: integer("sync_interval_minutes").default(30),
    room_mapping: jsonb("room_mapping"),
    last_sync_at: timestamp("last_sync_at", { withTimezone: true }),
    status: varchar("status", { length: 20 }).default("active").notNull(),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("ota_channels_hotel_id_idx").on(table.hotel_id),
    index("ota_channels_channel_code_idx").on(table.channel_code),
    index("ota_channels_status_idx").on(table.status),
  ]
);

// ========== OTA 同步日志表 ==========
export const otaSyncLog = pgTable(
  "ota_sync_log",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    channel_id: varchar("channel_id", { length: 36 }).notNull().references(() => otaChannels.id),
    sync_type: varchar("sync_type", { length: 30 }).notNull(),
    direction: varchar("direction", { length: 10 }).notNull(),
    status: varchar("status", { length: 20 }).default("success").notNull(),
    records_synced: integer("records_synced").default(0),
    error_message: text("error_message"),
    request_payload: jsonb("request_payload"),
    response_payload: jsonb("response_payload"),
    started_at: timestamp("started_at", { withTimezone: true }),
    completed_at: timestamp("completed_at", { withTimezone: true }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("ota_sync_log_hotel_id_idx").on(table.hotel_id),
    index("ota_sync_log_channel_id_idx").on(table.channel_id),
    index("ota_sync_log_created_at_idx").on(table.created_at),
  ]
);

// ========== 工作流定义表 ==========
export const workflows = pgTable(
  "workflows",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 200 }).notNull(),
    description: text("description"),
    trigger_type: varchar("trigger_type", { length: 30 }).notNull(),
    trigger_config: jsonb("trigger_config").notNull(),
    conditions: jsonb("conditions"),
    ai_enabled: boolean("ai_enabled").default(false),
    ai_prompt: text("ai_prompt"),
    actions: jsonb("actions").notNull(),
    priority: integer("priority").default(0),
    is_active: boolean("is_active").default(true).notNull(),
    last_triggered_at: timestamp("last_triggered_at", { withTimezone: true }),
    total_executions: integer("total_executions").default(0),
    created_by: varchar("created_by", { length: 36 }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("workflows_hotel_id_idx").on(table.hotel_id),
    index("workflows_trigger_type_idx").on(table.trigger_type),
    index("workflows_is_active_idx").on(table.is_active),
  ]
);

// ========== 工作流执行日志表 ==========
export const workflowLogs = pgTable(
  "workflow_logs",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    workflow_id: varchar("workflow_id", { length: 36 }).notNull().references(() => workflows.id, { onDelete: "cascade" }),
    trigger_data: jsonb("trigger_data"),
    ai_decision: jsonb("ai_decision"),
    actions_executed: jsonb("actions_executed"),
    status: varchar("status", { length: 20 }).default("completed").notNull(),
    error_message: text("error_message"),
    execution_time_ms: integer("execution_time_ms"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("workflow_logs_hotel_id_idx").on(table.hotel_id),
    index("workflow_logs_workflow_id_idx").on(table.workflow_id),
    index("workflow_logs_status_idx").on(table.status),
    index("workflow_logs_created_at_idx").on(table.created_at),
  ]
);

// ========== AI 任务队列表 ==========
export const aiTaskQueue = pgTable(
  "ai_task_queue",
  {
    id: varchar("id", { length: 36 }).primaryKey().default(sql`gen_random_uuid()`),
    hotel_id: varchar("hotel_id", { length: 36 }).notNull().references(() => hotels.id, { onDelete: "cascade" }),
    task_type: varchar("task_type", { length: 50 }).notNull(),
    priority: integer("priority").default(0),
    payload: jsonb("payload").notNull(),
    status: varchar("status", { length: 20 }).default("pending").notNull(),
    result: jsonb("result"),
    error_message: text("error_message"),
    retry_count: integer("retry_count").default(0),
    max_retries: integer("max_retries").default(3),
    scheduled_at: timestamp("scheduled_at", { withTimezone: true }),
    started_at: timestamp("started_at", { withTimezone: true }),
    completed_at: timestamp("completed_at", { withTimezone: true }),
    created_by: varchar("created_by", { length: 36 }),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("ai_task_queue_hotel_id_idx").on(table.hotel_id),
    index("ai_task_queue_status_idx").on(table.status),
    index("ai_task_queue_task_type_idx").on(table.task_type),
    index("ai_task_queue_priority_idx").on(table.priority),
  ]
);
