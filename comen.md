# AI-Assisted Pharmacy Management System (AIPMS) — Unified Master Specification

## 1. Executive Summary

The **AI-Assisted Pharmacy Management System (AIPMS)** is an enterprise-grade, web-based software solution designed to streamline and automate complete pharmacy operations. The system oversees medicine cataloging, batch-level inventory tracking with FEFO (First Expired, First Out), point-of-sale (POS) billing, supplier and purchase management, prescription handling, customer records, audit logging, and business intelligence powered by the Google Gemini API.

The system is structured as a full-stack TypeScript monorepo operating under a robust Role-Based Access Control (RBAC) model across four key roles: **Admin**, **Pharmacist**, **Manager**, and **Cashier**.

---

## 2. Technology Stack & Ecosystem

| Layer | Technology | Version / Tooling | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | Next.js (App Router) | React 19 / TypeScript | High-performance, role-based dashboards and POS interface |
| **Styling & UI** | Tailwind CSS + shadcn/ui | Radix UI primitives | Modern, responsive, accessible pharmacy component library |
| **Client State & Data Fetching** | TanStack Query (React Query) | v5 | Caching, optimistic updates, and background refetching |
| **Form Handling & Validation** | React Hook Form + Zod | TypeScript | Form validation and typed data submission |
| **Charts & Visualizations** | Recharts | SVG-based | Financial, stock, and sales analytical dashboards |
| **Icons** | Lucide React | SVG icon suite | Clean and consistent UI iconography |
| **Backend Runtime** | Express.js | Node.js + TypeScript | High-throughput REST API and business logic controller |
| **Database** | PostgreSQL | Relational DB | ACID-compliant storage for inventory, transactions, and users |
| **ORM & Migrations** | Drizzle ORM | Drizzle Kit | Type-safe SQL schema definition, relations, and migrations |
| **Authentication & Sessions** | Better Auth | Session / RBAC plugin | Secure credential hashing, session cookies, and user auth |
| **AI Integration** | Google Gemini API | `@google/genai` | Inventory prediction, reporting assistant, conversational search |
| **File & Asset Storage** | Cloudinary | Node SDK | Secure storage for medicine images, prescriptions, supplier documents |
| **API Security & Utilities** | Helmet, CORS, Rate Limit | Express middleware | Protection against common web exploits and request throttling |

---

## 3. Role-Based Access Control (RBAC)

The system enforces strict multi-tiered authorization. Authentication confirms identity, while custom backend authorization middleware strictly governs data access and transactional capabilities.

### 3.1 Role Hierarchy

1. **Admin**: Complete system sovereignty. Manages users, security policies, global pharmacy settings, medicine catalogs, and views all audit logs.
2. **Pharmacist**: Medical and pharmaceutical authority. Manages medicine inventories, validates and dispenses prescriptions, manages stock batches, dispenses sales, and utilizes Medicine AI.
3. **Manager**: Business operations lead. Oversees financial reports, supplier relationships, purchase orders, re-stocking requests, and Business AI analytics.
4. **Cashier**: Dedicated Point-of-Sale (POS) operator. Executes rapid medicine searches, operates customer sales carts, processes payments, issues receipts, and inspects own daily transaction history.

### 3.2 Master Role Permission Matrix

| Module / Capability | Admin | Pharmacist | Manager | Cashier |
| :--- | :--- | :--- | :--- | :--- |
| **User & Staff Management** | Full Control | No Access | Limited (View roster) | No Access |
| **Medicine Catalog (CRUD)** | Full Control | Full Control | View Only | View Only |
| **Inventory Batches & Expiry** | Full Control | Manage / Adjust | Monitor / Alerts | View Stock Availability |
| **Sales & POS Billing** | Full Control | Manage / Sell | Monitor Sales | Create Sales & Checkout |
| **Payment Processing** | Full Control | Manage | Monitor Receipts | Process Payments |
| **Purchases & Restocking** | Full Control | Limited (Requests) | Manage Orders | No Access |
| **Supplier Directory** | Full Control | View Directory | Manage Suppliers | No Access |
| **Prescription Records** | Full Control | Verify & Dispense | View Records | No Access |
| **Customer Directory** | Full Control | View & Add | View & Add | View & Add |
| **Reports & Analytics** | All Reports | Pharmacy & Expiry | Business & Revenue | Own Daily Sales Only |
| **AI Assistant** | Full Access | Medicine & Stock AI | Business & Trend AI | Sales Help / Lookup |
| **System Settings & Audit Logs**| Full Control | No Access | Limited View | No Access |

