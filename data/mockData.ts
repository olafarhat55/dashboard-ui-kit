// ─────────────────────────────────────────────────────────────────────────────
// Mock data — all values are hardcoded for demo purposes. No backend required.
// ─────────────────────────────────────────────────────────────────────────────

// ─── Types ────────────────────────────────────────────────────────────────────

export interface StatItem {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: string;
  color: "primary" | "success" | "warning" | "danger";
}

export interface Transaction {
  id: string;
  name: string;
  email: string;
  amount: string;
  status: "Completed" | "Pending" | "Failed";
  date: string;
  avatar: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Inactive";
  joinDate: string;
  avatar: string;
}

export interface MetricItem {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export interface Report {
  id: string;
  name: string;
  type: string;
  createdDate: string;
  status: "Ready" | "Processing" | "Failed";
}

// ─── Stats cards (main dashboard) ────────────────────────────────────────────

export const statsData: StatItem[] = [
  {
    title: "Total Users",
    value: "48,295",
    change: "+12.5%",
    isPositive: true,
    icon: "Users",
    color: "primary",
  },
  {
    title: "Revenue",
    value: "$84,231",
    change: "+8.2%",
    isPositive: true,
    icon: "DollarSign",
    color: "success",
  },
  {
    title: "Orders",
    value: "2,841",
    change: "-3.1%",
    isPositive: false,
    icon: "ShoppingCart",
    color: "warning",
  },
  {
    title: "Conversion Rate",
    value: "3.24%",
    change: "+1.8%",
    isPositive: true,
    icon: "TrendingUp",
    color: "danger",
  },
];

// ─── Revenue — last 7 days (line chart) ──────────────────────────────────────

export const revenueData = [
  { day: "Mon", revenue: 4200 },
  { day: "Tue", revenue: 3800 },
  { day: "Wed", revenue: 5100 },
  { day: "Thu", revenue: 4700 },
  { day: "Fri", revenue: 6200 },
  { day: "Sat", revenue: 5800 },
  { day: "Sun", revenue: 7100 },
];

// ─── Orders per month (bar chart) ────────────────────────────────────────────

export const ordersData = [
  { month: "Jan", orders: 120 },
  { month: "Feb", orders: 145 },
  { month: "Mar", orders: 168 },
  { month: "Apr", orders: 142 },
  { month: "May", orders: 195 },
  { month: "Jun", orders: 210 },
  { month: "Jul", orders: 188 },
  { month: "Aug", orders: 225 },
  { month: "Sep", orders: 198 },
  { month: "Oct", orders: 240 },
  { month: "Nov", orders: 268 },
  { month: "Dec", orders: 302 },
];

// ─── Transactions (15 rows) ───────────────────────────────────────────────────
// RecentTransactions shows the first 5; the full Transactions page shows all.

export const transactions: Transaction[] = [
  { id: "TXN001", name: "Alice Johnson",   email: "alice@example.com",   amount: "$245.00", status: "Completed", date: "Jan 20, 2025", avatar: "AJ" },
  { id: "TXN002", name: "Bob Martinez",    email: "bob@example.com",     amount: "$89.99",  status: "Pending",   date: "Jan 19, 2025", avatar: "BM" },
  { id: "TXN003", name: "Carol White",     email: "carol@example.com",   amount: "$520.00", status: "Completed", date: "Jan 18, 2025", avatar: "CW" },
  { id: "TXN004", name: "David Chen",      email: "david@example.com",   amount: "$35.50",  status: "Failed",    date: "Jan 17, 2025", avatar: "DC" },
  { id: "TXN005", name: "Eva Rodriguez",   email: "eva@example.com",     amount: "$178.25", status: "Completed", date: "Jan 16, 2025", avatar: "ER" },
  { id: "TXN006", name: "Frank Wilson",    email: "frank@example.com",   amount: "$312.00", status: "Completed", date: "Jan 15, 2025", avatar: "FW" },
  { id: "TXN007", name: "Grace Lee",       email: "grace@example.com",   amount: "$67.50",  status: "Pending",   date: "Jan 14, 2025", avatar: "GL" },
  { id: "TXN008", name: "Henry Brown",     email: "henry@example.com",   amount: "$450.00", status: "Completed", date: "Jan 13, 2025", avatar: "HB" },
  { id: "TXN009", name: "Iris Taylor",     email: "iris@example.com",    amount: "$28.99",  status: "Failed",    date: "Jan 12, 2025", avatar: "IT" },
  { id: "TXN010", name: "James Anderson",  email: "james@example.com",   amount: "$195.00", status: "Completed", date: "Jan 11, 2025", avatar: "JA" },
  { id: "TXN011", name: "Kate Miller",     email: "kate@example.com",    amount: "$89.00",  status: "Pending",   date: "Jan 10, 2025", avatar: "KM" },
  { id: "TXN012", name: "Liam Davis",      email: "liam@example.com",    amount: "$720.00", status: "Completed", date: "Jan 9, 2025",  avatar: "LD" },
  { id: "TXN013", name: "Mia Scott",       email: "mia@example.com",     amount: "$142.75", status: "Completed", date: "Jan 8, 2025",  avatar: "MS" },
  { id: "TXN014", name: "Noah Harris",     email: "noah@example.com",    amount: "$56.20",  status: "Failed",    date: "Jan 7, 2025",  avatar: "NH" },
  { id: "TXN015", name: "Olivia Clark",    email: "olivia@example.com",  amount: "$389.00", status: "Completed", date: "Jan 6, 2025",  avatar: "OC" },
];

// ─── Users table ─────────────────────────────────────────────────────────────

export const usersData: User[] = [
  { id: 1,  name: "Alice Johnson",  email: "alice@example.com",  role: "Admin",  status: "Active",   joinDate: "Jan 15, 2024", avatar: "AJ" },
  { id: 2,  name: "Bob Martinez",   email: "bob@example.com",    role: "Editor", status: "Active",   joinDate: "Feb 3, 2024",  avatar: "BM" },
  { id: 3,  name: "Carol White",    email: "carol@example.com",  role: "Viewer", status: "Inactive", joinDate: "Mar 22, 2024", avatar: "CW" },
  { id: 4,  name: "David Chen",     email: "david@example.com",  role: "Editor", status: "Active",   joinDate: "Apr 10, 2024", avatar: "DC" },
  { id: 5,  name: "Eva Rodriguez",  email: "eva@example.com",    role: "Admin",  status: "Active",   joinDate: "May 5, 2024",  avatar: "ER" },
  { id: 6,  name: "Frank Wilson",   email: "frank@example.com",  role: "Viewer", status: "Active",   joinDate: "Jun 18, 2024", avatar: "FW" },
  { id: 7,  name: "Grace Lee",      email: "grace@example.com",  role: "Editor", status: "Inactive", joinDate: "Jul 7, 2024",  avatar: "GL" },
  { id: 8,  name: "Henry Brown",    email: "henry@example.com",  role: "Viewer", status: "Active",   joinDate: "Aug 25, 2024", avatar: "HB" },
  { id: 9,  name: "Iris Taylor",    email: "iris@example.com",   role: "Admin",  status: "Active",   joinDate: "Sep 12, 2024", avatar: "IT" },
  { id: 10, name: "James Anderson", email: "james@example.com",  role: "Editor", status: "Inactive", joinDate: "Oct 30, 2024", avatar: "JA" },
  { id: 11, name: "Kate Miller",    email: "kate@example.com",   role: "Viewer", status: "Active",   joinDate: "Nov 14, 2024", avatar: "KM" },
  { id: 12, name: "Liam Davis",     email: "liam@example.com",   role: "Editor", status: "Active",   joinDate: "Dec 1, 2024",  avatar: "LD" },
];

// ─── Analytics page data ──────────────────────────────────────────────────────

export const analyticsData = {
  /** Monthly revenue vs target (dual-line chart) */
  monthlyRevenue: [
    { month: "Jan", revenue: 32000, target: 30000 },
    { month: "Feb", revenue: 28000, target: 32000 },
    { month: "Mar", revenue: 41000, target: 35000 },
    { month: "Apr", revenue: 38000, target: 37000 },
    { month: "May", revenue: 52000, target: 40000 },
    { month: "Jun", revenue: 48000, target: 45000 },
    { month: "Jul", revenue: 61000, target: 48000 },
    { month: "Aug", revenue: 58000, target: 52000 },
    { month: "Sep", revenue: 70000, target: 55000 },
    { month: "Oct", revenue: 65000, target: 60000 },
    { month: "Nov", revenue: 79000, target: 65000 },
    { month: "Dec", revenue: 84000, target: 70000 },
  ],

  /** Traffic sources (donut chart) */
  trafficSources: [
    { name: "Organic Search", value: 38, color: "#6366F1" },
    { name: "Direct",         value: 25, color: "#10B981" },
    { name: "Social Media",   value: 20, color: "#F59E0B" },
    { name: "Referral",       value: 12, color: "#EF4444" },
    { name: "Email",          value:  5, color: "#8B5CF6" },
  ],

  /** Weekly visitors (bar chart) */
  weeklyVisitors: [
    { day: "Mon", visitors: 1240 },
    { day: "Tue", visitors: 980  },
    { day: "Wed", visitors: 1580 },
    { day: "Thu", visitors: 1320 },
    { day: "Fri", visitors: 1890 },
    { day: "Sat", visitors: 2100 },
    { day: "Sun", visitors: 1650 },
  ],

  /** Key metric cards */
  keyMetrics: [
    { title: "Page Views",   value: "1.2M",    change: "+18.3%", isPositive: true  },
    { title: "Bounce Rate",  value: "42.8%",   change: "-5.2%",  isPositive: true  },
    { title: "Avg. Session", value: "4m 32s",  change: "+12.1%", isPositive: true  },
    { title: "New Users",    value: "8,492",   change: "-2.4%",  isPositive: false },
  ] as MetricItem[],
};

// ─── Reports table ────────────────────────────────────────────────────────────

export const reportsData: Report[] = [
  { id: "RPT001", name: "Sales Report",       type: "Sales",     createdDate: "Jan 20, 2025", status: "Ready"      },
  { id: "RPT002", name: "User Activity",      type: "Users",     createdDate: "Jan 18, 2025", status: "Ready"      },
  { id: "RPT003", name: "Revenue Summary",    type: "Finance",   createdDate: "Jan 15, 2025", status: "Processing" },
  { id: "RPT004", name: "Orders Report",      type: "Orders",    createdDate: "Jan 12, 2025", status: "Ready"      },
  { id: "RPT005", name: "Traffic Analytics",  type: "Analytics", createdDate: "Jan 10, 2025", status: "Failed"     },
];
