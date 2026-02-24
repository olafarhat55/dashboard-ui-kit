/**
 * Dashboard layout — wraps all /dashboard/* pages with the
 * persistent sidebar + navbar shell.
 *
 * This is a Server Component; DashboardLayout is Client because
 * it manages mobile sidebar open state.
 */
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
