import {
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { medicines } from "./medicines.schema";
import { suppliers } from "./suppliers.schema";
import { users } from "./users.schema";

export const purchaseStatusEnum = pgEnum("purchase_status", [
  "pending",
  "ordered",
  "received",
  "cancelled",
]);

export const purchasePaymentStatusEnum = pgEnum("purchase_payment_status", [
  "unpaid",
  "partial",
  "paid",
]);

export const purchases = pgTable(
  "purchases",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    supplierId: uuid("supplier_id")
      .notNull()
      .references(() => suppliers.id, { onDelete: "restrict" }),
    invoiceNumber: varchar("invoice_number", { length: 100 }).notNull().unique(),
    orderDate: date("order_date", { mode: "string" }).notNull(),
    receivedDate: date("received_date", { mode: "string" }),
    totalAmount: numeric("total_amount", { precision: 12, scale: 2 })
      .notNull()
      .default("0.00"),
    status: purchaseStatusEnum("status").notNull().default("pending"),
    paymentStatus: purchasePaymentStatusEnum("payment_status")
      .notNull()
      .default("unpaid"),
    notes: text("notes"),
    createdBy: text("created_by")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("purchases_supplier_id_idx").on(table.supplierId),
    index("purchases_status_idx").on(table.status),
    index("purchases_created_at_idx").on(table.createdAt),
  ],
);

export const purchaseItems = pgTable(
  "purchase_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    purchaseId: uuid("purchase_id")
      .notNull()
      .references(() => purchases.id, { onDelete: "cascade" }),
    medicineId: uuid("medicine_id")
      .notNull()
      .references(() => medicines.id, { onDelete: "restrict" }),
    batchNumber: varchar("batch_number", { length: 100 }).notNull(),
    quantity: integer("quantity").notNull(),
    purchasePrice: numeric("purchase_price", {
      precision: 12,
      scale: 2,
    }).notNull(),
    expiryDate: date("expiry_date", { mode: "string" }).notNull(),
    totalPrice: numeric("total_price", { precision: 12, scale: 2 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("purchase_items_purchase_id_idx").on(table.purchaseId),
    index("purchase_items_medicine_id_idx").on(table.medicineId),
  ],
);

export type Purchase = typeof purchases.$inferSelect;
export type NewPurchase = typeof purchases.$inferInsert;
export type PurchaseItem = typeof purchaseItems.$inferSelect;
export type NewPurchaseItem = typeof purchaseItems.$inferInsert;
