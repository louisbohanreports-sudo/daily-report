"use client";

import { getTodayReport } from "@/lib/mock-data";
import StatusHeader from "@/components/StatusHeader";
import MetricsRow from "@/components/MetricsRow";
import PulseTimeline from "@/components/PulseTimeline";
import TaskLog from "@/components/TaskLog";
import NotesSection from "@/components/NotesSection";
import TomorrowPreview from "@/components/TomorrowPreview";

export default function TodayReport() {
  const report = getTodayReport();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <StatusHeader
        date={report.date}
        status={report.status}
        summary={report.summary}
      />

      <MetricsRow metrics={report.metrics} />
      <PulseTimeline events={report.events} />
      <TaskLog tasks={report.tasks} />
      <NotesSection notes={report.notes} />
      <TomorrowPreview preview={report.tomorrowPreview} />
    </div>
  );
}
