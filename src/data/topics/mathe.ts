import type { ChapterData, TopicData } from "@/types/learning";
import { MATHE_DIFF_TOPIC } from "./mathe/diff";
import { MATHE_EXPLN_TOPIC } from "./mathe/expln";
import { MATHE_GRAPHEN_TOPIC } from "./mathe/graphen";
import { MATHE_INTEGRAL_CHAPTER } from "./mathe/integral/exam";

function wrapSingleLessonChapter(topic: TopicData): ChapterData {
  return {
    id: topic.id,
    trackId: topic.trackId,
    levelId: topic.levelId,
    order: topic.order,
    topicArea: topic.topicArea,
    title: topic.title,
    subtitle: topic.subtitle,
    lessons: [topic],
  };
}

export const ANALYSIS_CHAPTERS: ChapterData[] = [
  wrapSingleLessonChapter(MATHE_DIFF_TOPIC),
  wrapSingleLessonChapter(MATHE_EXPLN_TOPIC),
  MATHE_INTEGRAL_CHAPTER,
  wrapSingleLessonChapter(MATHE_GRAPHEN_TOPIC),
];

export const ANALYSIS_TOPICS: TopicData[] = ANALYSIS_CHAPTERS.flatMap(
  (chapter) => chapter.lessons
);
