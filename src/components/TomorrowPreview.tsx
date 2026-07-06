"use client";

import type { TomorrowPreview as TomorrowPreviewType } from "@/types/report";
import { motion } from "motion/react";

interface TomorrowPreviewProps {
  preview: TomorrowPreviewType;
}

export default function TomorrowPreview({ preview }: TomorrowPreviewProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="mb-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider">
          Tomorrow&apos;s Preview
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
      </div>

      <div className="glass gradient-border rounded-xl p-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-mono font-medium text-[#64748b]">
            {preview.events} events scheduled
          </span>
        </div>
        <p className="text-sm text-[#cbd5e1] font-medium">
          {preview.topItem}
        </p>
      </div>
    </motion.section>
  );
}
