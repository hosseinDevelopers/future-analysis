"use client";

import { useEffect, useMemo, useState } from "react";
import type { Feedback } from "../../lib/types";

const PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || "8472";

export default function AdminDashboard() {
  const [authorized, setAuthorized] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function login() {
    if (input === PASS) {
      setAuthorized(true);
      setError(null);
    } else {
      setError("رمز عبور اشتباه است.");
    }
  }

  if (!authorized) {
    return (
      <main className="container py-16">
        <div className="mx-auto max-w-sm space-y-4 rounded-2xl border border-zinc-800 bg-[var(--card)] p-8">
          <h1 className="text-lg font-semibold">ورود مدیر</h1>
          {error && (
            <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="رمز عبور"
            className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
          />
          <button onClick={login} className="w-full rounded-xl bg-gradient-to-l from-cyan-500 to-violet-500 px-5 py-2 text-sm font-semibold text-black">
            ورود
          </button>
        </div>
      </main>
    );
  }

  return <DashboardTable />;
}

function DashboardTable() {
  const [data, setData] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [scoreFilter, setScoreFilter] = useState<number | "all">("all");
  const [ageMin, setAgeMin] = useState<number | "">("");
  const [ageMax, setAgeMax] = useState<number | "">("");
  const [sort, setSort] = useState<{ key: keyof Feedback; dir: "asc" | "desc" } | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const base = process.env.NEXT_PUBLIC_JSON_SERVER_URL || process.env.JSON_SERVER_URL;
        const url = base
          ? `${base.replace(/\/$/, "")}/feedback`
          : `/feedback`;
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error();
        const list = (await res.json()) as Feedback[];
        setData(list);
      } catch {
        setError("دریافت اطلاعات با خطا مواجه شد.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    let arr = [...data];
    if (scoreFilter !== "all") arr = arr.filter((x) => x.score === scoreFilter);
    if (ageMin !== "") arr = arr.filter((x) => x.userAge >= Number(ageMin));
    if (ageMax !== "") arr = arr.filter((x) => x.userAge <= Number(ageMax));
    if (sort) {
      arr.sort((a: Feedback, b: Feedback) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        if (av < bv) return sort.dir === "asc" ? -1 : 1;
        if (av > bv) return sort.dir === "asc" ? 1 : -1;
        return 0;
      });
    }
    return arr;
  }, [data, scoreFilter, ageMin, ageMax, sort]);

  const stats = useMemo(() => {
    if (!data.length) return { avgScore: 0, count: 0, topSentiment: "-", avgSuccess: 0 };
    const count = data.length;
    const avgScore = data.reduce((s, x) => s + x.score, 0) / count;
    const avgSuccess = data.reduce((s, x) => s + x.successProbability, 0) / count;
    const sentiments: Record<string, number> = {};
    data.forEach((x) => (sentiments[x.sentiment] = (sentiments[x.sentiment] || 0) + 1));
    const topSentiment = Object.entries(sentiments).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
    return { avgScore, count, topSentiment, avgSuccess };
  }, [data]);

  return (
    <main className="container py-10 space-y-6">
      <header className="grid gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-5">
          <div className="text-sm text-zinc-400 mb-1">میانگین امتیاز</div>
          <div className="text-2xl font-bold">{stats.avgScore.toFixed(2)}</div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-5">
          <div className="text-sm text-zinc-400 mb-1">تعداد کل نظرات</div>
          <div className="text-2xl font-bold">{stats.count}</div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-5">
          <div className="text-sm text-zinc-400 mb-1">بیشترین احساس</div>
          <div className="text-2xl font-bold">{stats.topSentiment}</div>
        </div>
        <div className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-5">
          <div className="text-sm text-zinc-400 mb-1">میانگین درصد موفقیت</div>
          <div className="text-2xl font-bold">{stats.avgSuccess.toFixed(1)}%</div>
        </div>
      </header>

      <section className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6 space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div>
            <label className="mb-2 block text-sm text-zinc-300">فیلتر بر اساس ستاره</label>
            <select
              value={String(scoreFilter)}
              onChange={(e) =>
                setScoreFilter(e.target.value === "all" ? "all" : Number(e.target.value))
              }
              className="rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
            >
              <option value="all">همه</option>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm text-zinc-300">بازه سنی</label>
            <div className="flex items-center gap-2">
              <input
                placeholder="از"
                type="number"
                value={ageMin}
                onChange={(e) => setAgeMin(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-28 rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
              />
              <span className="text-zinc-400">تا</span>
              <input
                placeholder="تا"
                type="number"
                value={ageMax}
                onChange={(e) => setAgeMax(e.target.value === "" ? "" : Number(e.target.value))}
                className="w-28 rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-zinc-400">
                {[
                  ["createdAt", "تاریخ"],
                  ["score", "امتیاز"],
                  ["sentiment", "احساس"],
                  ["userAge", "سن"],
                  ["successProbability", "موفقیت %"],
                  ["lifeScore", "رضایت %"],
                  ["comment", "نظر"],
                ].map(([k, label]) => (
                  <th
                    key={k}
                    onClick={() =>
                      setSort((prev) => {
                        if (prev && prev.key === (k as keyof Feedback)) {
                          return { key: k as keyof Feedback, dir: prev.dir === "asc" ? "desc" : "asc" };
                        }
                        return { key: k as keyof Feedback, dir: "asc" };
                      })
                    }
                    className="cursor-pointer whitespace-nowrap px-4 py-3 text-right"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-zinc-400">
                    در حال بارگذاری...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-red-300">
                    {error}
                  </td>
                </tr>
              ) : filtered.length ? (
                filtered.map((f) => (
                  <tr key={f.id} className="border-t border-zinc-800">
                    <td className="px-4 py-3">{new Date(f.createdAt).toLocaleString("fa-IR")}</td>
                    <td className="px-4 py-3">{f.score}</td>
                    <td className="px-4 py-3">{f.sentiment}</td>
                    <td className="px-4 py-3">{f.userAge}</td>
                    <td className="px-4 py-3">{f.successProbability}%</td>
                    <td className="px-4 py-3">{f.lifeScore}%</td>
                    <td className="px-4 py-3 max-w-[360px] truncate" title={f.comment}>
                      {f.comment || "—"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-zinc-400">
                    داده‌ای یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
