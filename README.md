# AI-Assisted Pharmacy Management System (AIPMS)

A full-stack TypeScript monorepo for managing pharmacy operations including medicine catalog management, FEFO batch-level inventory tracking, Cashier Point-of-Sale (POS) billing, procurement and suppliers, prescriptions, reporting, and Google Gemini AI assistance.

## Architecture

- **Frontend (`frontend/`)**: Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, Zod, Recharts, Lucide React
- **Backend (`backend/`)**: Express.js, TypeScript, PostgreSQL, Drizzle ORM, Better Auth, Zod, Cloudinary, Google Gemini API (`@google/genai`)

## Roles

1. **Admin** — Full system administration, users, roles, audit logs, and global settings
2. **Pharmacist** — Medicines, inventory batches, prescriptions, dispensing, and Medicine AI
3. **Manager** — Purchases, suppliers, financial analytics, business reports, and Business AI
4. **Cashier** — Fast Point-of-Sale (POS) checkout, payments, receipts, and own shift sales history

## Workspace Structure

```text
pharmacy-management-system/
├── frontend/          # Next.js web application
├── backend/           # Express.js REST API server
├── package.json       # Root npm workspaces configuration
├── comen.md           # Unified master specification
├── folder-structure.md
└── todo.md            # Step-by-step implementation checklist
```

## Getting Started

1. Install all workspace dependencies from the repository root:
   ```bash
   npm install
   ```
2. Configure environment variables:
   - Copy `backend/.env.example` to `backend/.env`
   - Copy `frontend/.env.local.example` to `frontend/.env.local`
3. Start development servers:
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```

## Useful Root Scripts

- `npm run dev:backend` — Start Express API server in watch mode
- `npm run dev:frontend` — Start Next.js frontend dev server
- `npm run typecheck` — Type-check both backend and frontend
- `npm run build` — Build both backend and frontend for production
- `npm run db:generate` / `npm run db:migrate` / `npm run db:seed` — Drizzle ORM database tasks
