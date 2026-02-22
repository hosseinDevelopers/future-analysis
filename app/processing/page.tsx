"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { buildReport } from "../../lib/analysis";
import type { FormPayload } from "../../lib/types";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "در حال تحلیل داده‌های رفتاری شما...",
  "مقایسه با ۱۲,۴۵۳ پروفایل مشابه...",
  "محاسبه شاخص رشد مالی...",
  "تحلیل الگوی تصمیم‌گیری بلندمدت...",
  "شبیه‌سازی سناریوهای احتمالی آینده...",
];

export default function ProcessingPage() {
  const router = useRouter();
  const [i, setI] = useState(0);
  const [progress, setProgress] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("formData");
    if (!raw) {
      router.replace("/");
      return;
    }
    const payload = JSON.parse(raw) as FormPayload;
    const report = buildReport(payload);
    sessionStorage.setItem("report", JSON.stringify(report));
  }, [router]);

  useEffect(() => {
    timer.current = window.setInterval(() => {
      setI((x) => (x + 1) % messages.length);
      setProgress((p) => Math.min(100, p + 100 / (messages.length + 1)));
    }, 900);
    const done = setTimeout(() => {
      router.replace("/result");
    }, 4500);
    return () => {
      if (timer.current !== null) clearInterval(timer.current);
      clearTimeout(done);
    };
  }, [router]);

    return (
      <main className="container py-16">
        <div className="mx-auto max-w-xl rounded-2xl border border-zinc-800 bg-[var(--card)] p-8 text-center shadow-[0_4px_40px_rgba(0,0,0,0.25)]">
          <div className="mb-6 text-sm text-zinc-400">لطفاً چند لحظه صبر کنید</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mb-6 text-lg font-medium"
            >
              {messages[i]}
            </motion.div>
          </AnimatePresence>
          <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-l from-cyan-400 to-violet-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            />
          </div>
        </div>
      </main>
    );
}