---

## 4. Role Specifications & Safeguards

### 4.1 Admin
- **Key Responsibilities**: System provisioning, user account creation, credential resets, role assignment, system configuration, audit review.
- **Access Level**: Unrestricted across all REST endpoints and administrative dashboards.

### 4.2 Pharmacist
- **Key Responsibilities**: Ensuring safe dispensing of drugs, validating doctor prescriptions, tracking batch numbers, expiry dates, adjusting stock counts for damaged or returned goods, dispensing prescription medicines.
- **Access Level**: Full control over medicines, categories, batches, prescriptions, and pharmacy-specific operational reports.

### 4.3 Manager
- **Key Responsibilities**: Maintaining supply chains, vendor contracts, purchasing orders, monitoring profitability, reviewing inventory velocity, and assessing low-stock alerts.
- **Access Level**: Full access to purchases, supplier records, gross margins, and business analytical reporting. Read-only access to medicine clinical attributes.

### 4.4 Cashier
- **Key Responsibilities**: Operating the retail checkout counter, searching medicines by brand or generic name, viewing retail prices and live stock availability, adding items to customer cart, calculating taxes/discounts, receiving cash or card payments, printing receipts, and viewing personal shift sales.
- **Strict Cashier Restrictions**:
  - **Cannot** create, edit, or delete medicine records.
  - **Cannot** override medicine unit prices or apply unauthorized discounts.
  - **Cannot** directly alter inventory batch quantities or stock counts.
  - **Cannot** access managerial, accounting, profit margin, or user administration screens.
  - **Cannot** dispense prescription-only medications without pharmacist sign-off.
  - **Cannot** void or cancel a finalized sale without supervisory (Admin/Manager) authorization.

---

## 5. Cashier Point-of-Sale (POS) Workflow & Inventory Integrity

The Cashier POS workflow is designed for maximum speed, accuracy, and tamper-proof inventory integrity:

```
[Customer at Counter] 
       │
       ▼
[Cashier: Quick Medicine Search] ──▶ (Backend checks stock & unit price)
       │
       ▼
[Add Items to Active Cart] ────────▶ (Frontend calculates subtotal, tax, discounts)
       │
       ▼
[Process Payment] ─────────────────▶ (Cash, Card, Mobile Payment)
       │
       ▼
[POST /api/v1/sales (ACID Transaction)]
       ├─ 1. Verify batch stock availability (FEFO ordering)
       ├─ 2. Deduct inventory quantities from specific batches
       ├─ 3. Insert sales & sale_items records
       ├─ 4. Insert payment record
       └─ 5. Return finalized invoice payload
       │
       ▼
[Generate & Print Receipt]
```

### Critical Inventory Rule
The Cashier interface **never directly updates stock quantities**. Instead, when a sale is submitted, the Express backend opens an ACID transaction, locks the corresponding `inventory_batches`, decrements the quantity automatically using First Expired, First Out (FEFO), and commits both the sale and the inventory update atomically.

---

## 6. Monorepo Project Architecture

The application adopts a clean monorepo architecture separating the Next.js frontend and Express.js backend.

