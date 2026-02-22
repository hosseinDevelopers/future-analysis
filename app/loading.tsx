"use client";

import { motion } from "framer-motion";

export default function RootLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <motion.div
        className="h-12 w-12 rounded-full border-2 border-zinc-700 border-t-cyan-400"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        aria-label="loading"
      />
    </div>
  );
}
