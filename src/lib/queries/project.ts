import "server-only";
import { prisma } from "@/lib/db/prisma";

/**
 * Returns Projects belonging to a specific workspace.
 */
export async function getProjects(workspaceId: string) {
  const projects = await prisma.project.findMany({
    where: { workspaceId },
    select: {
      id: true,
      name: true,
      progress: true,
      startDate: true,
      status: true,
      deadline: true,
      clientId: true,
      budget: true,
      client: {
        select: {
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return projects.map((project) => ({
    ...project,
    budget: project.budget === null ? null : project.budget.toNumber(),
  }));
}

export type ProjectRecord = Awaited<ReturnType<typeof getProjects>>[number];
