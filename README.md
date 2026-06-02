# 💳 Role-Based SaaS Billing Portal

A fully interactive, role-based billing portal built with React. Designed for SaaS applications to manage subscriptions, invoices, and team seats — with distinct permissions per user role.

## 🚀 Features

- **Role-Based Access Control** — Three roles with different permissions: Admin, Billing Manager, and Member
- **Subscription Management** — View active plan, pricing, renewal date, and upgrade/cancel options
- **Invoice History** — Full invoice listing with PDF download and failed payment retry
- **Seat & User Management** — Manage team members, assign roles, invite new users
- **Usage Dashboard** — Real-time usage bars for API calls, storage, and seats
- **Live Role Switcher** — Preview the portal as any role instantly

## 🔐 Role Permissions

| Feature | Admin | Billing Manager | Member |
|---|---|---|---|
| View Dashboard | ✅ | ✅ | ✅ |
| Manage Subscription | ✅ | ✅ | ❌ |
| View Invoices | ✅ | ✅ | ❌ |
| Manage Seats & Users | ✅ | ❌ | ❌ |
| Invite Members | ✅ | ❌ | ❌ |
| Update Payment Method | ✅ | ✅ | ❌ |
| Cancel Plan | ✅ | ❌ | ❌ |

## 🛠️ Tech Stack

- **React** (functional components + hooks)
- **CSS-in-JS** (inline styles with design tokens)
- No external UI libraries — built from scratch

## 📦 Getting Started

```bash
# Create a new React app
npx create-react-app billing-portal
cd billing-portal

# Replace src/App.js content with the component
cp billing-portal.jsx src/App.js

# Start the development server
npm start
```

Or with Vite:

```bash
npm create vite@latest billing-portal -- --template react
cd billing-portal
npm install
# Replace src/App.jsx with billing-portal.jsx
npm run dev
```

## 📸 Sections

- **Dashboard** — MRR, seat count, next invoice date, usage metrics, recent invoices
- **Subscription** — Plan details, payment method, plan comparison table
- **Invoices** — Full invoice history with status indicators and actions
- **Seats & Users** — Team member table with role badges and seat usage metrics

## 👩‍💻 Author

Sneha Vuradi