```
pharmacy-management-system/
│
├── frontend/                               # Next.js (App Router) Application
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/                     # Authentication routes
│   │   │   │   ├── login/
│   │   │   │   └── forgot-password/
│   │   │   ├── (dashboard)/                # Protected role-based dashboards
│   │   │   │   ├── admin/                  # User management, audit logs, global settings
│   │   │   │   ├── pharmacist/             # Prescriptions, batch verification, dispensing
│   │   │   │   ├── manager/                # Purchases, suppliers, financial analytics
│   │   │   │   ├── cashier/                # Dedicated Fast POS interface
│   │   │   │   │   ├── page.tsx            # POS terminal home (search & active cart)
│   │   │   │   │   ├── checkout/           # Payment processing modal/page
│   │   │   │   │   ├── receipts/           # Receipt viewing and thermal print layout
│   │   │   │   │   └── history/            # Cashier's personal shift sales log
│   │   │   │   ├── medicines/              # Shared catalog views (permission-tailored)
│   │   │   │   ├── inventory/              # Batch tracking and stock levels
│   │   │   │   ├── sales/                  # General sales history & invoices
│   │   │   │   ├── purchases/              # Purchase order records
│   │   │   │   ├── suppliers/              # Vendor directory
│   │   │   │   ├── prescriptions/          # Doctor prescription registry
│   │   │   │   ├── reports/                # Visual charts and reporting views
│   │   │   │   └── ai-assistant/           # Interactive AI consultation console
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── ui/                         # shadcn/ui base elements
│   │   │   ├── layout/                     # Sidebars, topbars, user nav
│   │   │   ├── pos/                        # Fast cart, barcode input, receipt printer
│   │   │   ├── medicines/                  # Medicine modals, data tables
│   │   │   ├── inventory/                  # Batch cards, expiry badges
│   │   │   └── ai/                         # Chat interface, prompt chips
│   │   ├── features/                       # Domain-specific client logic & hooks
│   │   ├── lib/
│   │   │   ├── api.ts                      # Axios/Fetch wrapper with JWT/session handling
│   │   │   ├── auth-client.ts              # Better Auth client initialization
│   │   │   └── query-client.ts             # TanStack Query client configuration
│   │   ├── types/                          # Shared frontend TypeScript interfaces
│   │   └── styles/
│   ├── .env.local
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                                # Express.js API Application
│   ├── src/
│   │   ├── config/                         # Environment, DB, Cloudinary, Gemini config
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts          # Session extraction via Better Auth
│   │   │   ├── role.middleware.ts          # RBAC enforcement per route
│   │   │   ├── error.middleware.ts         # Centralized error handler
│   │   │   └── validation.middleware.ts    # Zod payload validator
│   │   ├── modules/                        # Encapsulated feature modules
│   │   │   ├── auth/                       # Better Auth integration & login
│   │   │   ├── users/                      # User management & roles
│   │   │   ├── medicines/                  # Medicine catalog & details
│   │   │   ├── categories/                 # Drug classifications & therapeutic groups
│   │   │   ├── inventory/                  # Batch tracking, expiry alerts, adjustments
│   │   │   ├── sales/                      # POS checkout, invoicing, receipt payload
│   │   │   ├── purchases/                  # Supplier procurement & purchase orders
│   │   │   ├── suppliers/                  # Supplier CRM & contact directory
│   │   │   ├── customers/                  # Patient / customer profiles
│   │   │   ├── prescriptions/              # Prescription scanning, validation, history
│   │   │   ├── reports/                    # Analytics calculation engine
│   │   │   ├── notifications/              # Stock threshold & expiration notifications
│   │   │   └── ai/                         # Gemini API orchestration & prompt engine
│   │   ├── db/
│   │   │   ├── schema/                     # Drizzle ORM table definitions
│   │   │   ├── migrations/                 # Versioned SQL migration files
│   │   │   └── seed.ts                     # Initial roles, admin user, and sample data
│   │   ├── services/
│   │   │   ├── cloudinary.service.ts       # Secure asset upload & transformation
│   │   │   ├── audit.service.ts            # Immutable operational logging
│   │   │   └── email.service.ts            # Notification dispatch (optional)
│   │   ├── utils/
│   │   ├── types/
│   │   ├── app.ts                          # Express app configuration & middleware pipeline
│   │   └── server.ts                       # Server bootstrap and port listener
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── docs/                                   # Documentation & Specifications
│   ├── comen.md                            # Unified Master Specification
│   ├── api-documentation.md
│   └── database-design.md
│
├── .gitignore
├── package.json                            # Root workspace configuration
└── README.md
```

### Module File Convention
Every backend module follows a strict 6-part decoupled architecture:
1. `*.routes.ts`: Maps HTTP paths to controller actions and assigns validation & RBAC middleware.
2. `*.controller.ts`: Extracts request data, invokes service methods, and serializes responses.
3. `*.service.ts`: Houses pure business logic, calculations, and transaction orchestration.
4. `*.repository.ts`: Executes direct Drizzle ORM queries against PostgreSQL.
5. `*.schema.ts`: Houses Zod input schemas for runtime validation.
6. `*.types.ts`: Domain-specific TypeScript types and DTO interfaces.

