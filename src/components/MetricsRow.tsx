"use client";

import type { Metric } from "@/types/report";
import MetricCard from "./MetricCard";
import { motion } from "motion/react";

interface MetricsRowProps {
  metrics: Metric[];
}

export default function MetricsRow({ metrics }: MetricsRowProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mb-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider">
          Key Metrics
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map((metric, i) => (
          <MetricCard key={metric.label} metric={metric} index={i} />
        ))}
      </div>
    </motion.section>
  );
}
