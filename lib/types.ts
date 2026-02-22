export type MaritalStatus = "مجرد" | "متأهل";
export type Education = "دیپلم" | "کارشناسی" | "ارشد" | "دکتری";
export type JobType = "کارمند" | "فریلنسر" | "دانشجو" | "بیکار" | "کارآفرین";
export type MainGoal =
  | "ثروت مالی بالا"
  | "آرامش و تعادل زندگی"
  | "مهاجرت"
  | "شهرت و جایگاه اجتماعی"
  | "کارآفرینی";

export type Step1 = {
  age: number;
  marital: MaritalStatus;
  city: string;
  education: Education;
  monthlyIncome: number;
};

export type Step2 = {
  jobType: JobType;
  jobSatisfaction: number; // 1-10
  monthlySaving: number;
  invest: boolean;
  debt: number;
};

export type Step3 = {
  risk: number; // 1-10
  effort: number; // 1-10
  stress: number; // 1-10
  discipline: number; // 1-10
  yearlyNewSkills: number;
};

export type Step4 = {
  mainGoal: MainGoal;
  goalYears: number; // 1-5
  lifestyleChange: number; // 1-10
};

export type FormPayload = {
  step1: Step1;
  step2: Step2;
  step3: Step3;
  step4: Step4;
};

export type Report = {
  id: string;
  jalaliTargetYear: number;
  successProbability: number; // 0-100
  financialGrowthSeries: Array<{ year: number; value: number }>;
  lifeSatisfaction: number; // 0-100
  riskLevel: "کم" | "متوسط" | "بالا";
  financialWarnings: string[];
  recommendations: string[];
  analysisText: string;
};

export type Feedback = {
  id: string;
  createdAt: string;
  score: number;
  sentiment: "دقیق بود" | "جالب بود" | "غیرمنتظره بود" | "قابل بهبود است";
  comment: string;
  userAge: number;
  successProbability: number;
  lifeScore: number;
};
