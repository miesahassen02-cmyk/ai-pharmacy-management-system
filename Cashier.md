Your system will now have four roles:

1. Admin
2. Pharmacist
3. Manager
4. Cashier

## **1. Cashier role**

The Cashier is responsible for handling customer payments and daily sales transactions.

### **Cashier permissions**

- Access the Cashier dashboard
- Search and view available medicines
- Check medicine prices and stock availability
- Create customer sales
- Add medicines to the shopping cart
- Calculate totals and change
- Process cash and supported payment methods
- Generate and print sales receipts
- View their own sales history
- Cancel a sale only with authorized approval

### **Cashier restrictions**

The Cashier should not be allowed to:

- Add or delete medicines
- Change medicine prices
- Modify inventory quantities directly
- Manage suppliers or purchases
- Manage users and roles
- Access sensitive business reports
- Access system settings
- Dispense prescription-only medicines without pharmacist authorization

## **2. Updated role permission table**

| Feature             | Admin | Pharmacist  | Manager     | Cashier          |
| ------------------- | ----- | ----------- | ----------- | ---------------- |
| User management     | Full  | No          | Limited     | No               |
| Medicine management | Full  | Full        | View        | View             |
| Inventory           | Full  | Manage      | Monitor     | View stock       |
| Sales               | Full  | Manage      | Monitor     | Create sales     |
| Payments            | Full  | Manage      | Monitor     | Process          |
| Purchases           | Full  | Limited     | Manage      | No               |
| Suppliers           | Full  | View        | Manage      | No               |
| Prescriptions       | Full  | Manage      | View        | No               |
| Reports             | All   | Pharmacy    | Business    | Own sales        |
| AI assistant        | Full  | Medicine AI | Business AI | Sales assistance |
| System settings     | Full  | No          | Limited     | No               |

## **3. Updated role configuration**

In your backend, define the roles centrally:

```
export const USER_ROLES = {
  ADMIN: "admin",
  PHARMACIST: "pharmacist",
  MANAGER: "manager",
  CASHIER: "cashier",
} as const;

export type UserRole =
  (typeof USER_ROLES)[keyof typeof USER_ROLES];
```

## **4. Updated dashboard structure**

Your Next.js frontend should include:

```
(dashboard)/
├── admin/
├── pharmacist/
├── manager/
└── cashier/
    ├── page.tsx
    ├── sales/
    ├── checkout/
    ├── receipts/
    └── history/
```

The Cashier dashboard should focus on a fast point-of-sale (POS) interface with medicine search, cart, payment, and receipt generation.

**Important:** The Cashier role should be able to create sales, but inventory should be reduced automatically by the backend after a successful sale. The Cashier must never update stock quantities directly.