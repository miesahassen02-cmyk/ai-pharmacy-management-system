import {
  boolean,
  index,
  integer,
  numeric,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { categories } from "./categories.schema";

export const medicines = pgTable(
  "medicines",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    genericName: varchar("generic_name", { length: 200 }).notNull(),
    sku: varchar("sku", { length: 80 }).notNull().unique(),
    barcode: varchar("barcode", { length: 100 }).unique(),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "restrict" }),
    strength: varchar("strength", { length: 100 }),
    dosageForm: varchar("dosage_form", { length: 80 }).notNull(),
    manufacturer: varchar("manufacturer", { length: 160 }),
    description: text("description"),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    reorderLevel: integer("reorder_level").notNull().default(10),
    prescriptionRequired: boolean("prescription_required")
      .notNull()
      .default(false),
    isActive: boolean("is_active").notNull().default(true),
    imageUrl: text("image_url"),
    imagePublicId: text("image_public_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("medicines_name_idx").on(table.name),
    index("medicines_generic_name_idx").on(table.genericName),
    index("medicines_category_id_idx").on(table.categoryId),
    index("medicines_is_active_idx").on(table.isActive),
  ],
);

export type Medicine = typeof medicines.$inferSelect;
export type NewMedicine = typeof medicines.$inferInsert;
