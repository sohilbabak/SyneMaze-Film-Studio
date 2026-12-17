import { notFound } from "next/navigation";
import { NewProjectWizard } from "@/components/new-project-wizard";
import { currentUser } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const [user, t] = await Promise.all([currentUser(), getT()]);
  // The title must not name a page the visitor is not allowed to see.
  return {
    title:
      user?.role === "reviewer"
        ? t.states.notFound.pageTitle
        : t.wizard.pageTitle,
  };
}

export default async function NewProjectPage() {
  const user = await currentUser();
  if (!user) return null;
  // A reviewer comments and approves; only a creator or an admin starts a production.
  if (user.role === "reviewer") notFound();
  return <NewProjectWizard />;
}
