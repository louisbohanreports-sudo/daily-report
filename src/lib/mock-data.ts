import type { DailyReport } from "@/types/report";

function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
const threeDaysAgo = new Date(today);
threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);
const fourDaysAgo = new Date(today);
fourDaysAgo.setDate(fourDaysAgo.getDate() - 4);
const fiveDaysAgo = new Date(today);
fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

export const mockReports: DailyReport[] = [
  {
    date: formatDate(today),
    status: "green",
    summary: "Strong day. All key metrics in the green. Revenue pipeline is healthy.",
    metrics: [
      {
        label: "Leads Generated",
        value: 24,
        change: 12.5,
        sparklineData: [18, 22, 15, 20, 24, 19, 24],
      },
      {
        label: "Tasks Completed",
        value: 14,
        change: 40,
        sparklineData: [8, 10, 12, 9, 11, 10, 14],
      },
      {
        label: "Revenue",
        value: 8470,
        change: 8.3,
        sparklineData: [5200, 6800, 7400, 6100, 7800, 7200, 8470],
        unit: "$",
      },
      {
        label: "Emails Sent",
        value: 42,
        change: -5,
        sparklineData: [38, 44, 40, 36, 42, 39, 42],
      },
    ],
    events: [
      {
        id: "evt-1",
        time: "08:30",
        title: "Team Standup",
        description: "Weekly sync with the engineering team. Reviewed sprint velocity and blockers.",
        type: "meeting",
      },
      {
        id: "evt-2",
        time: "10:15",
        title: "Deployed v2.4.1 to Production",
        description: "Successfully rolled out the new authentication module. Zero downtime. Monitoring dashboards look clean.",
        type: "achievement",
      },
      {
        id: "evt-3",
        time: "11:45",
        title: "Client Call — Acme Corp",
        description: "Demoed the new analytics dashboard. Client was very receptive. Expected to close next week.",
        type: "meeting",
      },
      {
        id: "evt-4",
        time: "14:00",
        title: "Database Migration (Read Replica)",
        description: "Provisioned read replica in us-west-2. Reduced primary DB load by ~35%.",
        type: "task",
      },
      {
        id: "evt-5",
        time: "15:30",
        title: "Vulnerability Scan Cleared",
        description: "Weekly OWASP scan completed. No critical findings. Two low-severity items filed.",
        type: "alert",
      },
      {
        id: "evt-6",
        time: "17:00",
        title: "Code Review — 4 PRs Merged",
        description: "Reviewed and merged pull requests from the team. All passing CI/CD checks.",
        type: "task",
      },
    ],
    tasks: [
      {
        id: "task-1",
        title: "Update onboarding flow copy",
        status: "done",
        priority: "medium",
        detail: "Revised the welcome emails and in-app tooltips to match the new brand voice. Copy approved by marketing.",
        tags: ["ux", "copywriting"],
      },
      {
        id: "task-2",
        title: "Fix pagination bug on /reports",
        status: "done",
        priority: "high",
        detail: "The page query parameter was resetting on filter change. Fixed by persisting page state in URL search params.",
        tags: ["bug", "frontend"],
      },
      {
        id: "task-3",
        title: "Prepare quarterly board deck",
        status: "in-progress",
        priority: "high",
        detail: "Compiling revenue charts, user growth metrics, and roadmap highlights. Draft due Friday.",
        tags: ["presentation"],
      },
      {
        id: "task-4",
        title: "Review partnership agreement draft",
        status: "pending",
        priority: "medium",
        detail: "Legal sent over the SOW for the DataSync partnership. Needs review by COB Wednesday.",
        tags: ["legal"],
      },
      {
        id: "task-5",
        title: "Migrate legacy analytics endpoints",
        status: "done",
        priority: "low",
        detail: "Deprecated /v1/analytics/* routes. All traffic now goes through /v2. No errors observed.",
        tags: ["backend", "cleanup"],
      },
    ],
    notes:
      "The new analytics integration with Stripe is generating better pipeline visibility. Consider adding a monthly retrospective section to the report. The team mentioned they'd like more granular task tracking per project.",
    tomorrowPreview: {
      events: 5,
      topItem: "Quarterly review presentation with the exec team at 10:00 AM",
    },
  },
  {
    date: formatDate(yesterday),
    status: "amber",
    summary: "Mixed signals. Leads are up but email engagement dipped. Several meetings delayed.",
    metrics: [
      {
        label: "Leads Generated",
        value: 19,
        change: 5.6,
        sparklineData: [15, 18, 14, 20, 17, 16, 19],
      },
      {
        label: "Tasks Completed",
        value: 10,
        change: 11.1,
        sparklineData: [7, 9, 8, 11, 10, 9, 10],
      },
      {
        label: "Revenue",
        value: 6100,
        change: -12.3,
        sparklineData: [5800, 6200, 5500, 6700, 6400, 5900, 6100],
        unit: "$",
      },
      {
        label: "Emails Sent",
        value: 36,
        change: -10,
        sparklineData: [40, 38, 35, 42, 37, 34, 36],
      },
    ],
    events: [
      {
        id: "evt-y1",
        time: "09:00",
        title: "Sprint Planning",
        description: "Planned the upcoming sprint. Velocity looks stable at 32 points.",
        type: "meeting",
      },
      {
        id: "evt-y2",
        time: "11:00",
        title: "Infrastructure Alert — CPU Spike",
        description: "Brief CPU spike on the API servers due to a DDoS attempt. Mitigated by Cloudflare WAF within 4 minutes.",
        type: "alert",
      },
      {
        id: "evt-y3",
        time: "13:30",
        title: "Product Review — Q3 Features",
        description: "Reviewed the feature backlog for Q3. Prioritized the reporting overhaul and mobile beta.",
        type: "meeting",
      },
      {
        id: "evt-y4",
        time: "16:00",
        title: "Client Onboarding — 2 New Accounts",
        description: "Onboarded two new enterprise accounts. Both are mid-size SaaS companies. Expected ARR: $120K.",
        type: "achievement",
      },
    ],
    tasks: [
      {
        id: "task-y1",
        title: "Update API rate limit documentation",
        status: "done",
        priority: "low",
        detail: "Updated the developer docs to reflect new rate limits (1000 req/min for paid tier).",
        tags: ["docs"],
      },
      {
        id: "task-y2",
        title: "Investigate slow query on dashboard",
        status: "in-progress",
        priority: "high",
        detail: "The main dashboard query was timing out for accounts with >50K rows. Adding composite indexes.",
        tags: ["backend", "performance"],
      },
      {
        id: "task-y3",
        title: "Draft blog post — 'What we learned from our outage'",
        status: "pending",
        priority: "medium",
        detail: "Engineering team wants to publish a transparent post-mortem. Needs marketing approval.",
        tags: ["writing"],
      },
    ],
    notes:
      "The CPU spike was unsettling but the team responded well. Need to investigate if automated scaling policies need adjustment. The two new enterprise accounts are promising — maybe time to hire a dedicated account manager.",
    tomorrowPreview: {
      events: 4,
      topItem: "Team standup at 08:30, followed by client demo prep",
    },
  },
  {
    date: formatDate(twoDaysAgo),
    status: "green",
    summary: "Exceptional day. Revenue record broken. All deployment pipelines green.",
    metrics: [
      {
        label: "Leads Generated",
        value: 28,
        change: 21.7,
        sparklineData: [20, 22, 18, 24, 21, 25, 28],
      },
      {
        label: "Tasks Completed",
        value: 16,
        change: 33.3,
        sparklineData: [11, 13, 10, 14, 12, 15, 16],
      },
      {
        label: "Revenue",
        value: 12400,
        change: 29.2,
        sparklineData: [8200, 9100, 7800, 10300, 9500, 11000, 12400],
        unit: "$",
      },
      {
        label: "Emails Sent",
        value: 48,
        change: 14.3,
        sparklineData: [40, 42, 38, 44, 41, 46, 48],
      },
    ],
    events: [
      {
        id: "evt-t1",
        time: "07:45",
        title: "Deploy Monitoring Stack Update",
        description: "Updated Prometheus alerting rules. New dashboards for latency and error budget tracking.",
        type: "task",
      },
      {
        id: "evt-t2",
        time: "09:30",
        title: "All-Hands Meeting",
        description: "Quarterly all-hands. Revenue growth highlighted. New product direction announced.",
        type: "meeting",
      },
      {
        id: "evt-t3",
        time: "11:00",
        title: "Record Revenue Day",
        description: "Three enterprise deals closed: TechFlow ($5K/mo), DataBridge ($8K/mo), CloudSync ($3.5K/mo).",
        type: "achievement",
      },
      {
        id: "evt-t4",
        time: "14:30",
        title: "Security Audit — SOC 2 Prep",
        description: "Completed initial scope review for SOC 2 compliance. Engaged external auditor.",
        type: "task",
      },
    ],
    tasks: [
      {
        id: "task-t1",
        title: "Finalize SOC 2 evidence collection doc",
        status: "done",
        priority: "high",
        detail: "Created master spreadsheet of all control evidence required. Assigned owners to each control.",
        tags: ["compliance"],
      },
      {
        id: "task-t2",
        title: "Set up CI/CD for mobile app",
        status: "done",
        priority: "medium",
        detail: "Configured GitHub Actions for the Flutter mobile app. Build, test, deploy pipeline working.",
        tags: ["devops"],
      },
      {
        id: "task-t3",
        title: "Draft hiring req — Senior Backend Engineer",
        status: "in-progress",
        priority: "medium",
        detail: "Working with HR on the job description. Focus on Go, Postgres, and distributed systems experience.",
        tags: ["hiring"],
      },
      {
        id: "task-t4",
        title: "Review vendor security questionnaires",
        status: "pending",
        priority: "low",
        detail: "Three vendor security reviews queued. Average turnaround is 2-3 business days.",
        tags: ["security"],
      },
    ],
    notes:
      "Record revenue day! The three enterprise deals closed in quick succession. The all-hands was energizing. Need to make sure we don't lose momentum — capacity planning for onboarding is critical.",
    tomorrowPreview: {
      events: 3,
      topItem: "SOC 2 auditor kickoff call at 1:00 PM",
    },
  },
  {
    date: formatDate(threeDaysAgo),
    status: "red",
    summary: "Tough day. Production incident and a major client escalation. Recovery plan activated.",
    metrics: [
      {
        label: "Leads Generated",
        value: 12,
        change: -33.3,
        sparklineData: [18, 15, 20, 14, 16, 13, 12],
      },
      {
        label: "Tasks Completed",
        value: 6,
        change: -40,
        sparklineData: [10, 8, 12, 7, 9, 8, 6],
      },
      {
        label: "Revenue",
        value: 4800,
        change: -21.3,
        sparklineData: [6100, 5500, 6800, 5100, 6000, 5300, 4800],
        unit: "$",
      },
      {
        label: "Emails Sent",
        value: 28,
        change: -30,
        sparklineData: [35, 32, 38, 30, 34, 29, 28],
      },
    ],
    events: [
      {
        id: "evt-th1",
        time: "06:30",
        title: "🚨 Production Incident — API Gateway Down",
        description:
          "At 06:12 UTC, all API requests started returning 503s. Root cause: expired TLS certificate on the primary gateway. Restored by 06:48. Full post-mortem in progress.",
        type: "alert",
      },
      {
        id: "evt-th2",
        time: "09:00",
        title: "Client Escalation — MegaCorp",
        description:
          "MegaCorp CEO escalated regarding the outage. Personally called. Promised SLA credits and a dedicated support rep. Damage control underway.",
        type: "alert",
      },
      {
        id: "evt-th3",
        time: "11:30",
        title: "Emergency Engineering Sync",
        description:
          "Root cause analysis meeting. TLS cert auto-renewal script had a silent failure. Fix: better monitoring on cert expiration.",
        type: "meeting",
      },
      {
        id: "evt-th4",
        time: "15:00",
        title: "Incident Retrospective Started",
        description: "Began formal incident report. Expected completion: tomorrow EOD.",
        type: "task",
      },
    ],
    tasks: [
      {
        id: "task-th1",
        title: "Restore API Gateway",
        status: "done",
        priority: "high",
        detail: "Manually renewed the TLS cert and restarted the gateway service. Monitoring shows normal traffic.",
        tags: ["incident", "devops"],
      },
      {
        id: "task-th2",
        title: "Write incident post-mortem",
        status: "in-progress",
        priority: "high",
        detail: "Drafting the RCA document. Key findings: cert auto-renewal failure, lack of monitoring, no runbook.",
        tags: ["incident", "docs"],
      },
      {
        id: "task-th3",
        title: "Compensate MegaCorp with SLA credits",
        status: "pending",
        priority: "high",
        detail: "Legal approved a 10% credit on next invoice. Need to coordinate with finance team.",
        tags: ["client", "legal"],
      },
      {
        id: "task-th4",
        title: "Fix TLS cert auto-renewal monitoring",
        status: "pending",
        priority: "medium",
        detail: "Add Prometheus alert for cert expiration <30 days. Add daily cert health check cron job.",
        tags: ["devops", "monitoring"],
      },
    ],
    notes:
      "Rough day. The TLS cert failure cascaded into a major incident. We need automated cert monitoring yesterday. MegaCorp escalation took hours of damage control. Silver lining: the team handled the pressure well and restored service quickly. Prioritize post-mortem and monitoring improvements.",
    tomorrowPreview: {
      events: 6,
      topItem: "Client recovery call with MegaCorp at 09:00 AM",
    },
  },
  {
    date: formatDate(fourDaysAgo),
    status: "amber",
    summary: "Recovery mode. Most systems stable, but client trust rebuilding will take time.",
    metrics: [
      {
        label: "Leads Generated",
        value: 16,
        change: -11.1,
        sparklineData: [20, 17, 22, 15, 18, 14, 16],
      },
      {
        label: "Tasks Completed",
        value: 9,
        change: 50,
        sparklineData: [6, 5, 8, 7, 6, 8, 9],
      },
      {
        label: "Revenue",
        value: 5600,
        change: 16.7,
        sparklineData: [5000, 5200, 4800, 5800, 5100, 5400, 5600],
        unit: "$",
      },
      {
        label: "Emails Sent",
        value: 32,
        change: 14.3,
        sparklineData: [30, 28, 34, 29, 33, 31, 32],
      },
    ],
    events: [
      {
        id: "evt-f1",
        time: "08:00",
        title: "MegaCorp Recovery Call",
        description:
          "Reassured the MegaCorp CTO about the incident. Shared the preliminary RCA. They appreciated the transparency.",
        type: "meeting",
      },
      {
        id: "evt-f2",
        time: "10:30",
        title: "Deploy Monitoring Improvements",
        description:
          "Deployed TLS cert monitoring (Prometheus + PagerDuty). Also added cert expiration dashboard.",
        type: "task",
      },
      {
        id: "evt-f3",
        time: "13:00",
        title: "Team Retrospective",
        description:
          "Retro on the incident response. Positive feedback on communication speed. Action items: runbooks for all critical services.",
        type: "meeting",
      },
    ],
    tasks: [
      {
        id: "task-f1",
        title: "Deploy cert monitoring solution",
        status: "done",
        priority: "high",
        detail: "Implemented Prometheus blackbox exporter with cert expiry checks. PagerDuty integration tested.",
        tags: ["devops", "monitoring"],
      },
      {
        id: "task-f2",
        title: "Create critical service runbooks",
        status: "in-progress",
        priority: "high",
        detail: "Starting with API gateway, auth service, and database failover runbooks. Template approved.",
        tags: ["docs", "ops"],
      },
      {
        id: "task-f3",
        title: "Draft client communication template",
        status: "done",
        priority: "medium",
        detail: "Created a standardized client escalation communication template for future incidents.",
        tags: ["operations"],
      },
    ],
    notes:
      "Day after the incident. Progress is being made — cert monitoring is deployed, runbooks started, and client call went better than expected. Need to maintain momentum on the operational improvements. Team morale is recovering.",
    tomorrowPreview: {
      events: 4,
      topItem: "Continue runbook creation for critical services",
    },
  },
  {
    date: formatDate(fiveDaysAgo),
    status: "green",
    summary: "Solid day. Operations team shipped the monitoring overhaul. Pipeline filling up.",
    metrics: [
      {
        label: "Leads Generated",
        value: 22,
        change: 10,
        sparklineData: [18, 20, 16, 22, 19, 21, 22],
      },
      {
        label: "Tasks Completed",
        value: 13,
        change: 18.2,
        sparklineData: [9, 11, 10, 12, 11, 13, 13],
      },
      {
        label: "Revenue",
        value: 7200,
        change: 9.1,
        sparklineData: [6000, 6500, 5800, 7000, 6600, 7100, 7200],
        unit: "$",
      },
      {
        label: "Emails Sent",
        value: 39,
        change: 8.3,
        sparklineData: [36, 35, 38, 34, 40, 37, 39],
      },
    ],
    events: [
      {
        id: "evt-fi1",
        time: "09:00",
        title: "Monitoring Overhaul Sprint Start",
        description:
          "Kicked off the monitoring improvement sprint. 3-week timeline. Key deliverables: dashboards, alerting, runbooks.",
        type: "task",
      },
      {
        id: "evt-fi2",
        time: "11:00",
        title: "New Lead — GlobalTech Inc",
        description:
          "Inbound lead from GlobalTech. They need an enterprise solution for 5000+ users. Initial call scheduled.",
        type: "achievement",
      },
      {
        id: "evt-fi3",
        time: "14:00",
        title: "Architecture Review — Data Pipeline",
        description:
          "Reviewed the proposed real-time data pipeline architecture. Approved with minor revisions to the streaming layer.",
        type: "meeting",
      },
    ],
    tasks: [
      {
        id: "task-fi1",
        title: "Define monitoring sprint backlog",
        status: "done",
        priority: "high",
        detail: "Prioritized 15 items: dashboards (5), alerting rules (6), runbooks (4). Ready for sprint.",
        tags: ["planning"],
      },
      {
        id: "task-fi2",
        title: "Configure log aggregation for new services",
        status: "done",
        priority: "medium",
        detail: "Added log shipping configs for the auth and payment services. All logs flowing to Loki.",
        tags: ["devops", "monitoring"],
      },
      {
        id: "task-fi3",
        title: "Research real-time data streaming options",
        status: "in-progress",
        priority: "medium",
        detail: "Evaluating Kafka vs Redpanda vs Pulsar for the new data pipeline. Initial benchmarks done.",
        tags: ["research"],
      },
      {
        id: "task-fi4",
        title: "Update client onboarding documentation",
        status: "pending",
        priority: "low",
        detail: "New enterprise clients need updated onboarding docs. Include SSO setup and API key generation.",
        tags: ["docs"],
      },
    ],
    notes:
      "Strong day across the board. The monitoring sprint kicked off with good energy. GlobalTech inbound is promising — could be our biggest deal yet. Architecture review went smoothly. Considering a decision on streaming platform by end of week.",
    tomorrowPreview: {
      events: 5,
      topItem: "GlobalTech discovery call at 11:00 AM",
    },
  },
];

export function getReportByDate(date: string): DailyReport | undefined {
  return mockReports.find((r) => r.date === date);
}

export function getAllReportDates(): string[] {
  return mockReports.map((r) => r.date);
}

export function getTodayReport(): DailyReport {
  return mockReports[0];
}
