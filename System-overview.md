# **AI-Assisted Pharmacy Management System**

Your project is an **AI-Assisted Pharmacy Management System (AIPMS)** designed to help pharmacies manage medicines, inventory, sales, purchases, prescriptions, users, and business reports.

You will build it using:

- Next.js for the frontend
- Express.js for the backend
- PostgreSQL for the database
- Cloudinary for image and document storage
- Better Auth for authentication
- Google AI Studio / Gemini API for AI-assisted features

The system will have three main roles: **Admin, Pharmacist, and Manager**.

The goal is to build a professional, secure, and scalable pharmacy system that could eventually be sold to real pharmacies.

## **1. System overview**

The system will work as a web-based application. Users access it through a browser, sign in, and receive access to features based on their assigned role.

### **Frontend — Next.js**

The frontend is the part users interact with.

It will provide:

- Login and registration pages
- Role-based dashboards
- Medicine management pages
- Inventory and stock management
- Sales and billing interface
- Purchase and supplier management
- Prescription management
- Reports and analytics
- AI assistant interface
- User and role management

Next.js will communicate with your Express.js backend through REST API endpoints.

### **Backend — Express.js**

The backend contains the main business logic and handles requests from the frontend.

It will be responsible for:

- Authentication verification
- Role and permission checking
- Medicine CRUD operations
- Stock calculations
- Sales and invoice processing
- Purchase and supplier operations
- Expiry-date monitoring
- Prescription records
- AI API requests
- Report generation
- Database operations

Express.js will act as the central API server for the entire application.

### **Database — PostgreSQL**

PostgreSQL will store all structured and relational data.

Examples include:

- Users and roles
- Medicines
- Medicine categories
- Suppliers
- Customers
- Sales and sale items
- Purchases and purchase items
- Inventory batches
- Prescriptions
- Payments
- Audit logs
- AI interaction history, if needed

### **Storage — Cloudinary**

Cloudinary will store uploaded files and images, such as:

- Medicine images
- Supplier documents
- Prescription images
- Pharmacy logo
- Other permitted pharmacy documents

PostgreSQL will store the Cloudinary asset URL and relevant metadata, while Cloudinary stores the actual file.

**Important:** Medicine quantities, prices, sales, and stock records should be stored in PostgreSQL, not Cloudinary.

## **2. Recommended technology stack**

Full-stack TypeScript architecture

| Layer             | Technology                | Purpose                              |
| ----------------- | ------------------------- | ------------------------------------ |
| Frontend          | Next.js + React           | User interface                       |
| Language          | TypeScript                | Frontend and backend development     |
| Styling           | Tailwind CSS              | Responsive UI                        |
| UI components     | shadcn/ui                 | Dashboard, forms, tables, dialogs    |
| Backend           | Express.js                | REST API and business logic          |
| Database          | PostgreSQL                | Structured pharmacy data             |
| ORM               | Drizzle ORM               | Database queries and schema          |
| Authentication    | Better Auth               | Login, sessions, user authentication |
| Authorization     | Custom RBAC + Better Auth | Role and permission control          |
| AI                | Google Gemini API         | AI-assisted pharmacy features        |
| AI SDK            | `@google/genai`           | Gemini API integration               |
| File storage      | Cloudinary                | Medicine images and documents        |
| Validation        | Zod                       | Validate API inputs                  |
| API requests      | TanStack Query            | Fetching and caching frontend data   |
| Forms             | React Hook Form           | Form management                      |
| Charts            | Recharts                  | Dashboard analytics                  |
| Icons             | Lucide React              | Interface icons                      |
| API documentation | Swagger / OpenAPI         | Document REST endpoints              |
| Version control   | Git + GitHub              | Source code management               |

### **Recommended additional packages**

Backend:

- `express`
- `better-auth`
- `drizzle-orm`
- `pg`
- `zod`
- `@google/genai`
- `cloudinary`
- `cors`
- `helmet`
- `express-rate-limit`
- `dotenv`

Frontend:

- `next`
- `react`
- `tailwindcss`
- `@tanstack/react-query`
- `react-hook-form`
- `zod`
- `recharts`
- `lucide-react`

