# DashKit — Admin Dashboard UI Kit

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css)
![Recharts](https://img.shields.io/badge/Recharts-2-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

A modern, dark-themed admin dashboard UI kit built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Features interactive data visualization, user management, transaction history, and a fully responsive collapsible sidebar — all powered by mock data with no backend required.

---

## Features

- **Interactive Charts** — Line, Bar, and Donut/Pie charts with custom tooltips (Recharts)
- **User Management** — Searchable and filterable users table with role tabs and pagination
- **Transactions History** — Status-tracked transaction list with color-coded badges
- **Analytics Page** — Revenue vs. target, weekly visitors, and traffic source breakdowns
- **Reports Page** — Report generation with CSV export support
- **Settings Panel** — Profile, notifications, and Dark/Light mode appearance toggle
- **Fully Responsive** — Collapsible sidebar with hamburger menu on mobile
- **Dark & Light Mode** — Theme toggle with a consistent design system
- **Skeleton Loaders** — Shimmer animation placeholders for loading states
- **Zero Backend** — All data lives in `data/mockData.ts`

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [Next.js](https://nextjs.org/) | 14 | App Router, file-based routing, Server & Client Components |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety across all components |
| [Tailwind CSS](https://tailwindcss.com/) | 3 | Utility-first styling with custom design tokens |
| [Recharts](https://recharts.org/) | 2 | Line, Bar, and Donut/Pie charts |
| [Lucide React](https://lucide.dev/) | 0.469 | Icon library |

---

## Pages

| Route | Description |
|-------|-------------|
| `/dashboard` | Overview — KPI stats, charts, recent transactions, quick actions |
| `/dashboard/users` | Users table with search, role filter, and pagination |
| `/dashboard/transactions` | Full transaction history with status tracking |
| `/dashboard/analytics` | Charts — revenue vs target, weekly visitors, traffic sources |
| `/dashboard/reports` | Report list with CSV export functionality |
| `/dashboard/settings` | Profile, notifications, and appearance preferences |

---

## Project Structure

```
dashboard-ui-kit/
├── app/
│   ├── layout.tsx                   # Root layout (Inter font, dark body)
│   ├── page.tsx                     # Redirects / → /dashboard
│   └── dashboard/
│       ├── layout.tsx               # Injects DashboardLayout (sidebar + navbar)
│       ├── page.tsx                 # Main dashboard overview
│       ├── users/page.tsx           # User management page
│       ├── transactions/page.tsx    # Transactions history page
│       ├── analytics/page.tsx       # Analytics page
│       ├── reports/page.tsx         # Reports page
│       └── settings/page.tsx        # Settings page
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx              # Collapsible sidebar with active-link highlighting
│   │   ├── Navbar.tsx               # Top navbar — search, notifications, avatar
│   │   └── DashboardLayout.tsx      # Client shell managing mobile sidebar state
│   │
│   ├── charts/
│   │   ├── RevenueLineChart.tsx     # Line chart — revenue last 7 days
│   │   ├── OrdersBarChart.tsx       # Bar chart — orders per month
│   │   ├── MonthlyRevenueChart.tsx  # Dual-line chart — revenue vs target
│   │   ├── WeeklyVisitorsChart.tsx  # Bar chart — weekly unique visitors
│   │   └── DonutChart.tsx           # Donut/Pie chart — traffic sources
│   │
│   └── ui/
│       ├── StatCard.tsx             # KPI stat card with trend indicator
│       ├── MetricCard.tsx           # Compact metric card for analytics
│       ├── Badge.tsx                # Color-coded status badge
│       ├── RecentTransactions.tsx   # Transactions table (5 rows)
│       ├── UsersTable.tsx           # Searchable + filterable users table
│       ├── QuickActions.tsx         # Grid of action shortcut buttons
│       ├── Pagination.tsx           # Page navigation component
│       ├── DateRangeSelector.tsx    # UI-only date range dropdown
│       └── LoadingSkeleton.tsx      # Shimmer skeleton placeholders
│
├── context/                         # React context providers (e.g., theme)
├── data/
│   └── mockData.ts                  # All hardcoded mock data + TypeScript interfaces
└── tailwind.config.ts               # Custom design tokens and theme config
```

---

## Design System

| Token | Value |
|-------|-------|
| Background | `#0F172A` |
| Sidebar / Cards | `#1E293B` |
| Card Border | `#334155` |
| Primary (Indigo) | `#6366F1` |
| Success (Emerald) | `#10B981` |
| Warning (Amber) | `#F59E0B` |
| Danger (Red) | `#EF4444` |
| Font | Inter (via Next.js font optimization) |

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/olafarhat55/dashboard-ui-kit
cd dashboard-ui-kit

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in your browser
# http://localhost:3000/dashboard
```

### Build for Production

```bash
npm run build
npm start
```

---

## Live Demo

[View Live on Vercel](https://dashboard-ui-kit.vercel.app)

---

## Author

**Ola Farhat** — Frontend Developer

- GitHub: [@olafarhat55](https://github.com/olafarhat55)
- LinkedIn: [Ola Farhat](https://linkedin.com/in/ola-farhat)

---

## License

MIT — free to use for personal and commercial projects.
