# Pharmacy Management System — Step-by-Step Implementation TODO

This document outlines the complete execution roadmap for building the **AI-Assisted Pharmacy Management System (AIPMS)**. Every step is organized into ordered milestones aligned with `comen.md` and `folder-structure.md`.

---

## Milestone 1: Workspace & Project Initialization
- [x] **1.1 Workspace Architecture**
  - [x] Initialize root monorepo directory with root `package.json` and workspaces config (`frontend`, `backend`).
  - [x] Create root `.gitignore`, `README.md`, and `LICENSE`.
- [x] **1.2 Backend Initialization**
  - [x] Initialize `backend/` as a Node.js TypeScript project.
  - [x] Configure `backend/tsconfig.json` with strict type checking and path aliases.
  - [x] Install runtime dependencies: `express`, `better-auth`, `drizzle-orm`, `pg`, `zod`, `@google/genai`, `cloudinary`, `cors`, `helmet`, `express-rate-limit`, `dotenv`.
  - [x] Install dev dependencies: `typescript`, `@types/node`, `@types/express`, `@types/pg`, `@types/cors`, `drizzle-kit`, `tsx`.
  - [x] Create `backend/.env.example` with required environment keys.
- [x] **1.3 Frontend Initialization**
  - [x] Initialize `frontend/` using Next.js (App Router, TypeScript, Tailwind CSS, ESLint).
  - [x] Install client dependencies: `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `zod`, `recharts`, `lucide-react`, `better-auth`.
  - [x] Initialize `shadcn/ui` component library.
  - [x] Create `frontend/.env.local.example` with API base URL and client auth settings.

---

## Milestone 2: Database Schema & Migration Setup (Drizzle ORM)
- [x] **2.1 Database Connection Configuration**
  - [x] Create `backend/src/config/database.ts` (PostgreSQL client pool setup).
  - [x] Create `backend/drizzle.config.ts` (Drizzle Kit migration configuration).
- [x] **2.2 Table Schemas Definition (`backend/src/db/schema/`)**
  - [x] `auth.schema.ts`: Define Better Auth sessions, accounts, and verifications tables.
  - [x] `users.schema.ts`: Define users table with roles (`admin`, `pharmacist`, `manager`, `cashier`), status, and timestamps.
  - [x] `categories.schema.ts`: Define medicine classifications and therapeutic categories.
  - [x] `medicines.schema.ts`: Define medicine catalog (name, generic name, SKU, barcode, unit price, prescription required flag, reorder level).
  - [x] `inventory.schema.ts`: Define `inventory_batches` table (batch number, quantity, initial quantity, purchase price, expiry date, supplier reference).
  - [x] `suppliers.schema.ts`: Define supplier profiles and contact records.
  - [x] `purchases.schema.ts`: Define purchase orders and line items.
  - [x] `customers.schema.ts`: Define patient and customer registry.
  - [x] `sales.schema.ts`: Define sales header (invoice number, cashier reference, totals, discount, tax, payment status) and `sale_items`.
  - [x] `payments.schema.ts`: Define payment transactions (cash, card, mobile payment, change given).
  - [x] `prescriptions.schema.ts`: Define prescription records, doctor info, Cloudinary image URL, and pharmacist verification status.
  - [x] `notifications.schema.ts`: Define stock alerts and expiration notices.
  - [x] `audit-logs.schema.ts`: Define system audit trail for tracking critical changes.
- [x] **2.3 Relational Schema & Aggregation**
  - [x] Define table relationships in `backend/src/db/schema/relations.ts`.
  - [x] Export all schemas and relations through `backend/src/db/schema/index.ts`.
- [ ] **2.4 Migrations & Database Seeding**
  - [x] Generate initial database migrations via Drizzle Kit.
  - [ ] Run migrations against local/cloud PostgreSQL *(pending `DATABASE_URL` in `backend/.env` — run `npm run db:migrate && npm run db:seed`)*.
  - [x] Create `backend/src/db/seed.ts` to insert initial roles, system administrator, medicine categories, sample medicines, and test batches.

---

## Milestone 3: Backend Infrastructure & Shared Middleware
- [ ] **3.1 Central Configuration & Environment Parsing**
  - [ ] Create `backend/src/config/env.ts` (Zod schema for environment variables).
  - [ ] Create `backend/src/config/cors.ts` (CORS policies for Next.js frontend).
  - [ ] Create `backend/src/config/cloudinary.ts` (Cloudinary SDK initialization).
  - [ ] Create `backend/src/config/gemini.ts` (Google GenAI SDK client setup).
- [ ] **3.2 Constants & Types**
  - [ ] Define user roles enum in `backend/src/constants/roles.ts`.
  - [ ] Define permission definitions in `backend/src/constants/permissions.ts`.
  - [ ] Define medicine and order statuses in `backend/src/constants/medicine-status.ts`.
- [ ] **3.3 Global Middleware Pipeline**
  - [ ] Implement `error.middleware.ts` for centralized error response formatting.
  - [ ] Implement `validation.middleware.ts` for Zod schema request validation.
  - [ ] Implement `rate-limit.middleware.ts` for brute-force and DDoS mitigation.
- [ ] **3.4 Utilities & Helpers**
  - [ ] Create standardized API response formatter (`api-response.ts`).
  - [ ] Create async route error wrapper (`async-handler.ts`).
  - [ ] Create database pagination helper (`pagination.ts`).
  - [ ] Create sequential invoice number generator (`generate-invoice-number.ts`).

---

## Milestone 4: Authentication, Users & Role-Based Access Control (RBAC)
- [ ] **4.1 Better Auth Integration**
  - [ ] Configure Better Auth instance in `backend/src/modules/auth/auth.config.ts`.
  - [ ] Set up user session cookie handling and token validation.
- [ ] **4.2 Security Middleware**
  - [ ] Create `auth.middleware.ts`: Authenticate requests and attach user session to context.
  - [ ] Create `role.middleware.ts`: Restrict endpoints by roles (`admin`, `pharmacist`, `manager`, `cashier`).
  - [ ] Create `permission.middleware.ts`: Granular capability checks.
- [ ] **4.3 Auth & User Endpoints**
  - [ ] Implement sign-in, sign-out, session retrieval (`/api/v1/auth/*`).
  - [ ] Implement user administration module (`/api/v1/users/*`) for Admin role.
  - [ ] Implement role assignment and user status updates.
- [ ] **4.4 Audit Logging Service**
  - [ ] Create `audit.service.ts` to log user state alterations, permission changes, and security events.

---

## Milestone 5: Categories & Medicine Catalog Management
- [ ] **5.1 Categories Module (`backend/src/modules/categories/`)**
  - [ ] Implement validation schema, repository, service, controller, and routes.
  - [ ] CRUD endpoints for drug therapeutic classifications.
- [ ] **5.2 Medicines Module (`backend/src/modules/medicines/`)**
  - [ ] Implement Zod validation schemas for medicine creation and updates.
  - [ ] Implement search and filtering (by brand name, generic name, category, SKU, barcode).
  - [ ] Implement medicine creation and update endpoints restricted to Admin and Pharmacist.
  - [ ] Integrate `cloudinary.service.ts` for medicine product image uploads.
  - [ ] Read-only medicine lookup endpoints for Manager and Cashier.

---

## Milestone 6: Inventory Batches & FEFO Engine
- [ ] **6.1 Inventory Module (`backend/src/modules/inventory/`)**
  - [ ] Implement batch creation linked to supplier purchases.
  - [ ] Build stock calculation queries aggregating across non-expired batches.
  - [ ] Implement **First Expired, First Out (FEFO)** batch retrieval logic.
- [ ] **6.2 Stock Monitoring & Alerts**
  - [ ] Build low-stock query endpoint comparing current quantity against medicine `reorder_level`.
  - [ ] Build expiring-soon query endpoint (batches expiring within 30/60/90 days).
  - [ ] Implement notification generation service for automated stock threshold alerts.
- [ ] **6.3 Manual Stock Adjustments**
  - [ ] Implement damaged/expired stock write-off endpoints.
  - [ ] Require authorization (Admin/Pharmacist) and write-off reasoning.
  - [ ] Record adjustment events in `audit_logs`.

---

## Milestone 7: Point-of-Sale (POS) & Billing Module
- [ ] **7.1 Sales Module (`backend/src/modules/sales/`)**
  - [ ] Define sales payload schema (customer ID, items array, payment details, discounts).
  - [ ] Implement **ACID Transaction Checkout (`db.transaction`)**:
    - [ ] Validate medicine existence and price consistency.
    - [ ] Query active batches using FEFO order.
    - [ ] Deduct required quantities across batches atomically.
    - [ ] Block transaction if stock is insufficient or expired.
    - [ ] Generate unique sequential invoice number.
    - [ ] Insert records into `sales`, `sale_items`, and `payments`.
- [ ] **7.2 Cashier Operational Endpoints**
  - [ ] Restrict Cashier to only view their own sales history.
  - [ ] Allow Admin and Manager to view store-wide sales.
  - [ ] Build receipt data retrieval endpoint formatted for thermal printing.
  - [ ] Build sales return/cancellation endpoint requiring Admin/Manager authorization.

---

## Milestone 8: Procurement & Supplier Management
- [ ] **8.1 Suppliers Module (`backend/src/modules/suppliers/`)**
  - [ ] CRUD endpoints for vendor directory (accessible by Admin and Manager).
  - [ ] Document attachment support for supplier contracts via Cloudinary.
- [ ] **8.2 Purchases Module (`backend/src/modules/purchases/`)**
  - [ ] Purchase order creation with pending status.
  - [ ] Order receiving endpoint:
    - [ ] Automatically ingest delivered items into `inventory_batches`.
    - [ ] Mark purchase status as completed.
    - [ ] Recalculate stock totals.

---

## Milestone 9: Prescriptions & Customer Records
- [ ] **9.1 Customers Module (`backend/src/modules/customers/`)**
  - [ ] Customer profile creation and search (phone, name).
  - [ ] Customer purchase history tracking.
- [ ] **9.2 Prescriptions Module (`backend/src/modules/prescriptions/`)**
  - [ ] Prescription upload endpoint with Cloudinary storage.
  - [ ] Doctor detail, issue date, and customer association.
  - [ ] Pharmacist verification approval workflow (`/verify`).
  - [ ] Link verified prescription to POS sale items for controlled drugs.

---

## Milestone 10: Reports, Analytics & Notifications
- [ ] **10.1 Reports Module (`backend/src/modules/reports/`)**
  - [ ] Deterministic SQL queries for daily, weekly, and monthly revenue.
  - [ ] Profit margin calculation (sales price minus batch purchase price).
  - [ ] Fast-moving vs. slow-moving inventory velocity analysis.
  - [ ] Cashier daily shift sales reconciliation report.
- [ ] **10.2 Notifications Module (`backend/src/modules/notifications/`)**
  - [ ] Real-time/polling alerts for low stock and expiring items.
  - [ ] Mark notification as read and filter by type.

---

## Milestone 11: Google Gemini AI Integration (Backend Service)
- [ ] **11.1 AI Architecture & Prompt Engineering (`backend/src/modules/ai/`)**
  - [ ] Create `inventory.prompt.ts`: Accepts calculated SQL inventory metrics and outputs replenishment recommendations.
  - [ ] Create `sales-report.prompt.ts`: Accepts deterministic revenue totals and generates executive summaries.
  - [ ] Create `medicine-info.prompt.ts`: Clinical drug query assistant with required safety disclaimer.
- [ ] **11.2 AI Controller & Security**
  - [ ] Build `/api/v1/ai/*` routes protected by role permissions.
  - [ ] Enforce data privacy: strip all patient PII prior to calling Gemini API.
  - [ ] Validate AI responses before streaming/returning to frontend.

---

## Milestone 12: Frontend Foundation & Shared Components
- [ ] **12.1 Client Foundation (`frontend/src/`)**
  - [ ] Configure `lib/api.ts` (Axios / Fetch client with session interceptors).
  - [ ] Configure `lib/auth-client.ts` (Better Auth client).
  - [ ] Set up `TanStack Query` provider with default cache policies.
  - [ ] Set up global application layouts and font definitions.
- [ ] **12.2 Shared Layout & UI Library**
  - [ ] Install essential `shadcn/ui` components (Button, Input, Table, Dialog, Card, Badge, Dropdown, Select, Sheet, Toast).
  - [ ] Build responsive shell: `sidebar.tsx`, `header.tsx`, `navbar.tsx`, `dashboard-layout.tsx`.
  - [ ] Build role-aware navigation rendering menu links according to active user role.

---

## Milestone 13: Role-Specific Frontend Dashboards
- [ ] **13.1 Authentication Views (`frontend/src/app/(auth)/`)**
  - [ ] Build login page with role-based post-login redirection.
  - [ ] Build forgot-password and reset-password workflows.
- [ ] **13.2 Cashier POS Workspace (`frontend/src/app/(dashboard)/cashier/`)**
  - [ ] Fast medicine search bar (keyboard and barcode scanner optimized).
  - [ ] Live cart state management (quantities, item removal, discount application).
  - [ ] Checkout modal (tender amount, payment method, change calculator).
  - [ ] Receipt view and thermal print layout (`window.print()`).
  - [ ] Cashier personal shift sales history view.
- [ ] **13.3 Pharmacist Clinical Workspace (`frontend/src/app/(dashboard)/pharmacist/`)**
  - [ ] Prescription review queue with zoomable image viewer.
  - [ ] Expiry date monitor highlighting critical batches.
  - [ ] Medicine information lookups and AI medicine reference drawer.
- [ ] **13.4 Manager Business Suite (`frontend/src/app/(dashboard)/manager/`)**
  - [ ] Executive sales and revenue overview charts (using Recharts).
  - [ ] Purchase order creation and supplier tracking views.
  - [ ] AI business report assistant chat drawer.
- [ ] **13.5 Admin Central Control (`frontend/src/app/(dashboard)/admin/`)**
  - [ ] User and staff roster management (create user, assign role, toggle active state).
  - [ ] Immutable audit log explorer with filtering.
  - [ ] System settings and global pharmacy metadata config.

---

## Milestone 14: Verification, Security Hardening & Launch
- [ ] **14.1 Concurrency & ACID Integrity Verification**
  - [ ] Verify that concurrent POS sales cannot oversell batch stock.
  - [ ] Verify that expired batches are completely blocked from sale.
  - [ ] Verify Cashier cannot update prices or inventory directly.
- [ ] **14.2 Security Audit**
  - [ ] Verify all routes reject unauthenticated sessions.
  - [ ] Verify RBAC middleware blocks unauthorized role access across every endpoint.
  - [ ] Verify API keys (Gemini, Cloudinary, Database) remain strictly server-side.
- [ ] **14.3 Production Build Test**
  - [ ] Run backend typecheck and build (`tsc --noEmit`).
  - [ ] Run frontend production build (`next build`).
