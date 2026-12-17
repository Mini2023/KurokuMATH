import React from "react";
import { notFound } from "next/navigation";
import { normalizeTrackId } from "@/data/tracks";
import { getChapterById, getTopicById, isValidModuleType } from "@/data/topics";
import { BugHuntMode } from "@/components/modules/BugHuntMode";
import { CalcMode } from "@/components/modules/CalcMode";
import { ChapterExamMode } from "@/components/modules/ChapterExamMode";
import { QuizMode } from "@/components/modules/QuizMode";
import { SpeedDrillMode } from "@/components/modules/SpeedDrillMode";
import { VisualNovelMode } from "@/components/modules/VisualNovelMode";

export default async function TrackTopicModulePage({
  params,
}: {
  params: Promise<{ track: string; topicId: string; module: string }>;
}) {
  const { track: rawTrack, topicId: rawTopicId, module: rawModule } = await params;

  const trackId = normalizeTrackId(decodeURIComponent(rawTrack));
  const topicId = decodeURIComponent(rawTopicId);
  const mod = decodeURIComponent(rawModule).toLowerCase();

  if (!trackId) {
    notFound();
  }

  // Mixed Final Exam route (/gebiet/[track]/[chapterId]/abschlusstest)
  if (mod === "abschlusstest" || mod === "exam") {
    const chapter = getChapterById(topicId);
    if (!chapter || chapter.trackId !== trackId || !chapter.finalExam) {
      notFound();
    }
    return <ChapterExamMode chapter={chapter} />;
  }

  if (!isValidModuleType(mod)) {
    notFound();
  }

  const topic = getTopicById(topicId);
  if (!topic || topic.trackId !== trackId) {
    notFound();
  }

  switch (mod) {
    case "vn":
      return <VisualNovelMode topic={topic} />;
    case "quiz":
      return <QuizMode topic={topic} />;
    case "calc":
      return <CalcMode topic={topic} />;
    case "bughunt":
      return <BugHuntMode topic={topic} />;
    case "drill":
      return <SpeedDrillMode topic={topic} />;
  }
}
