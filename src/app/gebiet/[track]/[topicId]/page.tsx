import React from "react";
import { notFound, redirect } from "next/navigation";
import { normalizeTrackId } from "@/data/tracks";
import {
  getChapterById,
  getParentChapterForTopic,
  getTopicById,
  isMultiLessonChapter,
} from "@/data/topics";
import { ChapterLessonsView } from "@/components/ChapterLessonsView";
import { TopicModulePathView } from "@/components/TopicModulePathView";

export default async function TrackTopicPage({
  params,
}: {
  params: Promise<{ track: string; topicId: string }>;
}) {
  const { track: rawTrack, topicId: rawTopicId } = await params;

  const trackId = normalizeTrackId(decodeURIComponent(rawTrack));
  const topicId = decodeURIComponent(rawTopicId);

  if (!trackId) {
    notFound();
  }

  // Seamless redirect from legacy single-unit integral id to multi-lesson Integralrechnung chapter
  if (trackId === "analysis" && topicId === "mathe-analysis-hdi") {
    redirect("/gebiet/analysis/mathe-analysis-integral");
  }

  // 1. Check if this route targets a multi-lesson Chapter (e.g. 03 Integralrechnung)
  const chapter = getChapterById(topicId);
  if (chapter && chapter.trackId === trackId && isMultiLessonChapter(chapter)) {
    return <ChapterLessonsView chapter={chapter} />;
  }

  // 2. Otherwise render the 5-Module Path of the selected Topic / Micro-Lesson
  const topic = getTopicById(topicId);
  if (!topic || topic.trackId !== trackId) {
    notFound();
  }

  const parentChapter = getParentChapterForTopic(topic.id);
  const showParentChapter =
    parentChapter && isMultiLessonChapter(parentChapter) ? parentChapter : undefined;

  return <TopicModulePathView topic={topic} chapter={showParentChapter} />;
}
