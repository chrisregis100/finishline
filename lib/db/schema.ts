import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").notNull().default("user"),
  timezone: text("timezone").notNull().default("UTC"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
});

export const accounts = pgTable("accounts", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true, mode: "date" }),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true, mode: "date" }),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const verifications = pgTable("verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const goals = pgTable("goals", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  sourceUrl: text("source_url"),
  kind: text("kind").notNull(),
  unitLabel: text("unit_label").notNull(),
  totalUnits: integer("total_units").notNull(),
  startingUnits: integer("starting_units").notNull(),
  unitsDone: integer("units_done").notNull(),
  minutesPerDay: integer("minutes_per_day").notNull(),
  daysPerWeek: integer("days_per_week").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  timezone: text("timezone").notNull(),
  status: text("status").notNull(),
  planIntro: text("plan_intro").notNull().default(""),
  paymentStatus: text("payment_status").notNull().default("unpaid"),
  amountCents: integer("amount_cents").notNull().default(7900),
  stripeCheckoutSessionId: text("stripe_checkout_session_id"),
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  devPayment: boolean("dev_payment").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const planDays = pgTable("plan_days", {
  id: text("id").primaryKey(),
  goalId: text("goal_id")
    .notNull()
    .references(() => goals.id, { onDelete: "cascade" }),
  dayNumber: integer("day_number").notNull(),
  date: text("date").notNull(),
  isRest: boolean("is_rest").notNull(),
  isReview: boolean("is_review").notNull(),
  reviewWeek: integer("review_week"),
  targetUnits: integer("target_units").notNull(),
  unitStart: integer("unit_start"),
  unitEnd: integer("unit_end"),
  title: text("title").notNull(),
  detail: text("detail").notNull(),
}, (table) => [uniqueIndex("plan_days_goal_day_idx").on(table.goalId, table.dayNumber)]);

export const checkIns = pgTable(
  "check_ins",
  {
    id: text("id").primaryKey(),
    goalId: text("goal_id")
      .notNull()
      .references(() => goals.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    planDayId: text("plan_day_id")
      .notNull()
      .references(() => planDays.id, { onDelete: "cascade" }),
    outcome: text("outcome").notNull(),
    unitsApplied: integer("units_applied").notNull(),
    note: text("note").notNull().default(""),
    aiReply: text("ai_reply").notNull().default(""),
    clientId: text("client_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("check_ins_client_idx").on(table.clientId),
    uniqueIndex("check_ins_day_idx").on(table.planDayId),
  ],
);

export const weeklyReviews = pgTable(
  "weekly_reviews",
  {
    id: text("id").primaryKey(),
    goalId: text("goal_id")
      .notNull()
      .references(() => goals.id, { onDelete: "cascade" }),
    weekNumber: integer("week_number").notNull(),
    summary: text("summary").notNull(),
    pace: text("pace").notNull(),
    expectedUnits: integer("expected_units").notNull(),
    actualUnits: integer("actual_units").notNull(),
    decision: text("decision").notNull(),
    minutesPerDay: integer("minutes_per_day").notNull(),
    daysPerWeek: integer("days_per_week").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("weekly_reviews_goal_week_idx").on(table.goalId, table.weekNumber)],
);

export const refundRequests = pgTable(
  "refund_requests",
  {
    id: text("id").primaryKey(),
    goalId: text("goal_id")
      .notNull()
      .references(() => goals.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    status: text("status").notNull(),
    amountCents: integer("amount_cents").notNull(),
    userNote: text("user_note").notNull().default(""),
    adminNote: text("admin_note").notNull().default(""),
    stripeRefundId: text("stripe_refund_id"),
    simulated: boolean("simulated").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
    reviewedAt: timestamp("reviewed_at", { withTimezone: true, mode: "date" }),
    reviewedBy: text("reviewed_by"),
  },
  (table) => [uniqueIndex("refund_requests_goal_idx").on(table.goalId)],
);

export const stripeEvents = pgTable("stripe_events", {
  id: text("id").primaryKey(),
  type: text("type").notNull(),
  status: text("status").notNull(),
  error: text("error"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const avatars = pgTable("avatars", {
  userId: text("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  dataUrl: text("data_url").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const mailOutbox = pgTable("mail_outbox", {
  id: text("id").primaryKey(),
  email: text("email").notNull(),
  url: text("url").notNull(),
  purpose: text("purpose").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const authSchema = {
  user: users,
  session: sessions,
  account: accounts,
  verification: verifications,
};

export const schema = {
  ...authSchema,
  goals,
  planDays,
  checkIns,
  weeklyReviews,
  refundRequests,
  stripeEvents,
  avatars,
  mailOutbox,
};

export type Goal = typeof goals.$inferSelect;
export type PlanDayRow = typeof planDays.$inferSelect;
export type CheckIn = typeof checkIns.$inferSelect;
export type WeeklyReview = typeof weeklyReviews.$inferSelect;
export type RefundRequest = typeof refundRequests.$inferSelect;
