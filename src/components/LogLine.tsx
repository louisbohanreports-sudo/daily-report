"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { Task } from "@/types/report";

interface LogLineProps {
  task: Task;
  index: number;
}

const statusColors: Record<string, string> = {
  done: "bg-emerald-400/20 text-emerald-400 border-emerald-400/20",
  "in-progress": "bg-cyan-400/20 text-cyan-400 border-cyan-400/20",
  pending: "bg-amber-400/20 text-amber-400 border-amber-400/20",
  cancelled: "bg-red-400/20 text-red-400 border-red-400/20",
};

const priorityDots: Record<string, string> = {
  high: "bg-red-400",
  medium: "bg-amber-400",
  low: "bg-blue-400",
};

export default function LogLine({ task, index }: LogLineProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="glass rounded-xl overflow-hidden hover:bg-white/[0.03] transition-colors duration-200"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 text-left"
      >
        {/* Priority dot */}
        <div className={`w-2 h-2 rounded-full ${priorityDots[task.priority]} flex-shrink-0`} />

        {/* Title */}
        <span className="flex-1 text-sm font-medium text-[#f1f5f9] truncate">
          {task.title}
        </span>

        {/* Status badge */}
        <span
          className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border ${
            statusColors[task.status]
          } flex-shrink-0`}
        >
          {task.status}
        </span>

        {/* Expand icon */}
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[#64748b] text-xs flex-shrink-0"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 pt-0 border-t border-white/5">
              <div className="mt-2 text-xs text-[#94a3b8] leading-relaxed">
                {task.detail}
              </div>
              {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {task.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-[#64748b]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
