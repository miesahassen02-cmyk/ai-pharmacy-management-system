import {
  boolean,
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const suppliers = pgTable(
  "suppliers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyName: varchar("company_name", { length: 200 }).notNull(),
    contactPerson: varchar("contact_person", { length: 150 }),
    email: varchar("email", { length: 160 }),
    phone: varchar("phone", { length: 30 }).notNull(),
    address: text("address"),
    taxId: varchar("tax_id", { length: 80 }),
    paymentTerms: varchar("payment_terms", { length: 120 }),
    documentUrl: text("document_url"),
    documentPublicId: text("document_public_id"),
    notes: text("notes"),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("suppliers_company_name_idx").on(table.companyName),
    index("suppliers_is_active_idx").on(table.isActive),
  ],
);

export type Supplier = typeof suppliers.$inferSelect;
export type NewSupplier = typeof suppliers.$inferInsert;