You can use Drizzle ORM with PostgreSQL and Better Auth. Better Auth supports PostgreSQL and has an Express integration.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://better-auth.com\&sz=32)

Better Auth+1



## **3. Authentication and roles**

Your system has three roles. Each role should have its own dashboard and permissions.

### **Admin**

The Admin is responsible for managing the entire pharmacy system.

Main permissions:

- Manage users and assign roles
- Create, update, and deactivate user accounts
- Manage pharmacy settings
- View all pharmacy data
- Manage medicines and categories
- View sales, purchases, and reports
- Manage suppliers
- View audit logs
- Configure AI features and system settings

Admin has the highest level of access.

### **Pharmacist**

The Pharmacist is responsible for medicine-related operations.

Main permissions:

- View medicine information
- Manage medicine stock, according to assigned permissions
- Record and process sales
- Manage prescriptions and dispensing records
- Check medicine batches and expiry dates
- View low-stock alerts
- View medicine-related reports
- Use the AI assistant for medicine information and inventory assistance

The pharmacist should be able to perform daily pharmacy work without having access to sensitive system administration functions.

### **Manager**

The Manager is responsible for business operations and monitoring.

Main permissions:

- View sales and revenue reports
- Monitor inventory
- Manage suppliers and purchase orders
- Monitor stock levels
- View business analytics
- Manage purchase operations
- Approve selected business operations
- View staff activity and operational reports

The Manager should not automatically have permission to change user roles or system security settings.

### **Role permission summary**

| Feature             | Admin | Pharmacist            | Manager          |
| ------------------- | ----- | --------------------- | ---------------- |
| User management     | Full  | No                    | Limited          |
| Medicine management | Full  | Full operational      | View             |
| Sales               | Full  | Create/manage         | View/monitor     |
| Inventory           | Full  | Manage                | Monitor          |
| Purchases           | Full  | Limited               | Manage           |
| Suppliers           | Full  | View                  | Manage           |
| Reports             | All   | Pharmacy reports      | Business reports |
| AI assistant        | Full  | Medicine/inventory AI | Business AI      |
| System settings     | Full  | No                    | Limited          |

These are your initial permissions. You can adjust them depending on the real pharmacy's workflow.

### **How Better Auth and roles work together**

Better Auth handles:

- User registration and login
- Password management
- Session management
- Authentication cookies
- User identity

Your Express backend handles the actual authorization.

For example, when a user requests:

`GET /api/v1/users`

The backend should:

1. Verify the user's session.
2. Identify the authenticated user.
3. Check whether the user has Admin permission.
4. Return the users only if access is allowed.

Do not rely only on hiding buttons in Next.js. Every protected API endpoint must verify permissions on the backend.

Better Auth provides an Admin plugin and custom access-control capabilities. You can configure your pharmacy roles using custom permissions rather than relying only on the default `admin` and `user` roles.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://better-auth.com\&sz=32)

Better Auth+1



## **4. AI-assisted features using Google AI Studio**

You mentioned that you will use the API key from:

