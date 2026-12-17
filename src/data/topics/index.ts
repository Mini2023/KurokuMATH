import { ANALYSIS_CHAPTERS, ANALYSIS_TOPICS } from "./mathe";
import type { ChapterData, ModuleType, TopicData, TrackId } from "@/types/learning";

export const CHAPTERS_BY_TRACK: Record<TrackId, ChapterData[]> = {
  grundlagen: [],
  analysis: ANALYSIS_CHAPTERS,
  "lineare-algebra": [],
  stochastik: [],
  "angewandte-quanten": [],
};

export const ALL_CHAPTERS: ChapterData[] = [...ANALYSIS_CHAPTERS];

export const TOPICS_BY_TRACK: Record<TrackId, TopicData[]> = {
  grundlagen: [],
  analysis: ANALYSIS_TOPICS,
  "lineare-algebra": [],
  stochastik: [],
  "angewandte-quanten": [],
};

export const ALL_TOPICS: TopicData[] = [...ANALYSIS_TOPICS];

export const MODULE_ORDER: ModuleType[] = ["vn", "quiz", "calc", "bughunt", "drill"];

export interface ModuleDescriptor {
  type: ModuleType;
  title: string;
  shortTag: string;
  subtitle: string;
  affectionHint: string;
}

export const MODULE_DESCRIPTORS: Record<ModuleType, ModuleDescriptor> = {
  vn: {
    type: "vn",
    title: "Hauptstunde",
    shortTag: "Main Story",
    subtitle: "Interaktive Story-Session an der Akademie-Tafel",
    affectionHint: "+25 ♥",
  },
  quiz: {
    type: "quiz",
    title: "Blitz-Abfrage",
    shortTag: "Quiz",
    subtitle: "Zeig kurz, ob du’s wirklich verstanden hast.",
    affectionHint: "+25 ♥",
  },
  calc: {
    type: "calc",
    title: "Tafel-Herausforderung",
    shortTag: "Rechnen",
    subtitle: "Rechne selbst nach – ohne Ausreden.",
    affectionHint: "+25 ♥",
  },
  bughunt: {
    type: "bughunt",
    title: "Korrektur-Auftrag",
    shortTag: "Fehlerjagd",
    subtitle: "Spür den versteckten Patzer in meiner Rechnung auf.",
    affectionHint: "+25 ♥",
  },
  drill: {
    type: "drill",
    title: "60s-Reflex-Sprint",
    shortTag: "Speed-Drill",
    subtitle: "Wie viele schaffst du, bevor der Timer abläuft?",
    affectionHint: "+25 ♥",
  },
};

export function getTopicsForTrack(trackId: TrackId): TopicData[] {
  return TOPICS_BY_TRACK[trackId] ?? [];
}

export function getTopicById(topicId: string): TopicData | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getChaptersForTrack(trackId: TrackId): ChapterData[] {
  return CHAPTERS_BY_TRACK[trackId] ?? [];
}

export function getChapterById(chapterId: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.id === chapterId);
}

export function getParentChapterForTopic(topicId: string): ChapterData | undefined {
  return ALL_CHAPTERS.find((c) => c.lessons.some((l) => l.id === topicId));
}

export function isMultiLessonChapter(chapter: ChapterData): boolean {
  return chapter.lessons.length > 1 || Boolean(chapter.finalExam);
}

export function isValidModuleType(raw: string): raw is ModuleType {
  return MODULE_ORDER.includes(raw as ModuleType);
}
