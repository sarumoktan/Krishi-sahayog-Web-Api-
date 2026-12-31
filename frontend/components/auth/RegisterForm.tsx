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

export function RegisterForm() {
  const [role, setRole] = useState<Role>("Farmer");
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire up your registration API call here
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-3xl font-bold text-white sm:text-4xl">
        Create an Account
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

      {/* Full Name */}
      <div className="space-y-2">
        <label className="block text-base font-medium text-white/95">
          Full Name
        </label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Ram Bahadur"
          className="h-14 w-full rounded-xl bg-white px-5 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
          required
        />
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
          placeholder="98XXXXXXXX or email@example.com"
          className="h-14 w-full rounded-xl bg-white px-5 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
          required
        />
      </div>

      {/* Create Password */}
      <div className="space-y-2">
        <label className="block text-base font-medium text-white/95">
          Create Password
        </label>
        <div className="flex h-14 items-center overflow-hidden rounded-xl bg-white focus-within:ring-2 focus-within:ring-white/60">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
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
        <p className="text-sm text-white/85">
          8 or more characters, with a letter and a number.
        </p>
      </div>

      {/* Confirm Password */}
      <div className="space-y-2">
        <label className="block text-base font-medium text-white/95">
          Confirm Password
        </label>
        <div className="flex h-14 items-center overflow-hidden rounded-xl bg-white focus-within:ring-2 focus-within:ring-white/60">
          <input
            type={showConfirm ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Type it again"
            className="h-full w-full px-5 text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none"
            required
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            aria-label={showConfirm ? "Hide password" : "Show password"}
            className="px-4 text-slate-500 hover:text-slate-800"
          >
            {showConfirm ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white text-lg font-semibold text-[#0b6b3a] transition hover:bg-slate-100"
      >
        <span>Sign Up</span>
        <ArrowRight className="h-5 w-5" />
      </button>

      {/* Footer Link */}
      <p className="pt-2 text-center text-base text-white/90">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-white hover:underline">
          Sign In
        </Link>
      </p>
    </form>
  );
}