---

## 7. Database Architecture & Schema Design

PostgreSQL manages relational integrity, foreign keys, and transaction atomicity. Drizzle ORM represents the following primary tables:

| Table Name | Primary Purpose | Key Fields |
| :--- | :--- | :--- |
| `users` | Staff records and credentials | `id, name, email, role, phone, is_active, created_at` |
| `sessions` | Better Auth session persistence | `id, user_id, token, expires_at, ip_address, user_agent` |
| `categories` | Medicine therapeutic categories | `id, name, description, slug, created_at` |
| `medicines` | Clinical medicine definitions | `id, name, generic_name, sku, barcode, category_id, strength, dosage_form, unit_price, reorder_level, prescription_required, image_url` |
| `inventory_batches` | Physical stock batches (FEFO) | `id, medicine_id, batch_number, quantity, initial_quantity, purchase_price, expiry_date, supplier_id, status` |
| `suppliers` | Medicine vendors and wholesalers | `id, company_name, contact_person, email, phone, address, tax_id` |
| `purchases` | Inbound purchase orders | `id, supplier_id, invoice_number, total_amount, status, payment_status, created_by, created_at` |
| `purchase_items` | Line items for purchases | `id, purchase_id, medicine_id, batch_number, quantity, purchase_price, expiry_date, total_price` |
| `customers` | Patient / customer profiles | `id, name, phone, email, address, medical_history_notes` |
| `prescriptions` | Prescription records & attachments | `id, customer_id, doctor_name, prescription_date, image_url, verified_by_pharmacist_id, status, notes` |
| `sales` | Sale transactions / invoices | `id, invoice_number, customer_id, cashier_id, total_amount, discount_amount, tax_amount, net_amount, payment_status, created_at` |
| `sale_items` | Line items sold per transaction | `id, sale_id, medicine_id, batch_id, quantity, unit_price, total_price` |
| `payments` | Payment ledger | `id, sale_id, payment_method (cash/card/upi), amount_paid, change_given, transaction_reference, created_at` |
| `notifications` | System stock & expiry alerts | `id, type (low_stock/expiring_soon), medicine_id, batch_id, message, is_read, created_at` |
| `audit_logs` | Immutable operational activity log | `id, user_id, action, entity, entity_id, old_values, new_values, ip_address, created_at` |

### Expiry-Date & Inventory Strategy (FEFO)
Medicines are never stored with a single aggregate quantity. Every incoming shipment creates a record in `inventory_batches`. When dispensing items during POS checkout:
- Batches are queried and allocated in ascending order of `expiry_date` (**First Expired, First Out**).
- Batches that have passed their expiration date are blocked from sale.

---

## 8. REST API Structure

All API routes are prefixed under `/api/v1` and protected by authentication and RBAC guards:

### 8.1 Authentication & User Management
- `POST /api/v1/auth/login` — Authenticate and issue secure session cookie
- `POST /api/v1/auth/logout` — Terminate active session
- `GET  /api/v1/auth/me` — Retrieve active profile and permissions
- `GET  /api/v1/users` — List staff users (*Admin, Manager-limited*)
- `POST /api/v1/users` — Create new staff member (*Admin only*)
- `PATCH /api/v1/users/:id` — Update staff profile or change role (*Admin only*)

### 8.2 Medicine Catalog & Categories
- `GET  /api/v1/medicines` — Paginated catalog with keyword and barcode search (*All roles*)
- `GET  /api/v1/medicines/:id` — Fetch complete medicine detail (*All roles*)
- `POST /api/v1/medicines` — Add new medicine (*Admin, Pharmacist*)
- `PUT  /api/v1/medicines/:id` — Update medicine details (*Admin, Pharmacist*)
- `GET  /api/v1/categories` — List all drug categories (*All roles*)

### 8.3 Inventory & Batches
- `GET  /api/v1/inventory/stock-summary` — View stock totals per medicine (*All roles*)
- `GET  /api/v1/inventory/batches/:medicineId` — View active batches (*Admin, Pharmacist, Manager*)
- `GET  /api/v1/inventory/low-stock` — List items below reorder threshold (*Admin, Pharmacist, Manager*)
- `GET  /api/v1/inventory/expiring` — List batches nearing expiry within N days (*Admin, Pharmacist, Manager*)
- `POST /api/v1/inventory/adjustments` — Record damaged/expired stock write-offs (*Admin, Pharmacist*)

