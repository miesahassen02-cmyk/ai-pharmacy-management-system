import {
  date,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { customers } from "./customers.schema";
import { users } from "./users.schema";

export const prescriptionStatusEnum = pgEnum("prescription_status", [
  "pending",
  "verified",
  "dispensed",
  "rejected",
]);

export const prescriptions = pgTable(
  "prescriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    doctorName: varchar("doctor_name", { length: 160 }).notNull(),
    doctorLicense: varchar("doctor_license", { length: 80 }),
    prescriptionDate: date("prescription_date", { mode: "string" }).notNull(),
    imageUrl: text("image_url"),
    imagePublicId: text("image_public_id"),
    verifiedByPharmacistId: text("verified_by_pharmacist_id").references(
      () => users.id,
      { onDelete: "set null" },
    ),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    status: prescriptionStatusEnum("status").notNull().default("pending"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("prescriptions_customer_id_idx").on(table.customerId),
    index("prescriptions_status_idx").on(table.status),
    index("prescriptions_verified_by_idx").on(table.verifiedByPharmacistId),
  ],
);

export type Prescription = typeof prescriptions.$inferSelect;
export type NewPrescription = typeof prescriptions.$inferInsert;
