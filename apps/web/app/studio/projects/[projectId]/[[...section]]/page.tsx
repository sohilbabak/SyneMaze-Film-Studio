import type { Metadata } from "next";
import { Workspace } from "@/components/workspace/workspace";
import { currentUser } from "@/lib/auth";
import { demoProject, projectList } from "@/lib/demo-data";
import { workspaceData } from "@/lib/demo-server";
import { getT } from "@/lib/i18n/server";
import { notFound } from "next/navigation";

type Params = Promise<{ projectId: string; section?: string[] }>;

// The one access rule for this route, used by the page and by its title. `project` is set
// only when the signed-in user may open it: reviewers see the shared sample project alone.
async function openProject(projectId: string) {
  const user = await currentUser();
  const project = projectList.find((item) => item.id === projectId);
  const allowed =
    !!user &&
    !!project &&
    !(user.role === "reviewer" && projectId !== demoProject.id);
  return { user, project: allowed ? project : undefined };
}

// A title never names a project the user may not open: the page answers 404 then.
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { projectId, section } = await params;
  const [{ project }, t] = await Promise.all([openProject(projectId), getT()]);
  if (!project) return { title: t.states.notFound.pageTitle };
  const tabs = t.workspace.tabs;
  const id = section?.[0] ?? "overview";
  // Unknown sections open the overview, so they are titled as one.
  const label = Object.hasOwn(tabs, id)
    ? tabs[id as keyof typeof tabs]
    : tabs.overview;
  return { title: t.workspace.metaTitle(label, project.title) };
}

export default async function ProjectWorkspacePage({
  params,
}: {
  params: Params;
}) {
  const { projectId, section } = await params;
  const { user, project } = await openProject(projectId);
  if (!user) return null;
  if (!project) notFound();
  return (
    <Workspace
      project={project}
      section={section?.[0] ?? "overview"}
      role={user.role}
      data={workspaceData}
    />
  );
}
