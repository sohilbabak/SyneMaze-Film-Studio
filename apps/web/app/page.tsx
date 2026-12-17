import { Landing } from "@/components/landing";
import { currentUser } from "@/lib/auth";

export default async function HomePage() {
  // Where the prompt box and format tiles go: sign-in first, unless a session exists. A
  // reviewer cannot start a project, so their brief waits on the studio home instead.
  const user = await currentUser();
  const start = !user
    ? "/sign-in"
    : user.role === "reviewer"
      ? "/studio"
      : "/studio/new";
  return <Landing start={start} />;
}
