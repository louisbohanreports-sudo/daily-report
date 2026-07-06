"use client";

import { motion } from "motion/react";
import type { ReportStatus } from "@/types/report";

interface StatusHeaderProps {
  date: string;
  status: ReportStatus;
  summary: string;
}

export default function StatusHeader({ date, status, summary }: StatusHeaderProps) {
  const formattedDate = new Date(date + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const statusLabel = { green: "All Systems Nominal", amber: "Caution Advised", red: "Action Required" };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      {/* Top bar with status */}
      <div className="flex items-center gap-3 mb-2">
        <div className={`status-dot ${status}`} />
        <span className="text-xs font-mono font-medium uppercase tracking-widest text-[#94a3b8]">
          {statusLabel[status]}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
      </div>

      {/* Date */}
      <h1 className="text-2xl sm:text-3xl font-bold text-[#f1f5f9] mb-1">
        {formattedDate}
      </h1>

      {/* AI Summary Line */}
      <div className="glass rounded-xl px-4 py-3 mt-4">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-[10px] font-bold text-[#0a0a0f]">AI</span>
          </div>
          <div>
            <div className="text-[10px] font-mono font-medium uppercase tracking-widest text-[#6366f1] mb-1">
              Intelligence Summary
            </div>
            <p className="text-sm text-[#cbd5e1] leading-relaxed">{summary}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
