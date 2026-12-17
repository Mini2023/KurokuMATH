import { notFound, redirect } from "next/navigation";
import { normalizeTrackId } from "@/data/tracks";

export default async function LegacySubjectRedirectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const trackId = normalizeTrackId(decodeURIComponent(subject));
  if (!trackId) {
    notFound();
  }
  redirect(`/gebiet/${trackId}`);
}
