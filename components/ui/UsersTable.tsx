"use client";

import { useState, useMemo, useCallback } from "react";
import { Search, UserPlus } from "lucide-react";
import Badge from "./Badge";
import Pagination from "./Pagination";
import Toast from "./Toast";
import AddUserModal from "./AddUserModal";
import { usersData } from "@/data/mockData";
import type { User } from "@/data/mockData";

const ITEMS_PER_PAGE = 5;
const ROLES = ["All", "Admin", "Editor", "Viewer"] as const;
type RoleFilter = (typeof ROLES)[number];

export default function UsersTable() {
  // ── Local users list — seeded from mock data, mutable via Add User ─────
  const [users,       setUsers]       = useState<User[]>(usersData);
  const [search,      setSearch]      = useState("");
  const [roleFilter,  setRoleFilter]  = useState<RoleFilter>("All");
  const [currentPage, setCurrentPage] = useState(1);

  // ── Modal ──────────────────────────────────────────────────────────────
  const [modalOpen, setModalOpen] = useState(false);

  // ── Toast ──────────────────────────────────────────────────────────────
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg,     setToastMsg]     = useState("");

  const showToast = useCallback((msg: string) => {
    setToastVisible(false);
    setToastMsg(msg);
    setTimeout(() => setToastVisible(true), 50);
  }, []);

  // ── Derived: filtered list ─────────────────────────────────────────────
  const filtered = useMemo<User[]>(() => {
    const q = search.toLowerCase();
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q);
      const matchesRole = roleFilter === "All" || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, search, roleFilter]);

  // ── Derived: paginated slice ───────────────────────────────────────────
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated  = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const handleRole = (role: RoleFilter) => {
    setRoleFilter(role);
    setCurrentPage(1);
  };

  // ── Add user handler ───────────────────────────────────────────────────
  const handleAddUser = (newUser: User) => {
    setUsers((prev) => [newUser, ...prev]); // prepend so new user appears first
    setCurrentPage(1);                       // jump back to page 1 to see the new row
    showToast("User added successfully! ✅");
  };

  // Next available id (max existing id + 1)
  const nextUserId = useMemo(
    () => Math.max(...users.map((u) => u.id)) + 1,
    [users]
  );

  return (
    <>
      <div className="bg-[var(--card)] border border-[var(--card-border)] rounded-xl p-5">
        {/* ── Header + controls ─────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-5">
          <div>
            <h2 className="text-[var(--text)] font-semibold text-base">All Users</h2>
            <p className="text-[var(--subtext)] text-sm mt-0.5">
              {filtered.length} user{filtered.length !== 1 ? "s" : ""} found
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 lg:ml-auto">
            {/* Search */}
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--subtext)] pointer-events-none"
              />
              <input
                type="text"
                placeholder="Search by name or email…"
                value={search}
                onChange={handleSearch}
                className="w-full sm:w-60 bg-[var(--bg)] border border-[var(--card-border)] rounded-lg pl-8 pr-4 py-2 text-sm text-[var(--text)] placeholder-[var(--subtext)] focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Role filter pills */}
            <div className="flex gap-1 flex-wrap">
              {ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => handleRole(role)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                    roleFilter === role
                      ? "bg-indigo-500 text-white shadow shadow-indigo-500/30"
                      : "bg-[var(--card-border)] text-[var(--subtext)] hover:text-[var(--text)]"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>

            {/* ── Add User button ──────────────────────────────── */}
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600 active:scale-95 transition-all duration-200 shadow shadow-emerald-500/30 flex-shrink-0"
            >
              <UserPlus size={14} />
              Add User
            </button>
          </div>
        </div>

        {/* ── Table ─────────────────────────────────────────────── */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--card-border)]">
                {["User", "Email", "Role", "Status", "Join Date"].map((h, i) => (
                  <th
                    key={h}
                    className={`text-left text-[var(--subtext)] text-xs font-semibold tracking-wider pb-3 uppercase ${
                      i === 1 ? "hidden md:table-cell" :
                      i === 4 ? "hidden lg:table-cell" : ""
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--card-border)]">
              {paginated.length > 0 ? (
                paginated.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-[var(--card-border)]/30 transition-colors duration-150"
                  >
                    {/* Avatar + Name */}
                    <td className="py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                          {user.avatar}
                        </div>
                        <span className="text-[var(--text)] text-sm font-medium">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-3.5 hidden md:table-cell">
                      <span className="text-[var(--subtext)] text-sm">{user.email}</span>
                    </td>

                    {/* Role */}
                    <td className="py-3.5">
                      <span className="text-[var(--text)] text-sm">{user.role}</span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5">
                      <Badge status={user.status} />
                    </td>

                    {/* Join Date */}
                    <td className="py-3.5 hidden lg:table-cell">
                      <span className="text-[var(--subtext)] text-sm">{user.joinDate}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center">
                    <p className="text-[var(--subtext)] text-sm">No users match your search.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ────────────────────────────────────────── */}
        {totalPages > 1 && (
          <div className="mt-4 pt-4 border-t border-[var(--card-border)]">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>

      {/* ── Add User modal ────────────────────────────────────── */}
      <AddUserModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleAddUser}
        nextId={nextUserId}
      />

      {/* ── Toast ─────────────────────────────────────────────── */}
      <Toast
        message={toastMsg}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </>
  );
}
