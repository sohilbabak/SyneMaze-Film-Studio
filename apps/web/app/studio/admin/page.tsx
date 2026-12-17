import { notFound } from "next/navigation";
import { AdminHealth } from "@/components/admin-health";
import { currentUser } from "@/lib/auth";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  const [user, t] = await Promise.all([currentUser(), getT()]);
  // The title must not name a page the visitor is not allowed to see.
  return {
    title:
      user?.role === "admin" ? t.admin.pageTitle : t.states.notFound.pageTitle,
  };
}

export default async function AdminPage() {
  const user = await currentUser();
  if (!user || user.role !== "admin") notFound();
  return <AdminHealth />;
}
