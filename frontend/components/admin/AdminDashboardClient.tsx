"use client";

import { useMemo } from "react";
import { Activity, BookOpen, FileStack, Newspaper, ScrollText, TrendingUp, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { StatsCards } from "@/components/admin/StatsCards";
import { AnalyticsSnapshot, AppModule, Exam, NewsArticle, Resource, Tutorial } from "@/types";

const colors = ["#04aa6d", "#1e293b", "#f59e0b", "#0ea5e9", "#8b5cf6", "#ef4444"];

export function AdminDashboardClient({
  analytics,
  tutorials,
  resources,
  news,
  exams,
  apps,
}: {
  analytics: AnalyticsSnapshot;
  tutorials: Tutorial[];
  resources: Resource[];
  news: NewsArticle[];
  exams: Exam[];
  apps: AppModule[];
}) {
  const cards = [
    { label: "Total users", value: analytics.totalUsers, helper: `${analytics.activeUsersToday} active today` },
    { label: "Tutorials", value: analytics.totalTutorials, helper: `${tutorials.filter((item) => item.status === "published").length} published` },
    { label: "Exams", value: analytics.totalExams, helper: `${exams.filter((item) => item.status === "draft").length} drafts need review` },
    { label: "News", value: analytics.totalNewsArticles, helper: `${news.filter((item) => item.status === "published").length} live stories` },
    { label: "Resources", value: analytics.totalResources, helper: `${resources.filter((item) => item.type === "pdf").length} PDF files` },
    { label: "Most viewed", value: analytics.mostViewedContent, helper: "Top content by current engagement" },
  ];

  const spotlight = useMemo(
    () => [
      {
        title: "Content pipeline",
        value: tutorials.filter((item) => item.status === "draft").length + news.filter((item) => item.status === "draft").length,
        icon: BookOpen,
        helper: "Draft tutorials and news waiting for publishing review.",
      },
      {
        title: "Resource library",
        value: resources.filter((item) => item.status !== "archived").length,
        icon: FileStack,
        helper: "Accessible PDFs and slide decks across all levels.",
      },
      {
        title: "Exam engine",
        value: exams.reduce((total, exam) => total + exam.questions.length, 0),
        icon: ScrollText,
        helper: "Questions currently available for CBT and practice exams.",
      },
      {
        title: "Apps online",
        value: apps.filter((item) => item.visibility === "active").length,
        icon: Activity,
        helper: "Learning utilities actively available to learners.",
      },
    ],
    [apps, exams, news, resources, tutorials],
  );

  return (
    <div className="space-y-6">
      <StatsCards items={cards} />
      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.95fr]">
        <section className="surface rounded-[28px] p-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-[var(--brand)]" />
            <div>
              <h2 className="text-xl font-bold">Growth & engagement</h2>
              <p className="text-sm text-slate-500">Track user growth alongside exam performance trends.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics.userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#d7e2dc" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#04aa6d" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.examPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#d7e2dc" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="score" fill="#1e293b" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>
        <section className="surface rounded-[28px] p-6">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-[var(--brand)]" />
            <div>
              <h2 className="text-xl font-bold">App usage mix</h2>
              <p className="text-sm text-slate-500">A snapshot of how the platform tools are being used.</p>
            </div>
          </div>
          <div className="mt-6 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={analytics.appUsage} dataKey="value" nameKey="label" innerRadius={65} outerRadius={105} paddingAngle={4}>
                  {analytics.appUsage.map((entry, index) => (
                    <Cell key={entry.label} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid gap-3">
            {analytics.appUsage.map((entry, index) => (
              <div key={entry.label} className="flex items-center justify-between rounded-2xl bg-[var(--surface-muted)] px-4 py-3 text-sm">
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
                  <span>{entry.label}</span>
                </div>
                <span className="font-semibold">{entry.value}%</span>
              </div>
            ))}
          </div>
        </section>
      </div>
      <section className="grid gap-6 xl:grid-cols-2">
        <div className="surface rounded-[28px] p-6">
          <div className="flex items-center gap-3">
            <Newspaper className="h-5 w-5 text-[var(--brand)]" />
            <h2 className="text-xl font-bold">Operational spotlight</h2>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {spotlight.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[24px] border border-[var(--border)] bg-[var(--surface-muted)] p-5">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[var(--brand)]" />
                    <span className="text-2xl font-black text-[var(--brand)]">{item.value}</span>
                  </div>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{item.helper}</p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="surface rounded-[28px] p-6">
          <h2 className="text-xl font-bold">Recent activity queues</h2>
          <div className="mt-5 space-y-4">
            {[
              ...tutorials.slice(0, 2).map((item) => ({ label: item.title, meta: `${item.subject ?? item.category} tutorial`, status: item.status ?? "draft" })),
              ...news.slice(0, 2).map((item) => ({ label: item.title, meta: `${item.category} news`, status: item.status ?? (item.published ? "published" : "draft") })),
              ...resources.slice(0, 2).map((item) => ({ label: item.title, meta: `${item.type.toUpperCase()} resource`, status: item.status ?? "draft" })),
            ].map((item) => (
              <div key={`${item.label}-${item.meta}`} className="flex items-center justify-between rounded-[22px] border border-[var(--border)] px-4 py-4">
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-sm text-slate-500">{item.meta}</p>
                </div>
                <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
