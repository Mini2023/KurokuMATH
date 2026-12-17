import { notFound, redirect } from "next/navigation";
import { normalizeTrackId } from "@/data/tracks";

export default async function LegacyTopicRedirectPage({
  params,
}: {
  params: Promise<{ subject: string; topicId: string }>;
}) {
  const { subject, topicId } = await params;
  const trackId = normalizeTrackId(decodeURIComponent(subject));
  if (!trackId) {
    notFound();
  }
  redirect(`/gebiet/${trackId}/${encodeURIComponent(decodeURIComponent(topicId))}`);
}
