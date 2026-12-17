import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n/server";

export async function generateMetadata() {
  return { title: (await getT()).states.notFound.pageTitle };
}

// app/studio/not-found.tsx only renders for notFound() thrown inside the segment, so every
// studio URL that no other route claims lands here and throws it.
export default function UnknownStudioPage() {
  notFound();
}
