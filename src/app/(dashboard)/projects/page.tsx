import { ApplicationShell } from "@/components/layouts/application-shell";
import { PageContainer } from "@/components/layouts/page-container";
import { requireWorkspace } from "@/lib/workspace";
import { getProjects } from "@/lib/queries/project";
import { ProjectsTable } from "@/components/projects/projects-table";

export default async function ProjectsPage() {
  const { user, workspace } = await requireWorkspace();

  const projects = await getProjects(workspace.id);

  return (
    <ApplicationShell
      user={{ name: user.name, email: user.email }}
      workspace={{
        name: workspace.name,
        slug: workspace.slug,
        logo: workspace.logo,
      }}
    >
      <PageContainer className="py-6 lg:py-8">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="space-y-1.5">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Projects
            </h1>

            <p className="text-sm text-muted-foreground">
              Manage your projects, deadlines, budget, and progress.
            </p>
          </div>

          <ProjectsTable
            projects={projects}
            currency={workspace.currency}
            timeZone={workspace.timezone}
          />
        </div>
      </PageContainer>
    </ApplicationShell>
  );
}
