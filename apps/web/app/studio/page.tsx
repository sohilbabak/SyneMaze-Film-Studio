import { Dashboard } from "@/components/dashboard";
import { currentUser } from "@/lib/auth";
import { visibleProjects } from "@/lib/demo-data";
import { formatDay } from "@/lib/i18n";
import { getLocale, getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  return { title: (await getT()).home.pageTitle };
}

export default async function StudioPage() {
  const user = await currentUser();
  if (!user) return null;
  return (
    <Dashboard
      role={user.role}
      name={user.name}
      projects={visibleProjects(user.role)}
      // The time of day for the greeting, so the server's HTML and the client say the same.
      hour={new Date().getHours()}
      // The server's date, so the line is never empty; the client puts its own in.
      today={formatDay(await getLocale(), new Date())}
    />
  );
}
