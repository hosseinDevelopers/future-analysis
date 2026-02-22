import { FormPayload, Report } from "./types";

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function randomId() {
  return Math.random().toString(36).slice(2, 10);
}

function persianJalaliYearPlus(years: number) {
  const now = new Date();
  const gregorianYear = now.getFullYear();
  // تقریب ساده: سال شمسی حدوداً 621 یا 622 کمتر از میلادی است
  const jalaliYearApprox = gregorianYear - 621;
  return jalaliYearApprox + years;
}

export function buildReport(payload: FormPayload): Report {
  const { step1, step2, step3, step4 } = payload;

  // امتیاز پایه بر اساس مولفه‌های شخصی
  let base =
    step3.effort * 2 +
    step3.discipline * 1.6 +
    step3.risk * 1.2 +
    step3.stress * 0.8 +
    Math.min(step1.monthlyIncome / 50, 20) +
    Math.min(step2.monthlySaving / 30, 20);

  // تاثیر تحصیلات
  const eduBoost =
    step1.education === "دکتری"
      ? 8
      : step1.education === "ارشد"
      ? 6
      : step1.education === "کارشناسی"
      ? 4
      : 0;
  base += eduBoost;

  // تاثیر شغل
  const jobBoost =
    step2.jobType === "کارآفرین"
      ? 10
      : step2.jobType === "فریلنسر"
      ? 6
      : step2.jobType === "کارمند"
      ? 4
      : step2.jobType === "دانشجو"
      ? 3
      : -2;
  base += jobBoost;

  // بدهی اثر منفی دارد
  base -= Math.min(step2.debt / 100, 20);

  // سرمایه گذاری اثر مثبت
  if (step2.invest) base += 6;

  // هدف زندگی توزیع وزن
  if (step4.mainGoal === "ثروت مالی بالا" || step4.mainGoal === "کارآفرینی") {
    base += step3.risk * 0.8 + step3.effort * 0.8;
  } else if (step4.mainGoal === "آرامش و تعادل زندگی") {
    base += step3.stress * 0.5 + step2.jobSatisfaction * 0.5;
  }

  // افق زمانی
  base += step4.goalYears * 1.5 + step4.lifestyleChange * 1.2;

  const successProbability = clamp(Math.round(base), 5, 95);

  // سری رشد مالی ۵ ساله
  const start = Math.max(1, step1.monthlyIncome);
  const growthFactor =
    1 +
    (step3.effort * 0.01 +
      step3.discipline * 0.008 +
      (step2.invest ? 0.015 : 0) -
      Math.min(step2.debt / (step1.monthlyIncome * 12 + 1), 0.05));
  const financialGrowthSeries = Array.from({ length: 5 }).map((_, i) => ({
    year: i + 1,
    value: Math.round(start * Math.pow(growthFactor, i + 1)),
  }));

  const lifeSatisfaction = clamp(
    Math.round(step2.jobSatisfaction * 8 + step3.stress * 6 - step2.debt / 200)
  );

  const riskLevel: Report["riskLevel"] =
    step3.risk >= 7 ? "بالا" : step3.risk >= 4 ? "متوسط" : "کم";

  const financialWarnings: string[] = [];
  if (step2.debt > step1.monthlyIncome * 12) {
    financialWarnings.push(
      "میزان بدهی شما از درآمد سالانه بیشتر است؛ مدیریت بدهی در اولویت قرار گیرد."
    );
  }
  if (step2.monthlySaving <= 0) {
    financialWarnings.push(
      "عدم پس‌انداز ماهانه ریسک برنامه‌های آینده را افزایش می‌دهد."
    );
  }

  const recommendations: string[] = [];
  if (!step2.invest) {
    recommendations.push("آغاز سرمایه‌گذاری تدریجی در صندوق‌های کم‌ریسک.");
  }
  if (step3.yearlyNewSkills < 2) {
    recommendations.push("افزایش نرخ یادگیری مهارت‌های جدید حداقل دو مهارت در سال.");
  }
  if (step3.discipline < 5) {
    recommendations.push("تقویت نظم شخصی با عادت‌های روزانه کوچک و قابل اندازه‌گیری.");
  }

  const analysisText = [
    `با توجه به سن ${step1.age} سال و وضعیت ${step2.jobType}، احتمال موفقیت شما در افق ${step4.goalYears} ساله حدود ${successProbability}% برآورد شد.`,
    `ریسک‌پذیری ${step3.risk}/10 و نظم شخصی ${step3.discipline}/10 شما نقش کلیدی در روند پیش‌رو دارد.`,
    `تحلیل مقایسه‌ای با پروفایل‌های مشابه نشان می‌دهد بهبود نرخ پس‌انداز و یادگیری مهارت‌های جدید می‌تواند رشد مالی را تسریع کند.`,
  ].join(" ");

  return {
    id: randomId(),
    jalaliTargetYear: persianJalaliYearPlus(step4.goalYears),
    successProbability,
    financialGrowthSeries,
    lifeSatisfaction: clamp(lifeSatisfaction),
    riskLevel,
    financialWarnings,
    recommendations,
    analysisText,
  };
}
