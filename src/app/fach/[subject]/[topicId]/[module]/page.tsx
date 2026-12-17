import { notFound, redirect } from "next/navigation";
import { normalizeTrackId } from "@/data/tracks";

export default async function LegacyModuleRedirectPage({
  params,
}: {
  params: Promise<{ subject: string; topicId: string; module: string }>;
}) {
  const { subject, topicId, module } = await params;
  const trackId = normalizeTrackId(decodeURIComponent(subject));
  if (!trackId) {
    notFound();
  }
  redirect(
    `/gebiet/${trackId}/${encodeURIComponent(decodeURIComponent(topicId))}/${encodeURIComponent(decodeURIComponent(module))}`
  );
}