[Google AI Studio — API keys](https://aistudio.google.com/api-keys?utm_source=chatgpt.com)

You are using the Gemini API to add AI features to your pharmacy system.

### **How the AI integration works**

The AI should be integrated into your Express.js backend, not directly into the Next.js frontend.

Your workflow:

1. The user enters a question or requests AI assistance in the Next.js interface.
2. Next.js sends the request to your Express API.
3. Express verifies the user's session and role.
4. Express gathers the necessary pharmacy data from PostgreSQL.
5. Express sends the relevant information and user question to Gemini.
6. Gemini generates a response.
7. Express validates and returns the response to Next.js.
8. The user sees the AI-assisted result.

### **AI features you can implement**

1\. AI inventory assistant

The AI can help identify:

- Medicines with low stock
- Medicines approaching expiry
- Frequently sold medicines
- Slow-moving inventory
- Suggested reorder quantities based on historical sales

2\. AI pharmacy report assistant

The Manager can ask questions such as:

- "Summarize this month's sales."
- "Which medicines have the highest sales?"
- "Give me a summary of low-stock medicines."
- "Compare this month with last month."

The backend should calculate accurate figures from PostgreSQL first. Gemini should explain and summarize those results, rather than inventing numbers.

3\. AI medicine information assistant

The assistant can help staff understand general medicine information, explain terminology, and summarize approved reference information.

It should not independently diagnose patients, prescribe medicines, or decide dosage. Medication-related outputs must be checked by a qualified pharmacist.

4\. AI purchase assistant

The AI can analyze historical sales and inventory to suggest which products may need replenishment.

For example, it can produce a draft purchase recommendation that the Manager reviews and approves.

5\. AI natural-language search

Users can search the system using ordinary questions:

"Show me medicines that are almost expired."

The backend translates this into a controlled database query and returns matching inventory records.

### **Gemini API configuration**

Install the official Google GenAI SDK:

```
npm install @google/genai
```

In your backend `.env` file:

```
GEMINI_API_KEY=your_google_ai_studio_api_key
```

Example service:

```
// src/modules/ai/services/gemini.service.ts

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function askGemini(prompt: string) {
  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL!,
    contents: prompt,
  });

  return response.text;
}
```

Set `GEMINI_MODEL` to a currently available Gemini model supported by your API account.

Google recommends keeping Gemini API keys confidential and using server-side API calls for production applications. Never expose the key through a `NEXT_PUBLIC_` environment variable or frontend code.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://googleapis.github.io\&sz=32)

Google APIs+1



AI Studio API keys are available through the API keys page, and the Gemini API can be used from a server-side JavaScript application.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://aistudio.google.com\&sz=32)

Google AI Studio+1



## **5. Recommended folder structure**

I recommend using a **monorepo** with two separate applications:

- `frontend` — Next.js
- `backend` — Express.js

This keeps the frontend and backend independent while allowing you to manage them in one GitHub repository.

```

pharmacy-management-system/
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── forgot-password/
│   │   │   │
│   │   │   ├── (dashboard)/
│   │   │   │   ├── admin/
│   │   │   │   ├── pharmacist/
│   │   │   │   ├── manager/
│   │   │   │   ├── medicines/
│   │   │   │   ├── inventory/
│   │   │   │   ├── sales/
│   │   │   │   ├── purchases/
│   │   │   │   ├── suppliers/
│   │   │   │   ├── prescriptions/
│   │   │   │   ├── reports/
│   │   │   │   └── ai-assistant/
│   │   │   │
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── layout/
│   │   │   ├── dashboard/
│   │   │   ├── medicines/
│   │   │   ├── inventory/
│   │   │   ├── sales/
│   │   │   └── ai/
│   │   │
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── medicines/
│   │   │   ├── inventory/
│   │   │   ├── sales/
│   │   │   ├── purchases/
│   │   │   └── analytics/
│   │   │
│   │   ├── hooks/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── auth-client.ts
│   │   │   └── query-client.ts
│   │   │
│   │   ├── providers/
│   │   ├── types/
│   │   └── styles/
│   │
│   ├── .env.local
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.ts
│   │   │   ├── database.ts
│   │   │   ├── cloudinary.ts
│   │   │   └── gemini.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── role.middleware.ts
│   │   │   ├── error.middleware.ts
│   │   │   └── validation.middleware.ts
│   │   │
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── medicines/
│   │   │   ├── categories/
│   │   │   ├── inventory/
│   │   │   ├── sales/
│   │   │   ├── purchases/
│   │   │   ├── suppliers/
│   │   │   ├── customers/
│   │   │   ├── prescriptions/
│   │   │   ├── reports/
│   │   │   ├── notifications/
│   │   │   └── ai/
│   │   │
│   │   ├── db/
│   │   │   ├── schema/
│   │   │   ├── migrations/
│   │   │   └── seed.ts
│   │   │
│   │   ├── services/
│   │   │   ├── cloudinary.service.ts
│   │   │   ├── email.service.ts
│   │   │   └── audit.service.ts
│   │   │
│   │   ├── utils/
│   │   ├── types/
│   │   ├── app.ts
│   │   └── server.ts
│   │
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
│
├── docs/
│   ├── system-overview.md
│   ├── api-documentation.md
│   └── database-design.md
│
├── .gitignore
├── package.json
└── README.md

```

### **How the backend modules should be organized**

Each backend module should contain its own files. For example, the medicines module:

```

modules/medicines/
│
├── medicine.routes.ts
├── medicine.controller.ts
├── medicine.service.ts
├── medicine.repository.ts
├── medicine.schema.ts
└── medicine.types.ts

```

- `routes` — Defines API endpoints.
- `controller` — Handles HTTP requests and responses.
- `service` — Contains business logic.
- `repository` — Communicates with PostgreSQL.
- `schema` — Validates input using Zod.
- `types` — Defines TypeScript types.

This structure makes your project easier to maintain as it grows.

## **6. Database tables**

These are the main PostgreSQL tables I recommend for your first version.

| Table             | Purpose                                             |
| ----------------- | --------------------------------------------------- |
| users             | Pharmacy staff and user information                 |
| sessions          | Authentication sessions managed by Better Auth      |
| medicines         | Medicine name, generic name, strength, category     |
| categories        | Medicine categories                                 |
| inventory_batches | Batch number, quantity, expiry date, purchase price |
| suppliers         | Supplier information                                |
| purchases         | Purchase records                                    |
| purchase_items    | Medicines included in purchases                     |
| customers         | Customer information                                |
| sales             | Sale transaction and invoice                        |
| sale_items        | Medicines included in sales                         |
| prescriptions     | Prescription records                                |
| payments          | Payment information                                 |
| audit_logs        | Records of important user actions                   |
| notifications     | Stock and expiry alerts                             |

### **Important inventory design**

Do not store all medicine stock in only one quantity field.

Use `inventory_batches` to track each batch separately.

For example, the same medicine may have:

- Batch A — 100 units, expires in January
- Batch B — 150 units, expires in March

This allows the system to track expiry dates accurately and support FEFO (First Expired, First Out), where stock with the earliest expiry is dispensed first.

For sales, use PostgreSQL transactions so that a sale, its sale items, and inventory changes are saved together. This helps prevent inconsistent stock quantities.

## **7. Main API structure**

Your Express API can use versioned endpoints.

```

/api/v1

/auth
/users
/medicines
/categories
/inventory
/sales
/purchases
/suppliers
/customers
/prescriptions
/reports
/notifications
/ai

```

Example endpoints:

| Method | Endpoint                 | Purpose               |
| ------ | ------------------------ | --------------------- |
| GET    | `/medicines`             | Get medicines         |
| POST   | `/medicines`             | Create medicine       |
| GET    | `/inventory/low-stock`   | Low-stock medicines   |
| GET    | `/inventory/expiring`    | Expiring batches      |
| POST   | `/sales`                 | Create sale           |
| GET    | `/reports/sales`         | Sales report          |
| POST   | `/ai/chat`               | AI assistant          |
| POST   | `/ai/inventory-analysis` | AI inventory analysis |

## **8. Important system security**

Because this is a pharmacy system, security and accuracy are especially important.

- Keep Gemini, Cloudinary, and database credentials on the backend.
- Use HTTPS in production.
- Validate every API request.
- Apply role-based authorization to every protected endpoint.
- Store password and session data through Better Auth.
- Keep audit logs for important operations.
- Do not allow AI to directly modify stock or complete sales without validated business logic and user approval.
- Avoid sending personal patient information to the AI unless it is necessary, permitted, and appropriately protected.

Cloudinary should be configured for secure uploads. For sensitive documents, use private assets and controlled access rather than publicly accessible URLs.

## **9. Final recommended architecture**

Your final system will consist of:

**Next.js frontend** — dashboards, forms, tables, reports, and AI chat interface.

**Express.js backend** — authentication integration, authorization, business logic, API endpoints, and AI processing.

**PostgreSQL database** — all structured pharmacy information and transactions.

**Cloudinary storage** — medicine images and uploaded documents.

**Better Auth** — authentication and session management.

**Gemini API** — AI-assisted inventory analysis, report summaries, and natural-language assistance.

This is a strong architecture for your AI-Assisted Pharmacy Management System. It separates responsibilities clearly and gives you room to add features such as multiple pharmacy branches, advanced analytics, and more AI capabilities later.

My recommendation is to start development in this order: **authentication and roles → database schema → medicine management → inventory batches → sales and billing → purchases → reports → AI assistant.**