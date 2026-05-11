"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Blocks,
  Clock3,
  LogOut,
  Monitor,
  Plus,
  Settings,
  UserCircle2,
} from "lucide-react";

const items = [
  { href: "/admin/courses", icon: Plus, label: "Courses" },
  { href: "/admin", icon: Blocks, label: "Dashboard" },
  { href: "/admin/analytics", icon: Clock3, label: "Analytics" },
  { href: "/admin/resources", icon: Monitor, label: "Resources" },
  { href: "/admin/news", icon: Bell, label: "News" },
];

export function CourseStudioRail() {
  const pathname = usePathname();

  return (
    <aside className="flex w-[92px] flex-col items-center gap-5 rounded-[34px] border border-white/60 bg-white/86 py-6 shadow-[0_24px_80px_rgba(74,91,135,0.16)] backdrop-blur">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] text-white shadow-[0_16px_40px_rgba(79,70,229,0.35)]">
        <span className="text-xl font-black">A+</span>
      </div>

      <nav className="flex flex-1 flex-col items-center gap-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className={`flex h-16 w-16 items-center justify-center rounded-2xl transition ${
                active
                  ? "bg-[linear-gradient(180deg,#7d89ff,#4f46e5)] text-white shadow-[0_18px_44px_rgba(79,70,229,0.38)]"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-7 w-7" />
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-4">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-2xl text-slate-500 transition hover:bg-slate-100"
          aria-label="Settings"
          title="Settings"
        >
          <Settings className="h-5 w-5" />
        </button>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-2xl text-slate-500 transition hover:bg-slate-100"
          aria-label="Logout"
          title="Logout"
        >
          <LogOut className="h-5 w-5" />
        </button>
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[linear-gradient(180deg,#0f172a,#334155)] text-white">
          <UserCircle2 className="h-6 w-6" />
        </div>
      </div>
    </aside>
  );
}
