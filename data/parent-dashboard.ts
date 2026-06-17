export interface DashboardMetric {
  label: string;
  indicator: string;
}

export const parentDashboardContent = {
  headline:
    "You don't need to sit beside them. You'll still know how they're doing.",
  metrics: [
    { label: "Math", indicator: "↑" },
    { label: "Science", indicator: "↓" },
    { label: "Weekly Progress", indicator: "↑" },
    { label: "Study Streak", indicator: "✓" },
    { label: "Learning Confidence", indicator: "↑" },
  ],
} as const;
