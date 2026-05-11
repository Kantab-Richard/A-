"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpen,
  Bookmark,
  Ellipsis,
  Flame,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  MoreHorizontal,
  Trophy,
  UserRound,
} from "lucide-react";

const dashboardNav = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "My Progress", icon: LineChart, href: "/apps/performance" },
  { label: "League", icon: Trophy, href: "/dashboard" },
  { label: "Bookmarks", icon: Bookmark, href: "/apps/bookmarks" },
  { label: "Certificates", icon: Award, href: "/admin" },
  { label: "Spaces", icon: GraduationCap, href: "/apps/profile" },
  { label: "Profile", icon: UserRound, href: "/apps/profile" },
  { label: "For Teachers", icon: GraduationCap, href: "/register" },
  { label: "More", icon: Ellipsis, href: "/apps" },
];

const weekDays = [
  { day: "M", active: true },
  { day: "T" },
  { day: "W" },
  { day: "T" },
  { day: "F" },
  { day: "S" },
  { day: "S" },
];

export function UserDashboard() {
  const pathname = usePathname();

  return (
    <div className="grid min-h-[calc(100vh-118px)] grid-cols-1 lg:grid-cols-[190px_1fr]">
      <aside className="border-r border-[var(--border)] bg-[#f6f6f6] px-4 py-6 dark:bg-[#111915]">
        <nav className="space-y-1">
          {dashboardNav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 text-[15px] font-medium transition ${
                  active
                    ? "bg-white text-[var(--brand)] shadow-sm dark:bg-[#17231d]"
                    : "text-slate-800 hover:bg-white dark:text-slate-200 dark:hover:bg-[#17231d]"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <section className="bg-[#fafafa] px-5 py-8 dark:bg-[#0d1511] lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white">Hi!</h1>
            <span className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-600">
              Free
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 dark:text-slate-300">
            <span className="font-semibold text-slate-700 dark:text-slate-100">Your Stats:</span>
            <span>160 Total XP</span>
            <span>21 Lessons</span>
            <span>0 Exercises</span>
            <span>0 Quizzes</span>
            <span>0 Challenges</span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.7fr_0.95fr]">
          <div className="overflow-hidden rounded-[26px] border border-[#e7e7e7] bg-white shadow-sm dark:border-[#24342c] dark:bg-[#12201a]">
            <div className="relative min-h-[420px] overflow-hidden p-8">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,170,109,0.05),transparent_58%)]" />
              <div className="relative">
                <div className="flex items-center justify-center gap-2 text-slate-300">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-2.5 w-2.5 rounded-full ${index === 0 ? "bg-[var(--brand)]" : "bg-slate-300"}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="absolute right-0 top-0 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#1d2b24]"
                  aria-label="More"
                >
                  <MoreHorizontal className="h-5 w-5" />
                </button>

                <div className="mx-auto mt-4 max-w-2xl text-center">
                  <h2 className="text-5xl font-black text-slate-900 dark:text-white">Welcome!</h2>
                  <p className="mt-5 text-[19px] leading-9 text-slate-600 dark:text-slate-300">
                    A+ Academy now supports a league-style learning journey. Claim your place, collect XP, and learn
                    together with others.
                  </p>
                </div>

                <div className="mx-auto mt-10 max-w-3xl space-y-4">
                  {[
                    { name: "ChillCat19", xp: "1,800 XP", accent: "bg-amber-100" },
                    { name: "You", xp: "0 XP", accent: "bg-emerald-100", highlight: true },
                    { name: "AussieMike", xp: "1,500 XP", accent: "bg-orange-100" },
                  ].map((entry) => (
                    <div
                      key={entry.name}
                      className={`grid items-center gap-4 rounded-[18px] border px-4 py-4 shadow-sm ${
                        entry.highlight
                          ? "border-emerald-200 bg-[#fbfffd] dark:border-emerald-900/40 dark:bg-[#17251f]"
                          : "border-[#ececec] bg-white dark:border-[#2a3d33] dark:bg-[#15241d]"
                      } md:grid-cols-[44px_1fr_auto]`}
                    >
                      <div className={`h-11 w-11 rounded-full ${entry.accent}`} />
                      {entry.highlight ? (
                        <button
                          type="button"
                          className="rounded-2xl bg-[var(--brand)] px-5 py-4 text-lg font-bold text-white"
                        >
                          Click here and claim your spot NOW!
                        </button>
                      ) : (
                        <div className="text-lg font-semibold text-slate-700 dark:text-slate-100">{entry.name}</div>
                      )}
                      <div className="text-right text-lg font-medium text-slate-500 dark:text-slate-300">{entry.xp}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[26px] border border-[#e7e7e7] bg-white p-8 shadow-sm dark:border-[#24342c] dark:bg-[#12201a]">
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
                <Flame className="h-11 w-11 text-orange-500" />
              </div>
              <p className="mt-8 text-xl font-semibold text-slate-900 dark:text-white">Current Streak</p>
              <p className="mt-2 text-4xl font-black text-orange-500">1 days</p>
              <div className="mt-8 h-px w-full bg-[#ececec] dark:bg-[#2a3d33]" />
              <div className="mt-8 grid w-full grid-cols-7 gap-4">
                {weekDays.map((item, index) => (
                  <div key={`${item.day}-${index}-${item.active ? "active" : "idle"}`} className="text-center">
                    <div
                      className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full ${
                        item.active ? "bg-orange-100 text-orange-500" : "bg-orange-50/50 text-orange-200"
                      }`}
                    >
                      <Flame className="h-5 w-5" />
                    </div>
                    <p className={`mt-3 text-sm font-semibold ${item.active ? "text-orange-500" : "text-slate-400 dark:text-slate-500"}`}>
                      {item.day}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-[26px] border border-[#e7e7e7] bg-white p-6 shadow-sm dark:border-[#24342c] dark:bg-[#12201a]">
          <h2 className="text-[36px] font-black text-slate-900 dark:text-white">My Learning</h2>

          <div className="mt-6 grid gap-5 xl:grid-cols-[320px_1fr]">
            <div className="rounded-[22px] border border-[#ececec] bg-[#fbfbfb] p-8 dark:border-[#2a3d33] dark:bg-[#16241d]">
              <div className="flex h-full min-h-[220px] items-center justify-center rounded-[18px] bg-[linear-gradient(145deg,#f0e8ff,#ffffff)] dark:bg-[linear-gradient(145deg,#3c275a,#17231d)]">
                <div className="rounded-[28px] bg-[#7f5cc4] p-7 shadow-lg">
                  <BookOpen className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>

            <div className="rounded-[22px] border border-emerald-300 p-6">
              <div className="flex justify-center">
                <span className="rounded-2xl bg-[#d9eee1] px-4 py-2 text-sm font-bold tracking-[0.1em] text-slate-700 dark:bg-emerald-950/60 dark:text-emerald-100">
                  PICK UP WHERE YOU LEFT OFF
                </span>
              </div>

              <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_auto_auto]">
                <div className="flex items-start gap-5">
                  <div className="rounded-2xl bg-[#d9eee1] p-4 text-slate-700 dark:bg-emerald-950/60 dark:text-emerald-100">
                    <BookOpen className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-slate-900 dark:text-white">Bootstrap 5 Tutorial</h3>
                    <p className="mt-2 text-lg text-slate-500 dark:text-slate-300">Next up: Containers</p>
                  </div>
                </div>

                <div className="flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-[#d9eee1] border-t-[var(--brand)] text-2xl font-black text-slate-700 dark:border-emerald-950/60 dark:text-slate-100">
                  6%
                </div>

                <Link
                  href="/tutorials/css-tutorial"
                  className="rounded-2xl bg-[var(--brand)] px-8 py-5 text-center text-xl font-bold text-white shadow-sm transition hover:bg-[var(--brand-dark)]"
                >
                  Continue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
