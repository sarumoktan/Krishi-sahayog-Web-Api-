"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sprout,
  Store,
  FlaskConical,
  Landmark,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

const ROLES = [
  { id: "Farmer", label: "Farmer", icon: Sprout },
  { id: "Buyer", label: "Buyer", icon: Store },
  { id: "Expert", label: "Expert", icon: FlaskConical },
  { id: "Officer", label: "Officer", icon: Landmark },
] as const;

type Role = (typeof ROLES)[number]["id"];

export function LoginForm() {
  const [role, setRole] = useState<Role>("Farmer");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire up your login API call here
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-white sm:text-4xl">
        Sign In into Account
      </h2>

      {/* Role Selector Bar */}
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl bg-white/95 p-1.5 text-base font-medium shadow-sm">
        {ROLES.map(({ id, label, icon: Icon }) => {
          const active = role === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setRole(id)}
              className={`flex h-14 items-center justify-center gap-2 rounded-xl transition ${
                active
                  ? "bg-white font-semibold text-[#0b6b3a] shadow-sm"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Password Access Pill */}
      <div>
        <span className="inline-block rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0b6b3a]">
          Password Access
        </span>
      </div>

      {/* Phone or Email */}
      <div className="space-y-2">
        <label className="block text-base font-medium text-white/95">
          Phone number or Email
        </label>
        <input
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          className="h-14 w-full rounded-xl bg-white px-5 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
          required
        />
      </div>

      {/* Password */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-base font-medium text-white/95">
          <label>Password</label>
          <Link href="/forgot-password" className="hover:underline">
            Forgot Password?
          </Link>
        </div>
        <div className="flex h-14 items-center overflow-hidden rounded-xl bg-white focus-within:ring-2 focus-within:ring-white/60">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-full w-full px-5 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="px-4 text-slate-500 hover:text-slate-800"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Remember Me */}
      <label className="flex cursor-pointer items-center gap-2.5 text-base text-white/95">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="h-5 w-5 rounded border-white/50 accent-white"
        />
        <span>Remember me?</span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white text-lg font-semibold text-[#0b6b3a] transition hover:bg-slate-100"
      >
        <span>Sign In</span>
        <ArrowRight className="h-5 w-5" />
      </button>

      {/* Footer Link */}
      <p className="pt-2 text-center text-base text-white/90">
        Don't have an agrarian identity yet?{" "}
        <Link href="/register" className="font-semibold text-white hover:underline">
          Sign Up here
        </Link>
      </p>
    </form>
  );
}