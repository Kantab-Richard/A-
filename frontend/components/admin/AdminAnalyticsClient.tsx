"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { AnalyticsSnapshot } from "@/types";

export function AdminAnalyticsClient({ analytics }: { analytics: AnalyticsSnapshot }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <section className="surface rounded-[28px] p-6">
        <h2 className="text-xl font-bold">User growth</h2>
        <p className="mt-2 text-sm text-slate-500">Monthly account expansion across the platform.</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics.userGrowth}>
              <defs>
                <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#04aa6d" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#04aa6d" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#d7e2dc" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="users" stroke="#04aa6d" fill="url(#growthFill)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
      <section className="surface rounded-[28px] p-6">
        <h2 className="text-xl font-bold">Exam performance</h2>
        <p className="mt-2 text-sm text-slate-500">Average performance by academic level.</p>
        <div className="mt-6 h-80">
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
      </section>
    </div>
  );
}
