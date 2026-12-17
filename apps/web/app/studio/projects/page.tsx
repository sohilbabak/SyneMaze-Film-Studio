import { ProjectCards } from "@/components/dashboard";
import { PageTitle } from "@/components/ui/page-title";
import { currentUser } from "@/lib/auth";
import { visibleProjects } from "@/lib/demo-data";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  return { title: (await getT()).home.projects.pageTitle };
}

export default async function ProjectsPage() {
  const [user, messages] = await Promise.all([currentUser(), getT()]);
  if (!user) return null;
  const t = messages.home.projects;
  const reviewer = user.role === "reviewer";
  return (
    <div className="ui-container hm-page">
      <PageTitle
        as="h1"
        title={t.title}
        body={reviewer ? t.reviewerBody : t.body}
      />
      <ProjectCards projects={visibleProjects(user.role)} posters />
    </div>
  );
}
