
pharmacy-management-system/
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   ├── icons/
│   │   └── logo.svg
│   │
│   ├── src/
│   │   │
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── register/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── forgot-password/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── reset-password/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── (dashboard)/
│   │   │   │   ├── layout.tsx
│   │   │   │   │
│   │   │   │   ├── admin/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── users/
│   │   │   │   │   ├── roles/
│   │   │   │   │   ├── settings/
│   │   │   │   │   ├── audit-logs/
│   │   │   │   │   └── system-reports/
│   │   │   │   │
│   │   │   │   ├── pharmacist/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── prescriptions/
│   │   │   │   │   ├── dispensing/
│   │   │   │   │   ├── medicine-information/
│   │   │   │   │   └── pharmacy-reports/
│   │   │   │   │
│   │   │   │   ├── manager/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── purchases/
│   │   │   │   │   ├── suppliers/
│   │   │   │   │   ├── analytics/
│   │   │   │   │   ├── business-reports/
│   │   │   │   │   └── approvals/
│   │   │   │   │
│   │   │   │   ├── cashier/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── pos/
│   │   │   │   │   ├── checkout/
│   │   │   │   │   ├── receipts/
│   │   │   │   │   └── sales-history/
│   │   │   │   │
│   │   │   │   ├── medicines/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── create/
│   │   │   │   │   ├── [medicineId]/
│   │   │   │   │   └── categories/
│   │   │   │   │
│   │   │   │   ├── inventory/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── batches/
│   │   │   │   │   ├── low-stock/
│   │   │   │   │   ├── expiring/
│   │   │   │   │   └── stock-adjustments/
│   │   │   │   │
│   │   │   │   ├── sales/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   ├── create/
│   │   │   │   │   ├── [saleId]/
│   │   │   │   │   └── returns/
│   │   │   │   │
│   │   │   │   ├── purchases/
│   │   │   │   ├── suppliers/
│   │   │   │   ├── customers/
│   │   │   │   ├── prescriptions/
│   │   │   │   ├── reports/
│   │   │   │   ├── notifications/
│   │   │   │   └── ai-assistant/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── unauthorized/
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   └── not-found.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   │   ├── sidebar.tsx
│   │   │   │   ├── header.tsx
│   │   │   │   ├── navbar.tsx
│   │   │   │   └── dashboard-layout.tsx
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   ├── medicines/
│   │   │   ├── inventory/
│   │   │   ├── sales/
│   │   │   ├── purchases/
│   │   │   ├── suppliers/
│   │   │   ├── prescriptions/
│   │   │   ├── reports/
│   │   │   ├── cashier/
│   │   │   └── ai/
│   │   │
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── medicines/
│   │   │   ├── inventory/
│   │   │   ├── sales/
│   │   │   ├── purchases/
│   │   │   ├── suppliers/
│   │   │   ├── customers/
│   │   │   ├── prescriptions/
│   │   │   ├── analytics/
│   │   │   └── ai-assistant/
│   │   │
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── auth-client.ts
│   │   │   ├── query-client.ts
│   │   │   ├── utils.ts
│   │   │   └── permissions.ts
│   │   │
│   │   ├── providers/
│   │   │   ├── auth-provider.tsx
│   │   │   └── query-provider.tsx
│   │   │
│   │   ├── types/
│   │   └── styles/
│   │       └── globals.css
│   │
│   ├── .env.local
│   ├── next.config.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── tailwind.config.ts
│
├── backend/
│   ├── src/
│   │   │
│   │   ├── config/
│   │   │   ├── env.ts
│   │   │   ├── database.ts
│   │   │   ├── cloudinary.ts
│   │   │   ├── gemini.ts
│   │   │   └── cors.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── role.middleware.ts
│   │   │   ├── permission.middleware.ts
│   │   │   ├── validation.middleware.ts
│   │   │   ├── error.middleware.ts
│   │   │   └── rate-limit.middleware.ts
│   │   │
│   │   ├── modules/
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── auth.config.ts
│   │   │   │   ├── auth.routes.ts
│   │   │   │   └── auth.service.ts
│   │   │   │
│   │   │   ├── users/
│   │   │   ├── roles/
│   │   │   ├── medicines/
│   │   │   ├── categories/
│   │   │   ├── inventory/
│   │   │   ├── sales/
│   │   │   ├── purchases/
│   │   │   ├── suppliers/
│   │   │   ├── customers/
│   │   │   ├── prescriptions/
│   │   │   ├── payments/
│   │   │   ├── reports/
│   │   │   ├── notifications/
│   │   │   ├── analytics/
│   │   │   └── ai/
│   │   │       ├── ai.routes.ts
│   │   │       ├── ai.controller.ts
│   │   │       ├── ai.service.ts
│   │   │       ├── ai.schema.ts
│   │   │       ├── prompts/
│   │   │       │   ├── inventory.prompt.ts
│   │   │       │   ├── sales-report.prompt.ts
│   │   │       │   └── medicine-info.prompt.ts
│   │   │       └── ai.types.ts
│   │   │
│   │   ├── db/
│   │   │   ├── schema/
│   │   │   │   ├── auth.schema.ts
│   │   │   │   ├── users.schema.ts
│   │   │   │   ├── medicines.schema.ts
│   │   │   │   ├── categories.schema.ts
│   │   │   │   ├── inventory.schema.ts
│   │   │   │   ├── suppliers.schema.ts
│   │   │   │   ├── purchases.schema.ts
│   │   │   │   ├── customers.schema.ts
│   │   │   │   ├── sales.schema.ts
│   │   │   │   ├── prescriptions.schema.ts
│   │   │   │   ├── payments.schema.ts
│   │   │   │   ├── notifications.schema.ts
│   │   │   │   └── audit-logs.schema.ts
│   │   │   │
│   │   │   ├── migrations/
│   │   │   ├── relations.ts
│   │   │   ├── index.ts
│   │   │   └── seed.ts
│   │   │
│   │   ├── services/
│   │   │   ├── cloudinary.service.ts
│   │   │   ├── email.service.ts
│   │   │   ├── audit.service.ts
│   │   │   ├── notification.service.ts
│   │   │   └── invoice.service.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── api-response.ts
│   │   │   ├── async-handler.ts
│   │   │   ├── pagination.ts
│   │   │   └── generate-invoice-number.ts
│   │   │
│   │   ├── constants/
│   │   │   ├── roles.ts
│   │   │   ├── permissions.ts
│   │   │   └── medicine-status.ts
│   │   │
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── drizzle.config.ts
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── docs/
│   ├── system-overview.md
│   ├── requirements.md
│   ├── database-design.md
│   ├── role-permissions.md
│   ├── api-documentation.md
│   └── ai-features.md
│
├── .gitignore
├── package.json
├── README.md
└── LICENSE
