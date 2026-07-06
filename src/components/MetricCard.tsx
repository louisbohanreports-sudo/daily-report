"use client";

import type { Metric } from "@/types/report";
import AnimatedCounter from "./AnimatedCounter";
import Sparkline from "./Sparkline";
import { motion } from "motion/react";

interface MetricCardProps {
  metric: Metric;
  index: number;
}

export default function MetricCard({ metric, index }: MetricCardProps) {
  const isPositive = metric.change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass rounded-xl p-4 sm:p-5 hover:bg-white/[0.03] transition-colors duration-300"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-[#94a3b8] uppercase tracking-wider font-mono">
          {metric.label}
        </span>
        <div className="flex items-center gap-1">
          <span
            className={`text-[10px] font-mono font-medium ${
              isPositive ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {isPositive ? "↑" : "↓"} {Math.abs(metric.change).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <AnimatedCounter
            value={metric.value}
            prefix={metric.unit || ""}
          />
        </div>
        <Sparkline data={metric.sparklineData} color={isPositive ? "#10b981" : "#ef4444"} />
      </div>
    </motion.div>
  );
}
