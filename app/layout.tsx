import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import SplashProvider from "../components/SplashProvider";

const vazirmatn = Vazirmatn({
  variable: "--font-fa",
  subsets: ["arabic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "پلتفرم تحلیل آینده",
  description: "گزارش پیش‌بینی ۵ ساله با تحلیل داده و مقایسه",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${vazirmatn.variable} antialiased bg-black text-zinc-100`}>
        <SplashProvider>
          <div className="min-h-screen">{children}</div>
        </SplashProvider>
      </body>
    </html>
  );
}
