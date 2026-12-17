import { redirect } from "next/navigation";
import { StudioShell } from "@/components/studio-shell";
import { currentUser } from "@/lib/auth";
import { comments, demoProject, visibleProjects } from "@/lib/demo-data";

export default async function ProtectedStudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  if (!user) redirect("/sign-in");
  // Only what the shell shows: the whole account would carry the password to the browser,
  // and the project list is filtered for the role here, on the server.
  return (
    <StudioShell
      user={{ id: user.id, name: user.name, role: user.role }}
      projects={visibleProjects(user.role).map(({ id, title }) => ({ id, title }))}
      openNotes={comments.length}
      sampleId={demoProject.id}
    >
      {children}
    </StudioShell>
  );
}
