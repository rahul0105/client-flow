import type { ProjectRecord } from "@/lib/queries/project";
export const PROJECT_STATUS_LABELS: Record<ProjectRecord["status"], string> = {
  PLANNING: "Planning",
  IN_PROGRESS: "In Progress",
  REVIEW: "Review",
  COMPLETED: "Completed",
  ON_HOLD: "On Hold",
  CANCELLED: "Cancelled",
};

export const PROJECT_STATUS_STYLES: Record<ProjectRecord["status"], string> = {
  PLANNING: "bg-slate-500/10 text-slate-700 dark:text-slate-300",
  IN_PROGRESS: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  REVIEW: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  COMPLETED: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  ON_HOLD: "bg-muted text-muted-foreground",
  CANCELLED: "bg-red-500/10 text-red-700 dark:text-red-400",
};
