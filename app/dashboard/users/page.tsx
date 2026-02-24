/**
 * Users page — /dashboard/users
 *
 * Displays a searchable, filterable, paginated table of all users.
 * Search + filter + pagination logic lives inside the UsersTable client component.
 */
import UsersTable from "@/components/ui/UsersTable";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      {/* ── Page title ───────────────────────────────────────── */}
      <div>
        <h1 className="text-[var(--text)] text-2xl font-bold tracking-tight">Users</h1>
        <p className="text-[var(--subtext)] text-sm mt-1">
          Manage and view all registered users.
        </p>
      </div>

      {/* ── Users table ──────────────────────────────────────── */}
      <UsersTable />
    </div>
  );
}
