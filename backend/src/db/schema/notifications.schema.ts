import {
  boolean,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { inventoryBatches } from "./inventory.schema";
import { medicines } from "./medicines.schema";
import { userRoleEnum } from "./users.schema";

export const notificationTypeEnum = pgEnum("notification_type", [
  "low_stock",
  "expiring_soon",
  "expired",
  "prescription_pending",
  "system",
]);

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    type: notificationTypeEnum("type").notNull(),
    title: varchar("title", { length: 180 }).notNull(),
    message: text("message").notNull(),
    medicineId: uuid("medicine_id").references(() => medicines.id, {
      onDelete: "cascade",
    }),
    batchId: uuid("batch_id").references(() => inventoryBatches.id, {
      onDelete: "cascade",
    }),
    targetRole: userRoleEnum("target_role"),
    isRead: boolean("is_read").notNull().default(false),
    readAt: timestamp("read_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("notifications_type_idx").on(table.type),
    index("notifications_is_read_idx").on(table.isRead),
    index("notifications_created_at_idx").on(table.createdAt),
  ],
);

export type Notification = typeof notifications.$inferSelect;
export type NewNotification = typeof notifications.$inferInsert;
