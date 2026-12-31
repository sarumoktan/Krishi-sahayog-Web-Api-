"use client";

import type { AuthRole } from "@/lib/dto/login.dto";

const ROLE_OPTIONS: {
  value: AuthRole;
  label: string;
  icon: "sprout" | "store" | "flask" | "landmark";
}[] = [
  { value: "farmer", label: "Farmer", icon: "sprout" },
  { value: "buyer", label: "Buyer", icon: "store" },
  { value: "expert", label: "Expert", icon: "flask" },
  { value: "officer", label: "Officer", icon: "landmark" },
];

function RoleIcon({ name }: { name: "sprout" | "store" | "flask" | "landmark" }) {
  const cls = "h-4 w-4 shrink-0";
  if (name === "sprout") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
        <path d="M12 20v-8" />
        <path d="M12 12C12 7 7.5 5 4 6c0 4.5 3 6.5 8 6Z" />
        <path d="M12 13c0-4 4-6 8-5-.5 4-3 6-8 5Z" />
      </svg>
    );
  }
  if (name === "store") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
        <path d="M4 10h16v9H4z" />
        <path d="M3 10l2-5h14l2 5" />
        <path d="M10 19v-5h4v5" />
      </svg>
    );
  }
  if (name === "flask") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
        <path d="M10 3h4M11 3v5l-5.5 9.5A2 2 0 0 0 7.2 20.5h9.6a2 2 0 0 0 1.7-3L13 8V3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls}>
      <path d="M3 10l9-6 9 6" />
      <path d="M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" />
    </svg>
  );
}

type RoleTabsProps = {
  value: AuthRole;
  onChange: (role: AuthRole) => void;
};

export function RoleTabs({ value, onChange }: RoleTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Select account role"
      className="grid w-full grid-cols-4 gap-1.5 rounded-xl bg-white p-1.5 shadow-sm"
    >
      {ROLE_OPTIONS.map((role) => {
        const active = value === role.value;
        return (
          <button
            key={role.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(role.value)}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              active
                ? "border border-slate-200 bg-[#f8fafc] text-[#0f172a] shadow-xs"
                : "text-[#1e293b] hover:bg-slate-100"
            }`}
          >
            <RoleIcon name={role.icon} />
            <span>{role.label}</span>
          </button>
        );
      })}
    </div>
  );
}