import { type ProjectRecord } from "@/lib/queries/project";

import { FolderKanban } from "lucide-react";
import {
  PROJECT_STATUS_LABELS,
  PROJECT_STATUS_STYLES,
} from "@/components/projects/projects-status";
import { formatCurrency } from "@/lib/utils/dashboard-formatters";

type ProjectsTableProps = {
  projects: ProjectRecord[];
  currency: string;
  timeZone: string;
};

function formatDate(date: Date | null, timeZone: string) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone,
  }).format(new Date(date));
}

export function ProjectsTable({
  projects,
  currency,
  timeZone,
}: ProjectsTableProps) {
  if (projects.length === 0) {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-10 text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <FolderKanban className="size-6" />
        </div>

        <h2 className="text-base font-semibold text-foreground">
          No projects yet
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          Create your first project to start tracking work, tasks and deadlines.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b border-border bg-muted/30">
            <tr className="text-xs font-medium text-muted-foreground">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Progress</th>
              <th className="px-4 py-3">Start Date</th>
              <th className="px-4 py-3">Deadline</th>
              <th className="px-4 py-3">Budget</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((project) => (
              <tr
                key={project.id}
                className="transition-colors hover:bg-muted/20"
              >
                <td className="px-4 py-3 text-muted-foreground">
                  {project.name}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {project.client.name}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  <span
                    className={`inline-flex rounded-full px-2 py-1 font-medium text-xs ${PROJECT_STATUS_STYLES[project.status]}`}
                  >
                    {PROJECT_STATUS_LABELS[project.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {project.progress}%
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDate(project.startDate, timeZone)}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {formatDate(project.deadline, timeZone)}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {project.budget === null
                    ? "—"
                    : formatCurrency(project.budget, currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tablet and Mobile Cards */}
      <div className="grid gap-3 p-3 lg:hidden">
        {projects.map((project) => (
          <div
            key={project.id}
            className="rounded-lg border border-border bg-background p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {project.name}
                </p>

                <p className="truncate text-xs font-medium text-foreground">
                  {project.client.name}
                </p>
              </div>
              <span
                className={`inline-flex rounded-full px-2 py-1 font-medium shrink-0 text-xs ${PROJECT_STATUS_STYLES[project.status]}`}
              >
                {PROJECT_STATUS_LABELS[project.status]}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              Progress : {project.progress} %
            </div>

            <div className="mt-3 flex justify-between border-t border-border pt-3 text-xs text-muted-foreground">
              <p>Due {formatDate(project.deadline, timeZone)}</p>
              <p>
                {project.budget === null
                  ? "—"
                  : formatCurrency(project.budget, currency)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
