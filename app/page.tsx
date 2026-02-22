"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "../components/ProgressBar";
import type { FormPayload, JobType, Education, MaritalStatus, MainGoal } from "../lib/types";
import { AnimatePresence, motion } from "framer-motion";

const jobTypes: JobType[] = ["کارمند", "فریلنسر", "دانشجو", "بیکار", "کارآفرین"];
const educations: Education[] = ["دیپلم", "کارشناسی", "ارشد", "دکتری"];
const marital: MaritalStatus[] = ["مجرد", "متأهل"];
const goals: MainGoal[] = [
  "ثروت مالی بالا",
  "آرامش و تعادل زندگی",
  "مهاجرت",
  "شهرت و جایگاه اجتماعی",
  "کارآفرینی",
];

export default function Home() {
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const [data, setData] = useState<FormPayload>({
    step1: { age: 25, marital: "مجرد", city: "", education: "کارشناسی", monthlyIncome: 20 },
    step2: { jobType: "کارمند", jobSatisfaction: 6, monthlySaving: 2, invest: false, debt: 0 },
    step3: { risk: 5, effort: 6, stress: 6, discipline: 6, yearlyNewSkills: 1 },
    step4: { mainGoal: "ثروت مالی بالا", goalYears: 5, lifestyleChange: 6 },
  });

  const [draft, setDraft] = useState({
    age: "25",
    monthlyIncome: "20",
    monthlySaving: "2",
    debt: "0",
    yearlyNewSkills: "1",
    goalYears: "5",
  });

  const totalSteps = 4;

  function validate(currentStep = step) {
    setError(null);
    if (currentStep === 1) {
      const s = data.step1;
      if (s.age < 15 || s.age > 65) return "سن باید بین ۱۵ تا ۶۵ باشد.";
      if (!s.city.trim()) return "شهر محل زندگی را وارد کنید.";
      if (s.monthlyIncome < 0) return "درآمد ماهانه نمی‌تواند منفی باشد.";
      return null;
    }
    if (currentStep === 2) {
      const s = data.step2;
      if (s.jobSatisfaction < 1 || s.jobSatisfaction > 10) return "میزان رضایت شغلی باید بین ۱ تا ۱۰ باشد.";
      if (s.monthlySaving < 0) return "پس‌انداز ماهانه نمی‌تواند منفی باشد.";
      if (s.debt < 0) return "میزان بدهی نمی‌تواند منفی باشد.";
      if (s.debt > data.step1.monthlyIncome * 12) {
        setSoftHint("مجموع بدهی شما از درآمد سالانه بیشتر است. بهتر است مدیریت بدهی را در اولویت قرار دهید.");
      } else {
        setSoftHint(null);
      }
      if (s.monthlySaving === 0) {
        setSoftHint2("عدم پس‌انداز ماهانه؛ پیشنهاد: حتی مبالغ کوچک را به صورت منظم کنار بگذارید.");
      } else {
        setSoftHint2(null);
      }
      return null;
    }
    if (currentStep === 3) {
      const s = data.step3;
      const sliders = [s.risk, s.effort, s.stress, s.discipline];
      if (sliders.some((v) => v < 1 || v > 10)) return "تمام اسلایدرها باید مقدار معتبر ۱ تا ۱۰ داشته باشند.";
      if (sliders.every((v) => v <= 3)) {
        setSoftHint("تمام مقادیر بسیار پایین انتخاب شده‌اند؛ پیشنهاد: اهداف کوچک و قابل دستیابی تعریف کنید.");
      } else {
        setSoftHint(null);
      }
      return null;
    }
    if (currentStep === 4) {
      const s = data.step4;
      if (s.goalYears < 1 || s.goalYears > 5) return "بازه زمانی هدف باید بین ۱ تا ۵ سال باشد.";
      if (s.lifestyleChange < 1 || s.lifestyleChange > 10) return "میزان آمادگی تغییر باید بین ۱ تا ۱۰ باشد.";
      return null;
    }
    return null;
  }

  const [softHint, setSoftHint] = useState<string | null>(null);
  const [softHint2, setSoftHint2] = useState<string | null>(null);

  function next() {
    const e = validate();
    if (e) {
      setError(e);
      return;
    }
    setError(null);
    setStep((s) => Math.min(totalSteps, s + 1));
  }

  function back() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  function submit() {
    const e = validate(4);
    if (e) {
      setError(e);
      return;
    }
    sessionStorage.setItem("formData", JSON.stringify(data));
    router.push("/processing");
  }

  const summary = useMemo(
    () => ({
      سن: data.step1.age,
      "وضعیت تأهل": data.step1.marital,
      شهر: data.step1.city || "—",
      تحصیلات: data.step1.education,
      "درآمد ماهانه": data.step1.monthlyIncome,
      شغل: data.step2.jobType,
      "رضایت شغلی": data.step2.jobSatisfaction,
      "پس‌انداز ماهانه": data.step2.monthlySaving,
      "سرمایه‌گذاری": data.step2.invest ? "بله" : "خیر",
      بدهی: data.step2.debt,
      "ریسک‌پذیری": data.step3.risk,
      "تلاش روزانه": data.step3.effort,
      "مدیریت استرس": data.step3.stress,
      "نظم شخصی": data.step3.discipline,
      "یادگیری مهارت جدید در سال": data.step3.yearlyNewSkills,
      "هدف اصلی": data.step4.mainGoal,
      "افق زمانی": `${data.step4.goalYears} سال`,
      "آمادگی تغییر": data.step4.lifestyleChange,
    }),
    [data]
  );

  return (
    <main className="container py-10">
      <div className="space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">
            فرم تحلیل آینده
          </h1>
          <ProgressBar step={step} total={totalSteps} />
        </header>

        <section className="rounded-2xl border border-zinc-800 bg-[var(--card)] p-6 shadow-[0_4px_40px_rgba(0,0,0,0.25)]">
          {error && (
            <div className="mb-4 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </div>
          )}
          {softHint && (
            <div className="mb-4 rounded-xl border border-yellow-500/30 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-200">
              {softHint}
            </div>
          )}
          {softHint2 && (
            <div className="mb-4 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100">
              {softHint2}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">سن</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="مثال: ۲۹"
                  value={draft.age}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setDraft((dr) => ({ ...dr, age: v }));
                    setData((d) => ({ ...d, step1: { ...d.step1, age: v === "" ? 0 : Number(v) } }));
                  }}
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">وضعیت تأهل</label>
                <select
                  value={data.step1.marital}
                  onChange={(e) =>
                    setData((d) => ({ ...d, step1: { ...d.step1, marital: e.target.value as MaritalStatus } }))
                  }
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                >
                  {marital.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">شهر محل زندگی</label>
                <input
                  value={data.step1.city}
                  onChange={(e) =>
                    setData((d) => ({ ...d, step1: { ...d.step1, city: e.target.value } }))
                  }
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                  placeholder="مثال: تهران"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">سطح تحصیلات</label>
                <select
                  value={data.step1.education}
                  onChange={(e) =>
                    setData((d) => ({
                      ...d,
                      step1: { ...d.step1, education: e.target.value as Education },
                    }))
                  }
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                >
                  {educations.map((ed) => (
                    <option key={ed} value={ed}>
                      {ed}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-zinc-300">درآمد ماهانه (میلیون)</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="مثال: ۲۰"
                  value={draft.monthlyIncome}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setDraft((dr) => ({ ...dr, monthlyIncome: v }));
                    setData((d) => ({
                      ...d,
                      step1: { ...d.step1, monthlyIncome: v === "" ? 0 : Number(v) },
                    }));
                  }}
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">نوع شغل</label>
                <select
                  value={data.step2.jobType}
                  onChange={(e) =>
                    setData((d) => ({ ...d, step2: { ...d.step2, jobType: e.target.value as JobType } }))
                  }
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                >
                  {jobTypes.map((jt) => (
                    <option key={jt} value={jt}>
                      {jt}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">میزان رضایت شغلی: {data.step2.jobSatisfaction}</label>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={data.step2.jobSatisfaction}
                  onChange={(e) =>
                    setData((d) => ({
                      ...d,
                      step2: { ...d.step2, jobSatisfaction: Number(e.target.value) },
                    }))
                  }
                  className="w-full"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">پس‌انداز ماهانه (میلیون)</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="مثال: ۲"
                  value={draft.monthlySaving}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setDraft((dr) => ({ ...dr, monthlySaving: v }));
                    setData((d) => ({
                      ...d,
                      step2: { ...d.step2, monthlySaving: v === "" ? 0 : Number(v) },
                    }));
                  }}
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">آیا سرمایه‌گذاری انجام می‌دهید؟</label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={data.step2.invest === true}
                      onChange={() => setData((d) => ({ ...d, step2: { ...d.step2, invest: true } }))}
                    />
                    بله
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={data.step2.invest === false}
                      onChange={() =>
                        setData((d) => ({ ...d, step2: { ...d.step2, invest: false } }))
                      }
                    />
                    خیر
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-zinc-300">میزان بدهی تقریبی (میلیون)</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="مثال: ۰"
                  value={draft.debt}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setDraft((dr) => ({ ...dr, debt: v }));
                    setData((d) => ({
                      ...d,
                      step2: { ...d.step2, debt: v === "" ? 0 : Number(v) },
                    }));
                  }}
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4 sm:grid-cols-2">
              {([
                ["ریسک‌پذیری", "risk"] as const,
                ["تلاش روزانه", "effort"] as const,
                ["توانایی مدیریت استرس", "stress"] as const,
                ["نظم شخصی", "discipline"] as const,
              ]).map(([label, key]) => (
                <div key={key}>
                  <label className="mb-2 block text-sm text-zinc-300">
                    {label}: {data.step3[key]}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={data.step3[key]}
                    onChange={(e) =>
                      setData((d) => ({
                        ...d,
                        step3: { ...d.step3, [key]: Number(e.target.value) } as unknown as FormPayload["step3"],
                      }))
                    }
                    className="w-full"
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-zinc-300">یادگیری مهارت جدید در سال (عدد)</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="مثال: ۱"
                  value={draft.yearlyNewSkills}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setDraft((dr) => ({ ...dr, yearlyNewSkills: v }));
                    setData((d) => ({
                      ...d,
                      step3: { ...d.step3, yearlyNewSkills: v === "" ? 0 : Number(v) },
                    }));
                  }}
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">هدف اصلی</label>
                <select
                  value={data.step4.mainGoal}
                  onChange={(e) =>
                    setData((d) => ({ ...d, step4: { ...d.step4, mainGoal: e.target.value as MainGoal } }))
                  }
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                >
                  {goals.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm text-zinc-300">بازه زمانی هدف (سال)</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="۱ تا ۵"
                  value={draft.goalYears}
                  onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, "");
                    setDraft((dr) => ({ ...dr, goalYears: v }));
                    setData((d) => ({
                      ...d,
                      step4: { ...d.step4, goalYears: v === "" ? 0 : Number(v) },
                    }));
                  }}
                  className="w-full rounded-xl bg-zinc-900 px-3 py-2 outline-none ring-1 ring-zinc-700 focus:ring-cyan-500"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-sm text-zinc-300">آمادگی برای تغییر سبک زندگی: {data.step4.lifestyleChange}</label>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={data.step4.lifestyleChange}
                  onChange={(e) =>
                    setData((d) => ({
                      ...d,
                      step4: { ...d.step4, lifestyleChange: Number(e.target.value) },
                    }))
                  }
                  className="w-full"
                />
              </div>
              <div className="sm:col-span-2">
                <div className="mb-2 text-sm text-zinc-400">خلاصه اطلاعات قبل از ثبت نهایی</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                  {Object.entries(summary).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between rounded-lg bg-zinc-900 px-3 py-2">
                      <span className="text-zinc-400">{k}</span>
                      <span className="font-medium">{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-between">
            <button
              onClick={back}
              disabled={step === 1}
              className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-800 disabled:opacity-50"
            >
              بازگشت
            </button>
            {step < totalSteps ? (
              <button
                onClick={next}
                className="rounded-xl bg-gradient-to-l from-cyan-500 to-violet-500 px-5 py-2 text-sm font-semibold text-black hover:opacity-90"
              >
                مرحله بعد
              </button>
            ) : (
              <button
                onClick={submit}
                className="rounded-xl bg-gradient-to-l from-cyan-500 to-violet-500 px-5 py-2 text-sm font-semibold text-black hover:opacity-90"
              >
                ثبت و تحلیل
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
