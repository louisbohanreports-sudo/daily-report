"use client";

import { motion } from "motion/react";
import type { TimelineEvent } from "@/types/report";

interface PulseTimelineProps {
  events: TimelineEvent[];
}

const eventStyles: Record<
  string,
  { dotColor: string; borderColor: string; label: string }
> = {
  achievement: {
    dotColor: "bg-emerald-400",
    borderColor: "border-emerald-400/30",
    label: "Achievement",
  },
  meeting: {
    dotColor: "bg-cyan-400",
    borderColor: "border-cyan-400/30",
    label: "Meeting",
  },
  task: {
    dotColor: "bg-blue-400",
    borderColor: "border-blue-400/30",
    label: "Task",
  },
  alert: {
    dotColor: "bg-amber-400",
    borderColor: "border-amber-400/30",
    label: "Alert",
  },
  note: {
    dotColor: "bg-purple-400",
    borderColor: "border-purple-400/30",
    label: "Note",
  },
};

export default function PulseTimeline({ events }: PulseTimelineProps) {
  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider">
          Timeline
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />

        <div className="space-y-4">
          {events.map((event, i) => {
            const style = eventStyles[event.type] || eventStyles.task;
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="relative pl-14"
              >
                {/* Time */}
                <div className="absolute left-0 top-0 w-10 text-right">
                  <span className="text-[10px] font-mono font-medium text-[#64748b]">
                    {event.time}
                  </span>
                </div>

                {/* Dot */}
                <div className="absolute left-[17px] top-1.5">
                  <div
                    className={`w-3 h-3 rounded-full ${style.dotColor} shadow-lg`}
                    style={{
                      boxShadow: `0 0 6px rgba(255,255,255,0.2)`,
                    }}
                  />
                </div>

                {/* Card */}
                <div
                  className={`glass rounded-xl px-4 py-3 border-l-2 ${style.borderColor}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-sm font-semibold text-[#f1f5f9]">
                      {event.title}
                    </h3>
                    <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 text-[#64748b] flex-shrink-0">
                      {style.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#94a3b8] leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
