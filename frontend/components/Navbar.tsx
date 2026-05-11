"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { useTheme } from "next-themes";
import {
  Award,
  Bookmark,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  Sun,
  Trophy,
  UserCircle2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { defaultCourses, normalizeCourse, sanitizeCourseHref } from "@/lib/courses";
import { getBackendApiUrl } from "@/lib/backend-api";
import { Course, TutorialSearchItem } from "@/types";

type NavbarProps = {
  tutorials: TutorialSearchItem[];
  courses?: Course[];
  activeCourseSlug?: string;
  showTopicMenuButton?: boolean;
  onOpenTopicMenu?: () => void;
};

let navbarCoursesCache: Course[] | null = null;
let navbarCoursesPromise: Promise<Course[]> | null = null;

const primaryLinks = [
  { href: "/tutorials/html-tutorial", label: "Tutorials" },
  { href: "/references", label: "References" },
  { href: "/news", label: "News" },
  { href: "/editor", label: "Exercises" },
  { href: "/apps", label: "Apps" },
  { href: "/admin", label: "Certificates" },
];

const profileLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/apps/performance", label: "My Progress", icon: Gauge },
  { href: "/dashboard", label: "League", icon: Trophy },
  { href: "/apps/bookmarks", label: "Bookmarks", icon: Bookmark },
  { href: "/admin", label: "Certificates", icon: Award },
  { href: "/apps/profile", label: "Spaces", icon: GraduationCap },
];

