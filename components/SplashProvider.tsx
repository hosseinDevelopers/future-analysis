"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

export default function SplashProvider({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 800);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-black"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col items-center gap-6">
              <motion.div
                className="relative h-28 w-28"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-500 blur-2xl opacity-30" />
                <div className="absolute inset-0 rounded-full border border-zinc-800" />
                <Image src="/icon.svg" alt="logo" width={112} height={112} />
              </motion.div>
              <div className="w-56">
                <div className="mb-2 text-center text-sm text-zinc-400">در حال آماده‌سازی...</div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                  <motion.div
                    className="h-full w-1/2 rounded-full bg-gradient-to-l from-cyan-400 to-violet-500"
                    initial={{ x: "-50%" }}
                    animate={{ x: "150%" }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
