export type ReportStatus = "green" | "amber" | "red";

export interface Metric {
  label: string;
  value: number;
  change: number; // percentage change
  sparklineData: number[]; // last 7 data points
  unit?: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  type: "task" | "meeting" | "note" | "alert" | "achievement";
}

export interface Task {
  id: string;
  title: string;
  status: "done" | "in-progress" | "pending" | "cancelled";
  priority: "low" | "medium" | "high";
  detail: string;
  tags?: string[];
}

export interface TomorrowPreview {
  events: number;
  topItem: string;
}

export interface DailyReport {
  date: string; // ISO date string
  status: ReportStatus;
  summary: string;
  metrics: Metric[];
  events: TimelineEvent[];
  tasks: Task[];
  notes: string;
  tomorrowPreview: TomorrowPreview;
}
