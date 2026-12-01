import {
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { medicines } from "./medicines.schema";
import { suppliers } from "./suppliers.schema";
import { users } from "./users.schema";

export const inventoryBatchStatusEnum = pgEnum("inventory_batch_status", [
  "active",
  "low_stock",
  "expired",
  "depleted",
  "quarantined",
]);

export const stockAdjustmentReasonEnum = pgEnum("stock_adjustment_reason", [
  "damaged",
  "expired",
  "lost",
  "recount",
  "returned",
]);

export const inventoryBatches = pgTable(
  "inventory_batches",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    medicineId: uuid("medicine_id")
      .notNull()
      .references(() => medicines.id, { onDelete: "restrict" }),
    supplierId: uuid("supplier_id").references(() => suppliers.id, {
      onDelete: "set null",
    }),
    batchNumber: varchar("batch_number", { length: 100 }).notNull(),
    quantity: integer("quantity").notNull(),
    initialQuantity: integer("initial_quantity").notNull(),
    purchasePrice: numeric("purchase_price", {
      precision: 12,
      scale: 2,
    }).notNull(),
    expiryDate: date("expiry_date", { mode: "string" }).notNull(),
    receivedAt: timestamp("received_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    status: inventoryBatchStatusEnum("status").notNull().default("active"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    uniqueIndex("inventory_batches_medicine_batch_uidx").on(
      table.medicineId,
      table.batchNumber,
    ),
    index("inventory_batches_fefo_idx").on(table.medicineId, table.expiryDate),
    index("inventory_batches_expiry_date_idx").on(table.expiryDate),
    index("inventory_batches_status_idx").on(table.status),
  ],
);

export const stockAdjustments = pgTable(
  "stock_adjustments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    batchId: uuid("batch_id")
      .notNull()
      .references(() => inventoryBatches.id, { onDelete: "restrict" }),
    medicineId: uuid("medicine_id")
      .notNull()
      .references(() => medicines.id, { onDelete: "restrict" }),
    adjustedBy: text("adjusted_by")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    quantityChange: integer("quantity_change").notNull(),
    reason: stockAdjustmentReasonEnum("reason").notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("stock_adjustments_batch_id_idx").on(table.batchId),
    index("stock_adjustments_medicine_id_idx").on(table.medicineId),
  ],
);

export type InventoryBatch = typeof inventoryBatches.$inferSelect;
export type NewInventoryBatch = typeof inventoryBatches.$inferInsert;
export type StockAdjustment = typeof stockAdjustments.$inferSelect;
export type NewStockAdjustment = typeof stockAdjustments.$inferInsert;