### 8.4 Sales & Cashier POS
- `POST /api/v1/sales` — Execute transaction, deduct batch inventory, issue receipt (*Cashier, Pharmacist, Admin*)
- `GET  /api/v1/sales/recent` — View recent sales (*Role scoped: Cashier views own; Admin/Manager view all*)
- `GET  /api/v1/sales/:id` — Get full invoice breakdown and receipt data (*Authorized roles*)
- `POST /api/v1/sales/:id/cancel` — Void sale and restore inventory (*Admin, Manager authorization required*)

### 8.5 Purchases & Suppliers
- `GET  /api/v1/suppliers` — Supplier directory (*Admin, Manager, Pharmacist*)
- `POST /api/v1/suppliers` — Add supplier (*Admin, Manager*)
- `POST /api/v1/purchases` — Record purchase order and ingest new stock batches (*Admin, Manager*)
- `GET  /api/v1/purchases` — List inbound orders and payment statuses (*Admin, Manager*)

### 8.6 Prescriptions
- `POST /api/v1/prescriptions` — Upload and register prescription image & details (*Pharmacist, Admin*)
- `GET  /api/v1/prescriptions/:id` — Fetch prescription record (*Pharmacist, Admin, Manager*)
- `PATCH /api/v1/prescriptions/:id/verify` — Pharmacist verification and dispensing approval (*Pharmacist only*)

### 8.7 Reports & Analytics
- `GET  /api/v1/reports/sales-summary` — Gross sales, margins, order volume (*Admin, Manager*)
- `GET  /api/v1/reports/inventory-valuation` — Total inventory worth (*Admin, Manager*)
- `GET  /api/v1/reports/cashier-shift` — Shift balance summary for active Cashier (*Cashier, Admin, Manager*)

### 8.8 AI Assistant (Google Gemini via Express)
- `POST /api/v1/ai/inventory-insights` — AI analysis of slow-moving vs high-demand items (*Admin, Manager, Pharmacist*)
- `POST /api/v1/ai/reports-summary` — Natural-language executive sales and financial summaries (*Admin, Manager*)
- `POST /api/v1/ai/medicine-query` — Clinical drug information and interaction lookup assistance (*Pharmacist, Admin*)

---

## 9. Google Gemini AI Architecture & Rules

1. **Server-Side Security**: The Gemini API key (`GEMINI_API_KEY`) is stored exclusively in the Express backend `.env` file. It is never transmitted to or referenced in the Next.js frontend.
2. **Grounding in Database Truth**: Gemini is never asked to calculate financial totals or invent stock counts. Instead:
   - Express executes deterministic SQL queries to calculate exact numbers (e.g., total sales, batch quantities).
   - Express injects the validated mathematical facts into the prompt context.
   - Gemini formats, summarizes, analyzes trends, or explains the results in natural language.
3. **Clinical Safety Safeguard**: The AI Medicine Assistant operates strictly as a reference companion. A visible disclaimer is required on all AI clinical outputs, and medication dispensing decisions remain the exclusive responsibility of licensed pharmacists.
4. **Data Privacy**: Patient identifying information (names, phone numbers, addresses) must be scrubbed before sending prompts to the Gemini API.

---

## 10. Security & Compliance Principles

- **End-to-End Type Safety**: TypeScript is enforced from database schemas (Drizzle) to API validation (Zod) to UI components.
- **Backend Authorization Enforcement**: Frontend UI masking (hiding buttons or tabs) is considered a convenience feature. Real authorization is strictly enforced at every Express route using middleware.
- **ACID Transaction Guarantee**: Inventory deductions and billing operations run inside PostgreSQL transactions (`db.transaction()`) to guarantee zero stock discrepancies during concurrent sales.
- **Cloudinary Asset Isolation**: Prescription documents and regulatory supplier contracts are stored securely with signed URLs rather than unauthenticated public directories.
- **Audit Logging**: Sensitive operations (price changes, manual stock adjustments, user role edits, voided sales) generate immutable entries in `audit_logs`.
