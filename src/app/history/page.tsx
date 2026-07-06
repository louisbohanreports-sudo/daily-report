"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar } from "@/components/ui/calendar";
import StatusHeader from "@/components/StatusHeader";
import MetricsRow from "@/components/MetricsRow";
import PulseTimeline from "@/components/PulseTimeline";
import TaskLog from "@/components/TaskLog";
import NotesSection from "@/components/NotesSection";
import TomorrowPreview from "@/components/TomorrowPreview";
import { mockReports, getReportByDate } from "@/lib/mock-data";
import type { DailyReport } from "@/types/report";

export default function HistoryPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const availableDates = useMemo(
    () => new Set(mockReports.map((r) => r.date)),
    []
  );

  const selectedReport: DailyReport | null = useMemo(() => {
    if (!selectedDate) return null;
    const dateStr = selectedDate.toISOString().split("T")[0];
    return getReportByDate(dateStr) || null;
  }, [selectedDate]);

  const todayStr = new Date().toISOString().split("T")[0];

  // Build modifiers for calendar
  const hasReportModifier = (date: Date) =>
    availableDates.has(date.toISOString().split("T")[0]);

  const disabledDays = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return dateStr > todayStr;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-xl font-bold text-[#f1f5f9] font-mono uppercase tracking-wider">
          History
        </h1>
        <p className="text-xs text-[#64748b] mt-1">
          Browse past daily reports
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="glass rounded-xl p-4 sticky top-20">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={disabledDays}
              modifiers={{
                hasReport: hasReportModifier,
              }}
              modifiersStyles={{
                hasReport: {
                  fontWeight: 700,
                  color: "#10b981",
                  position: "relative" as const,
                },
              }}
              className="w-full"
            />
            <div className="mt-3 pt-3 border-t border-white/5">
              <div className="flex items-center gap-2 text-[10px] text-[#64748b] font-mono">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Report available</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Report Content */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            {selectedReport ? (
              <motion.div
                key={selectedReport.date}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <StatusHeader
                  date={selectedReport.date}
                  status={selectedReport.status}
                  summary={selectedReport.summary}
                />
                <MetricsRow metrics={selectedReport.metrics} />
                <PulseTimeline events={selectedReport.events} />
                <TaskLog tasks={selectedReport.tasks} />
                <NotesSection notes={selectedReport.notes} />
                <TomorrowPreview preview={selectedReport.tomorrowPreview} />
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass rounded-xl p-8 text-center"
              >
                <div className="text-3xl mb-3">📅</div>
                <p className="text-sm text-[#94a3b8]">
                  Select a date from the calendar to view a past report.
                </p>
                <p className="text-xs text-[#64748b] mt-1">
                  Green dots indicate days with available reports.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
