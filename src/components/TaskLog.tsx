"use client";

import type { Task } from "@/types/report";
import { motion } from "motion/react";
import LogLine from "./LogLine";

interface TaskLogProps {
  tasks: Task[];
}

export default function TaskLog({ tasks }: TaskLogProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mb-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider">
          Task Log
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
        <span className="text-[10px] font-mono text-[#64748b]">{tasks.length} items</span>
      </div>

      <div className="space-y-2">
        {tasks.map((task, i) => (
          <LogLine key={task.id} task={task} index={i} />
        ))}
      </div>
    </motion.section>
  );
}
