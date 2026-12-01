import { relations } from "drizzle-orm";
import { accounts, sessions } from "./auth.schema";
import { auditLogs } from "./audit-logs.schema";
import { categories } from "./categories.schema";
import { customers } from "./customers.schema";
import { inventoryBatches, stockAdjustments } from "./inventory.schema";
import { medicines } from "./medicines.schema";
import { notifications } from "./notifications.schema";
import { payments } from "./payments.schema";
import { prescriptions } from "./prescriptions.schema";
import { purchaseItems, purchases } from "./purchases.schema";
import { saleItems, sales } from "./sales.schema";
import { suppliers } from "./suppliers.schema";
import { users } from "./users.schema";

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
  accounts: many(accounts),
  salesAsCashier: many(sales, { relationName: "sale_cashier" }),
  cancelledSales: many(sales, { relationName: "sale_cancelled_by" }),
  processedPayments: many(payments),
  purchasesCreated: many(purchases),
  verifiedPrescriptions: many(prescriptions),
  stockAdjustments: many(stockAdjustments),
  auditLogs: many(auditLogs),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  medicines: many(medicines),
}));

export const medicinesRelations = relations(medicines, ({ one, many }) => ({
  category: one(categories, {
    fields: [medicines.categoryId],
    references: [categories.id],
  }),
  batches: many(inventoryBatches),
  stockAdjustments: many(stockAdjustments),
  purchaseItems: many(purchaseItems),
  saleItems: many(saleItems),
  notifications: many(notifications),
}));

export const suppliersRelations = relations(suppliers, ({ many }) => ({
  batches: many(inventoryBatches),
  purchases: many(purchases),
}));

export const inventoryBatchesRelations = relations(
  inventoryBatches,
  ({ one, many }) => ({
    medicine: one(medicines, {
      fields: [inventoryBatches.medicineId],
      references: [medicines.id],
    }),
    supplier: one(suppliers, {
      fields: [inventoryBatches.supplierId],
      references: [suppliers.id],
    }),
    saleItems: many(saleItems),
    stockAdjustments: many(stockAdjustments),
    notifications: many(notifications),
  }),
);

export const stockAdjustmentsRelations = relations(
  stockAdjustments,
  ({ one }) => ({
    batch: one(inventoryBatches, {
      fields: [stockAdjustments.batchId],
      references: [inventoryBatches.id],
    }),
    medicine: one(medicines, {
      fields: [stockAdjustments.medicineId],
      references: [medicines.id],
    }),
    adjustedByUser: one(users, {
      fields: [stockAdjustments.adjustedBy],
      references: [users.id],
    }),
  }),
);

export const purchasesRelations = relations(purchases, ({ one, many }) => ({
  supplier: one(suppliers, {
    fields: [purchases.supplierId],
    references: [suppliers.id],
  }),
  createdByUser: one(users, {
    fields: [purchases.createdBy],
    references: [users.id],
  }),
  items: many(purchaseItems),
}));

export const purchaseItemsRelations = relations(purchaseItems, ({ one }) => ({
  purchase: one(purchases, {
    fields: [purchaseItems.purchaseId],
    references: [purchases.id],
  }),
  medicine: one(medicines, {
    fields: [purchaseItems.medicineId],
    references: [medicines.id],
  }),
}));

export const customersRelations = relations(customers, ({ many }) => ({
  prescriptions: many(prescriptions),
  sales: many(sales),
}));

export const prescriptionsRelations = relations(
  prescriptions,
  ({ one, many }) => ({
    customer: one(customers, {
      fields: [prescriptions.customerId],
      references: [customers.id],
    }),
    verifiedByPharmacist: one(users, {
      fields: [prescriptions.verifiedByPharmacistId],
      references: [users.id],
    }),
    sales: many(sales),
  }),
);

export const salesRelations = relations(sales, ({ one, many }) => ({
  customer: one(customers, {
    fields: [sales.customerId],
    references: [customers.id],
  }),
  cashier: one(users, {
    fields: [sales.cashierId],
    references: [users.id],
    relationName: "sale_cashier",
  }),
  cancelledByUser: one(users, {
    fields: [sales.cancelledBy],
    references: [users.id],
    relationName: "sale_cancelled_by",
  }),
  prescription: one(prescriptions, {
    fields: [sales.prescriptionId],
    references: [prescriptions.id],
  }),
  items: many(saleItems),
  payments: many(payments),
}));

export const saleItemsRelations = relations(saleItems, ({ one }) => ({
  sale: one(sales, {
    fields: [saleItems.saleId],
    references: [sales.id],
  }),
  medicine: one(medicines, {
    fields: [saleItems.medicineId],
    references: [medicines.id],
  }),
  batch: one(inventoryBatches, {
    fields: [saleItems.batchId],
    references: [inventoryBatches.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  sale: one(sales, {
    fields: [payments.saleId],
    references: [sales.id],
  }),
  processedByUser: one(users, {
    fields: [payments.processedBy],
    references: [users.id],
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  medicine: one(medicines, {
    fields: [notifications.medicineId],
    references: [medicines.id],
  }),
  batch: one(inventoryBatches, {
    fields: [notifications.batchId],
    references: [inventoryBatches.id],
  }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, {
    fields: [auditLogs.userId],
    references: [users.id],
  }),
}));
