"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpenText,
  BookText,
  Boxes,
  FileStack,
  LayoutDashboard,
  ListChecks,
  Newspaper,
  ScrollText,
  Users,
} from "lucide-react";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/courses", label: "Courses", icon: BookText },
  { href: "/admin/tutorials", label: "Tutorials", icon: BookOpenText },
  { href: "/admin/resources", label: "Resources", icon: FileStack },
  { href: "/admin/news", label: "News", icon: Newspaper },
  { href: "/admin/quizzes", label: "Quizzes", icon: ListChecks },
  { href: "/admin/exams", label: "Exams", icon: ScrollText },
  { href: "/admin/apps", label: "Apps", icon: Boxes },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="surface h-fit rounded-[28px] p-4">
      <h2 className="mb-4 text-lg font-bold">Master Control</h2>
      <div className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                active ? "bg-[var(--brand)] text-white" : "hover:bg-[var(--surface-muted)]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
