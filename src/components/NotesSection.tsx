"use client";

import { motion } from "motion/react";

interface NotesSectionProps {
  notes: string;
}

export default function NotesSection({ notes }: NotesSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="mb-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider">
          Notes &amp; Reflections
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent" />
      </div>

      <div className="glass rounded-xl p-5 border-l-2 border-purple-400/30">
        <div className="flex gap-3">
          <div className="w-1.5 rounded-full bg-gradient-to-b from-purple-400 to-transparent flex-shrink-0" />
          <p className="text-sm text-[#cbd5e1] leading-relaxed">{notes}</p>
        </div>
      </div>
    </motion.section>
  );
}
