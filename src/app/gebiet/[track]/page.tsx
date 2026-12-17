import React from "react";
import { notFound } from "next/navigation";
import { normalizeTrackId, normalizeTrackLevelId } from "@/data/tracks";
import { TrackPathView } from "@/components/TrackPathView";

export default async function TrackPage({
  params,
  searchParams,
}: {
  params: Promise<{ track: string }>;
  searchParams: Promise<{ level?: string }>;
}) {
  const { track: rawTrack } = await params;
  const { level: rawLevel } = await searchParams;
  const trackId = normalizeTrackId(decodeURIComponent(rawTrack));

  if (!trackId) {
    notFound();
  }

  const initialLevelId = normalizeTrackLevelId(rawLevel);
  return <TrackPathView trackId={trackId} initialLevelId={initialLevelId} />;
}
