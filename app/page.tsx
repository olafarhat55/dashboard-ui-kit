"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const router                  = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Zap size={20} className="text-white" />
          </div>
          <span
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            DashKit
          </span>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border p-8 shadow-2xl"
          style={{
            backgroundColor: "var(--card)",
            borderColor: "var(--card-border)",
          }}
        >
          {/* Heading */}
          <h1
            className="text-2xl font-bold mb-1 text-center"
            style={{ color: "var(--text)" }}
          >
            Welcome Back
          </h1>
          <p
            className="text-sm text-center mb-7"
            style={{ color: "var(--subtext)" }}
          >
            Sign in to your dashboard
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--text)" }}
              >
                Email
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--subtext)" }}
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm border focus:outline-none focus:border-indigo-500 transition-colors"
                  style={{
                    backgroundColor: "var(--bg)",
                    borderColor: "var(--card-border)",
                    color: "var(--text)",
                  }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-1.5"
                style={{ color: "var(--text)" }}
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: "var(--subtext)" }}
                />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm border focus:outline-none focus:border-indigo-500 transition-colors"
                  style={{
                    backgroundColor: "var(--bg)",
                    borderColor: "var(--card-border)",
                    color: "var(--text)",
                  }}
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-indigo-500/30 mt-2"
            >
              Login
            </button>
          </form>

          {/* Demo note */}
          <p
            className="text-xs text-center mt-5"
            style={{ color: "var(--subtext)" }}
          >
            Demo credentials: any email / password
          </p>
        </div>
      </div>
    </div>
  );
}