export function Navbar({
  tutorials,
  courses: initialCourses,
  activeCourseSlug,
  showTopicMenuButton = false,
  onOpenTopicMenu,
}: NavbarProps) {
  const { data: session } = useSession();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [courses, setCourses] = useState<Course[]>(initialCourses ?? navbarCoursesCache ?? defaultCourses);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const mobileProfileRef = useRef<HTMLDivElement | null>(null);

  const results = useMemo(
    () =>
      query
        ? tutorials.filter((tutorial) =>
            tutorial.title.toLowerCase().includes(query.toLowerCase()) ||
            tutorial.category.toLowerCase().includes(query.toLowerCase()),
          )
        : [],
    [query, tutorials],
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (!profileRef.current?.contains(target) && !mobileProfileRef.current?.contains(target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    let cancelled = false;

    if (initialCourses?.length) {
      navbarCoursesCache = initialCourses;
      setCourses(initialCourses);
      return;
    }

    if (navbarCoursesCache) {
      setCourses(navbarCoursesCache);
      return;
    }

    async function loadCourses() {
      try {
        if (!navbarCoursesPromise) {
          navbarCoursesPromise = fetch(getBackendApiUrl("/courses"), { cache: "force-cache" })
            .then((response) => (response.ok ? response.json() : null))
            .then((payload) =>
              Array.isArray(payload?.data)
                ? payload.data.map((item: any) => normalizeCourse(item)).filter((item: Course) => item.isActive)
                : defaultCourses,
            )
            .catch(() => defaultCourses);
        }

        const nextCourses = await navbarCoursesPromise;
        navbarCoursesCache = nextCourses;

        if (!cancelled) {
          setCourses(nextCourses);
        }
      } catch {
        // Keep default course links if the backend is unavailable.
      }
    }

    loadCourses();

    return () => {
      cancelled = true;
    };
  }, [initialCourses]);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_92%,transparent)] backdrop-blur">
        <div className="md:hidden">
          <div className="flex items-center justify-between gap-2 px-3 py-2.5">
            <Link href="/" className="flex min-w-0 items-center gap-2 font-bold text-[var(--brand)]">
              <span className="rounded-full bg-[var(--brand)] px-2 py-1 text-sm text-white">A+</span>
              <span className="text-sm font-semibold text-[var(--foreground)]">Academy</span>
            </Link>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((open) => !open);
                  setMobileSearchOpen(false);
                }}
                className="inline-flex h-11 items-center gap-1 rounded-full px-3 text-[15px] font-semibold text-slate-900 dark:text-white"
              >
                Menu
                <ChevronDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen((open) => !open);
                  setMobileMenuOpen(false);
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-slate-900 dark:text-white"
                aria-label="Open search"
              >
                <Search className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-[15px] font-semibold text-slate-900 dark:text-white"
                aria-label="Toggle theme"
              >
                {mounted ? (
                  resolvedTheme === "dark" ? (
                    <>
                      <Sun className="h-4 w-4" />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-4 w-4" />
                      <span>Dark</span>
                    </>
                  )
                ) : (
                  <span>Theme</span>
                )}
              </button>
              {session?.user ? (
                <div ref={mobileProfileRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileOpen((open) => !open)}
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    aria-label="Open profile menu"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-bold text-white">
                      {(session.user.name?.slice(0, 1) || "U").toUpperCase()}
                    </div>
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[300px] overflow-hidden rounded-[22px] border border-[#d9d9e2] bg-white shadow-[0_30px_80px_rgba(15,23,32,0.2)] dark:border-[#2a3d33] dark:bg-[#13211b] dark:text-slate-100">
                      <div className="flex items-start justify-between border-b border-[#e6e6ef] px-5 py-5 dark:border-[#2a3d33]">
                        <div>
                          <p className="text-[13px] font-bold uppercase tracking-[0.02em] text-slate-900 dark:text-white">
                            {session.user.name}
                          </p>
                          <Link href="/apps/profile" className="mt-3 inline-flex items-center gap-1 text-sm text-slate-700 dark:text-slate-300">
                            Edit profile
                            <ChevronRight className="h-4 w-4" />
                          </Link>
                        </div>
                        <span className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-950/50 dark:text-emerald-200">
                          Free
                        </span>
                      </div>

                      <div className="px-4 py-4">
                        {profileLinks.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-4 rounded-2xl px-4 py-3 text-[15px] font-semibold text-slate-800 transition hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-[#1d2b24]"
                            >
                              <Icon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>

                      <div className="border-y border-[#e6e6ef] px-4 py-3 dark:border-[#2a3d33]">
                        <Link
                          href="/apps/profile"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-4 rounded-2xl px-4 py-3 text-[15px] font-semibold text-slate-800 transition hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-[#1d2b24]"
                        >
                          <CreditCard className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                          Billing
                        </Link>
                      </div>

                      <div className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            setProfileOpen(false);
                            signOut({ callbackUrl: "/" });
                          }}
                          className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left text-[15px] font-semibold text-red-500 transition hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/30"
                        >
                          <UserCircle2 className="h-5 w-5" />
                          Log out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="inline-flex h-11 w-11 items-center justify-center rounded-full">
                  <UserCircle2 className="h-7 w-7 text-slate-900 dark:text-white" />
                </Link>
              )}
            </div>
          </div>

          {mobileSearchOpen && (
            <div className="border-t border-[var(--border)] px-3 pb-3">
              <div className="relative mt-3">
                <div className="flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                  <Search className="mr-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search tutorials"
                    className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>

                {results.length > 0 && (
                  <div className="absolute left-0 right-0 top-[calc(100%+8px)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
                    {results.slice(0, 5).map((tutorial) => (
                      <Link
                        key={tutorial._id}
                        href={`/tutorials/${tutorial.slug}`}
                        onClick={() => {
                          setQuery("");
                          setMobileSearchOpen(false);
                        }}
                        className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 text-sm last:border-0 hover:bg-[var(--brand-soft)]"
                      >
                        <span>{tutorial.title}</span>
                        <span className="rounded-full bg-[var(--surface-muted)] px-2 py-1 text-xs">{tutorial.category}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {mobileMenuOpen && (
            <div className="border-t border-[var(--border)] px-3 py-3">
              <div className="grid gap-2">
                {primaryLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl bg-[var(--surface)] px-4 py-3 text-base font-semibold text-slate-900 shadow-sm dark:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="hidden w-full items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4 lg:px-6 md:flex">
          <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-[var(--brand)]">
            <span className="rounded-full bg-[var(--brand)] px-2 py-1 text-sm text-white">A+</span>
            <span className="hidden text-sm text-[var(--foreground)] sm:inline">Academy</span>
          </Link>

          <nav className="hidden items-center gap-4 text-sm font-semibold xl:flex">
            {primaryLinks.map((item) => (
              <Link key={item.label} href={item.href} className="hover:text-[var(--brand)]">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="relative ml-auto hidden w-full max-w-xl md:block xl:max-w-2xl">
            <div className="flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
              <Search className="mr-3 h-4 w-4 text-slate-400 dark:text-slate-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tutorials, references, and resources"
                className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
              />
            </div>

            {results.length > 0 && (
              <div className="absolute mt-2 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
                {results.slice(0, 6).map((tutorial) => (
                  <Link
                    key={tutorial._id}
                    href={`/tutorials/${tutorial.slug}`}
                    onClick={() => setQuery("")}
                    className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 text-sm last:border-0 hover:bg-[var(--brand-soft)]"
                  >
                    <span>{tutorial.title}</span>
                    <span className="rounded-full bg-[var(--surface-muted)] px-2 py-1 text-xs">{tutorial.category}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-full border border-[var(--border)] p-2 transition hover:border-[var(--brand)] hover:text-[var(--brand)]"
            aria-label="Toggle theme"
          >
            {mounted ? (
              resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
            ) : (
              <span className="block h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {session?.user ? (
            <div ref={profileRef} className="relative flex items-center gap-3">
              <button
                type="button"
                onClick={() => setProfileOpen((open) => !open)}
                className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 transition hover:border-[var(--brand)]"
              >
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-semibold">{session.user.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{session.user.role}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand)] text-sm font-bold text-white">
                  {(session.user.name?.slice(0, 1) || "U").toUpperCase()}
                </div>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[320px] overflow-hidden rounded-[22px] border border-[#d9d9e2] bg-white shadow-[0_30px_80px_rgba(15,23,32,0.2)] dark:border-[#2a3d33] dark:bg-[#13211b] dark:text-slate-100">
                  <div className="flex items-start justify-between border-b border-[#e6e6ef] px-5 py-5 dark:border-[#2a3d33]">
                    <div>
                      <p className="text-[13px] font-bold uppercase tracking-[0.02em] text-slate-900 dark:text-white">
                        {session.user.name}
                      </p>
                      <Link href="/apps/profile" className="mt-3 inline-flex items-center gap-1 text-sm text-slate-700 dark:text-slate-300">
                        Edit profile
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                    <span className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-600 dark:border-emerald-900/40 dark:bg-emerald-950/50 dark:text-emerald-200">
                      Free
                    </span>
                  </div>

                  <div className="px-4 py-4">
                    {profileLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-4 rounded-2xl px-4 py-3 text-[15px] font-semibold text-slate-800 transition hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-[#1d2b24]"
                        >
                          <Icon className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>

                  <div className="border-y border-[#e6e6ef] px-4 py-3 dark:border-[#2a3d33]">
                    <Link
                      href="/apps/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-4 rounded-2xl px-4 py-3 text-[15px] font-semibold text-slate-800 transition hover:bg-slate-50 dark:text-slate-100 dark:hover:bg-[#1d2b24]"
                    >
                      <CreditCard className="h-5 w-5 text-slate-700 dark:text-slate-300" />
                      Billing
                    </Link>
                  </div>

                  <div className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left text-[15px] font-semibold text-red-500 transition hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950/30"
                    >
                      <UserCircle2 className="h-5 w-5" />
                      Log out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Link href="/login" className="rounded-full border border-[var(--border)] px-4 py-2 hover:border-[var(--brand)]">
                Log in
              </Link>
              <Link href="/register" className="rounded-full bg-[var(--brand)] px-4 py-2 text-white">
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="border-b border-[var(--border)] bg-[#1d2a35] text-white">
        <div className="flex items-center gap-1 px-0 py-0">
          {showTopicMenuButton && (
            <button
              type="button"
              onClick={onOpenTopicMenu}
              className="inline-flex h-11 w-14 shrink-0 items-center justify-center border-r border-white/10 text-white xl:hidden"
              aria-label="Open topics menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <div className="thin-scrollbar flex w-full gap-1 overflow-x-auto px-2 py-1 sm:px-3 lg:px-4">
          {courses.map((course) => (
              <Link
                key={course._id}
                href={sanitizeCourseHref(course.href, course.slug)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold tracking-[0.18em] transition hover:bg-white/10 hover:text-white ${
                  sanitizeCourseHref(course.href, course.slug) === `/tutorials/${activeCourseSlug}` ||
                  course.slug === activeCourseSlug?.replace(/-tutorial$/, "")
                    ? "bg-[var(--brand)] text-white"
                    : "text-white/82"
                }`}
              >
                {course.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </header>
  );
}
