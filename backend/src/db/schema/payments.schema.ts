import {
  index,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { sales } from "./sales.schema";
import { users } from "./users.schema";

export const paymentMethodEnum = pgEnum("payment_method", [
  "cash",
  "card",
  "mobile_payment",
  "insurance",
]);

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    saleId: uuid("sale_id")
      .notNull()
      .references(() => sales.id, { onDelete: "cascade" }),
    paymentMethod: paymentMethodEnum("payment_method").notNull(),
    amountPaid: numeric("amount_paid", { precision: 12, scale: 2 }).notNull(),
    changeGiven: numeric("change_given", { precision: 12, scale: 2 })
      .notNull()
      .default("0.00"),
    transactionReference: varchar("transaction_reference", { length: 120 }),
    processedBy: text("processed_by")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("payments_sale_id_idx").on(table.saleId),
    index("payments_method_idx").on(table.paymentMethod),
    index("payments_created_at_idx").on(table.createdAt),
  ],
);

export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;
