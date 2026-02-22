"use client";

import { useState } from "react";
import type { Report } from "../../lib/types";
import LineChart from "../../components/LineChart";
import ProgressRing from "../../components/ProgressRing";
import { motion } from "framer-motion";

export default function ResultPage() {
  const [report] = useState<Report | null>(() => {
    if (typeof window === "undefined") return null;
    const raw = sessionStorage.getItem("report");
    return raw ? (JSON.parse(raw) as Report) : null;
  });

  if (!report) {
    return (
      <main className="container py-16">
        <div className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-8 text-center">
          داده‌ای برای نمایش وجود ندارد. لطفاً فرم را تکمیل کنید.
        </div>
      </main>
    );
  }

  return (
    <main className="container py-10 space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold">گزارش پیش‌بینی آینده شما در سال {report.jalaliTargetYear}</h1>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        <motion.div
          className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-sm text-zinc-400 mb-3">درصد احتمال موفقیت</div>
          <div className="text-5xl font-extrabold text-cyan-300">{report.successProbability}%</div>
          <div className="text-xs text-zinc-400 mt-2">بر اساس مدل امتیازدهی ترکیبی</div>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6 md:col-span-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="text-sm text-zinc-400 mb-3">شاخص رشد مالی (۵ ساله)</div>
          <LineChart data={report.financialGrowthSeries} />
        </motion.div>

        <motion.div
          className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6 flex items-center justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="text-center">
            <div className="text-sm text-zinc-400 mb-3">شاخص رضایت زندگی</div>
            <ProgressRing value={report.lifeSatisfaction} />
          </div>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="text-sm text-zinc-400 mb-2">شاخص ریسک</div>
          <div className="text-lg font-semibold">{report.riskLevel}</div>
        </motion.div>

        <motion.div
          className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="text-sm text-zinc-400 mb-2">هشدارهای مالی احتمالی</div>
          {report.financialWarnings.length ? (
            <ul className="list-disc pr-5 space-y-1 text-sm">
              {report.financialWarnings.map((w, i) => (
                <li key={i} className="text-red-300/90">{w}</li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-zinc-400">هشداری ثبت نشده است.</div>
          )}
        </motion.div>

        <motion.div
          className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6 md:col-span-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="text-sm text-zinc-400 mb-2">پیشنهادهای شخصی‌سازی‌شده</div>
          {report.recommendations.length ? (
            <ul className="list-disc pr-5 space-y-1 text-sm">
              {report.recommendations.map((w, i) => (
                <li key={i} className="text-cyan-200/90">{w}</li>
              ))}
            </ul>
          ) : (
            <div className="text-sm text-zinc-400">فعلاً پیشنهادی وجود ندارد.</div>
          )}
        </motion.div>
      </section>

      <section className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6">
        <div className="text-sm text-zinc-400 mb-2">تحلیل شخصی</div>
        <p className="text-zinc-100 leading-8">{report.analysisText}</p>
      </section>

      <FeedbackSection
        userAge={0}
        successProbability={report.successProbability}
        lifeScore={report.lifeSatisfaction}
      />
    </main>
  );
}

const SENTIMENTS = ["دقیق بود", "جالب بود", "غیرمنتظره بود", "قابل بهبود است"] as const;

function FeedbackSection({
  userAge,
  successProbability,
  lifeScore,
}: {
  userAge: number;
  successProbability: number;
  lifeScore: number;
}) {
  const [score, setScore] = useState(0);
  const [sentiment, setSentiment] = useState<
    "دقیق بود" | "جالب بود" | "غیرمنتظره بود" | "قابل بهبود است" | ""
  >("");
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    if (loading || done) return;
    setError(null);
    if (score < 1 || score > 5) {
      setError("لطفاً امتیازی بین ۱ تا ۵ انتخاب کنید.");
      return;
    }
    if (!sentiment) {
      setError("لطفاً یک احساس انتخاب کنید.");
      return;
    }
    setLoading(true);
    try {
      const body = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        score,
        sentiment,
        comment,
        userAge,
        successProbability,
        lifeScore,
      };
      const res = await fetch("/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(await res.text());
      setDone(true);
    } catch (_: unknown) {
      setError("ارسال با خطا مواجه شد. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6">
      <div className="mb-4 text-lg font-semibold">این تحلیل چقدر به واقعیت شما نزدیک بود؟</div>
      {error && (
        <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </div>
      )}
      {done ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200"
        >
          با موفقیت ثبت شد. ممنون از بازخورد شما.
        </motion.div>
      ) : (
        <>
          <div className="mb-4">
            <div className="text-sm text-zinc-400 mb-2">امتیاز:</div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onClick={() => setScore(s)}
                  className={`h-10 w-10 rounded-full border ${
                    score >= s ? "bg-yellow-400/20 border-yellow-500/60" : "border-zinc-700"
                  }`}
                  aria-label={`${s} ستاره`}
                />
              ))}
            </div>
          </div>
          <div className="mb-4">
            <div className="text-sm text-zinc-400 mb-2">احساس:</div>
            <div className="flex flex-wrap gap-2">
              {SENTIMENTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSentiment(s)}
                  className={`rounded-full px-3 py-1 text-sm border ${
                    sentiment === s ? "bg-cyan-500/20 border-cyan-500" : "border-zinc-700"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <div className="text-sm text-zinc-400 mb-2">توضیحات:</div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
              placeholder="نظر شما برای بهبود دقت تحلیل ارزشمند است..."
            />
          </div>
          <button
            onClick={submit}
            disabled={loading || done}
            className="rounded-xl bg-gradient-to-l from-cyan-500 to-violet-500 px-5 py-2 text-sm font-semibold text-black hover:opacity-90 disabled:opacity-60"
          >
            {loading ? "در حال ارسال..." : "ارسال"}
          </button>
        </>
      )}
    </section>
  );
}
