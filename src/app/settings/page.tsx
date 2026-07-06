"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  const [defaultExport, setDefaultExport] = useState("pdf");
  const [metricPeriod, setMetricPeriod] = useState("7d");

  const onDefaultExportChange = (v: string | null) => v && setDefaultExport(v);
  const onMetricPeriodChange = (v: string | null) => v && setMetricPeriod(v);
  const [showTasks, setShowTasks] = useState(true);
  const [showTimeline, setShowTimeline] = useState(true);
  const [showNotes, setShowNotes] = useState(true);
  const [showPreview, setShowPreview] = useState(true);
  const [emailDigest, setEmailDigest] = useState(false);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="text-xl font-bold text-[#f1f5f9] font-mono uppercase tracking-wider">
          Settings
        </h1>
        <p className="text-xs text-[#64748b] mt-1">
          Configure your daily intelligence briefing
        </p>
      </motion.div>

      {/* Report Sections */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="glass rounded-xl p-5 mb-4"
      >
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider mb-4">
          Report Sections
        </h2>
        <div className="space-y-3">
          <ToggleOption
            label="Task Log"
            description="Show the collapsible task list section"
            checked={showTasks}
            onChange={setShowTasks}
          />
          <ToggleOption
            label="Timeline"
            description="Show the day event timeline"
            checked={showTimeline}
            onChange={setShowTimeline}
          />
          <ToggleOption
            label="Notes &amp; Reflections"
            description="Show the end-of-day notes section"
            checked={showNotes}
            onChange={setShowNotes}
          />
          <ToggleOption
            label="Tomorrow's Preview"
            description="Show the next-day preview section"
            checked={showPreview}
            onChange={setShowPreview}
          />
        </div>
      </motion.div>

      {/* Export Settings */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="glass rounded-xl p-5 mb-4"
      >
        <h2 className="text-sm font-semibold text-[#f1f5f9] font-mono uppercase tracking-wider mb-4">
          Export &amp; Notifications
        </h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs text-[#94a3b8] font-mono uppercase tracking-wider">
              Default Export Format
            </Label>
            <Select value={defaultExport} onValueChange={onDefaultExportChange}>
              <SelectTrigger className="w-full bg-white/5 border-white/10 text-[#cbd5e1] text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a24] border-white/10 text-[#cbd5e1]">
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="markdown">Markdown</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="csv">CSV</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs text-[#94a3b8] font-mono uppercase tracking-wider">
              Metric Period
            </Label>
            <Select value={metricPeriod} onValueChange={onMetricPeriodChange}>
              <SelectTrigger className="w-full bg-white/5 border-white/10 text-[#cbd5e1] text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a24] border-white/10 text-[#cbd5e1]">
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="14d">Last 14 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <ToggleOption
            label="Daily Email Digest"
            description="Receive a daily briefing summary via email"
            checked={emailDigest}
            onChange={setEmailDigest}
          />
        </div>
      </motion.div>

      {/* Save */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
        className="flex justify-end"
      >
        <button className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-emerald-400 text-[#0a0a0f] text-sm font-semibold rounded-xl hover:from-emerald-400 hover:to-emerald-300 transition-all duration-200 shadow-lg shadow-emerald-500/20">
          Save Settings
        </button>
      </motion.div>
    </div>
  );
}

function ToggleOption({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer group">
      <div>
        <div className="text-sm text-[#f1f5f9] font-medium">{label}</div>
        <div className="text-[11px] text-[#64748b]">{description}</div>
      </div>
      <div
        className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${
          checked ? "bg-emerald-500" : "bg-white/10"
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 shadow-sm ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </div>
    </label>
  );
}
