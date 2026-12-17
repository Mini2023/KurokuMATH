import type { StoryGraph } from "./story";

/** 5 pure-math top-level tracks in KurokuMATH */
export type TrackId =
  | "grundlagen"
  | "analysis"
  | "lineare-algebra"
  | "stochastik"
  | "angewandte-quanten";

/** Optional difficulty/depth level within a track (null for Grundlagen) */
export type TrackLevelId = "fortgeschritten" | "vertiefung" | "advanced";

/** User's initial self-assessment from the 15-second onboarding */
export type OnboardingLevelChoice = "grundlagen" | "fortgeschritten" | "vertiefung";

/** 5 freely selectable math tutors (Modell A+) */
export type TutorId = "sora" | "kuroha" | "midori" | "akane" | "haruka";

/** 4 core base sprites guaranteed on disk */
export type BaseTutorEmotion = "neutral" | "thinking" | "strict" | "happy";

/** 5 extended ComfyUI emotion slots with automatic zero-404 fallback */
export type ExtendedTutorEmotion = "smug" | "blush" | "explaining" | "surprised" | "sigh";

/** 9-state tutor emotion union */
export type TutorEmotion = BaseTutorEmotion | ExtendedTutorEmotion;

/** Dynamic camera & pose placement for the free-standing tutor inside <ClassroomStage /> */
export type StagePosition = "right" | "center" | "close_up" | "lean_desk" | "sit_desk";

/** Dedicated optional ComfyUI pose asset slots with zero-404 sprite fallback */
export type TutorPoseSlot = "lean_desk" | "sit_desk";

export type BondTier = "tier1" | "tier2" | "tier3";

export type FrameId = "crystal" | "prism" | "sakura" | "academy_gold";

export type TaskDifficulty = "Basis" | "Standard" | "Anspruchsvoll";

export type ModuleType = "vn" | "quiz" | "calc" | "bughunt" | "drill";

export type ProgressModuleKeyType = ModuleType | "exam";

export interface BondLevelDialogs {
  tier1: {
    greeting: string;
    correct: string[];
    strict: string[];
    thinking: string[];
    complete: string;
  };
  tier2: {
    greeting: string;
    correct: string[];
    strict: string[];
    thinking: string[];
    complete: string;
  };
  tier3: {
    greeting: string;
    correct: string[];
    strict: string[];
    thinking: string[];
    complete: string;
  };
}

// --- 5-Module Topic Architecture ---

export interface BoardBlock {
  id: string;
  kind: "heading" | "formula" | "merksatz" | "sketch" | "step";
  label?: string;
  content: string; // Supports KaTeX prose or raw LaTeX for `formula`
  highlight?: boolean;
}

export interface VnChoice {
  id: string;
  label: string;
  /** Optional conversational tone pill for banter choices (e.g. "Frech", "Ehrlich") */
  toneTag?: string;
  responseText: string;
  responseEmotion: TutorEmotion;
  extraBoardBlock?: BoardBlock;
  /** Optional custom affection bonus (defaults to AFFECTION_VN_CHOICE) */
  affectionBonus?: number;
}

export interface VnInlineQuickCheckOption {
  id: string;
  label: string;
  text: string;
  wrongDialogue?: string;
  wrongEmotion?: TutorEmotion;
}

export interface VnInlineQuickCheck {
  kind: "quick_check";
  badge?: string;
  prompt: string;
  options: VnInlineQuickCheckOption[];
  correctOptionId: string;
  correctDialogue: string;
  correctEmotion?: TutorEmotion;
  wrongDialogue?: string;
  wrongEmotion?: TutorEmotion;
  explanationBlock?: BoardBlock;
}

export interface VnInlineInputSpec {
  expectedValue?: number;
  tolerance?: number;
  relativeTolerance?: number;
  acceptedAnswers?: string[];
  acceptedUnits?: string[];
  unitRequired?: boolean;
}

export interface VnInlineInput {
  kind: "input";
  badge?: string;
  prompt: string;
  placeholder?: string;
  hint?: string;
  answerSpec: VnInlineInputSpec;
  unitOptions?: string[];
  displayAnswer: string;
  correctDialogue: string;
  correctEmotion?: TutorEmotion;
  nearMissDialogue?: string;
  wrongDialogue: string;
  wrongEmotion?: TutorEmotion;
  explanationBlock?: BoardBlock;
}

export interface VnBoardClickLine {
  id: string;
  lineNumber: number;
  label: string;
  content: string;
  wrongDialogue?: string;
  wrongEmotion?: TutorEmotion;
}

export interface VnInlineBoardClick {
  kind: "board_click";
  badge?: string;
  prompt: string;
  lines: VnBoardClickLine[];
  targetLineNumber: number;
  correctionLatex?: string;
  correctionLabel?: string;
  correctDialogue: string;
  correctEmotion?: TutorEmotion;
  wrongDialogue: string;
  wrongEmotion?: TutorEmotion;
}

export type VnInlineInteraction =
  | VnInlineQuickCheck
  | VnInlineInput
  | VnInlineBoardClick;

export interface VnStep {
  id: string;
  emotion: TutorEmotion;
  dialogue: string;
  boardTitle?: string;
  /** Blocks visible/appended on the whiteboard at this step */
  boardContent: BoardBlock[];
  /** If true, clears previous whiteboard content before showing boardContent */
  clearBoard?: boolean;
  /** Optional conversational header above choice buttons */
  choicePrompt?: string;
  /** Optional interactive banter/study choice buttons */
  choices?: VnChoice[];
  /** Optional interactive check directly on the academy whiteboard */
  interaction?: VnInlineInteraction;
}

export interface QuizQuestion {
  id: string;
  format: "multiple_choice" | "true_false";
  difficulty: TaskDifficulty;
  prompt: string;
  hint: string;
  options: { id: string; label: string; text: string }[];
  correctOptionId: string;
  explanation: string;
}

export interface CalcTask {
  id: string;
  difficulty: TaskDifficulty;
  prompt: string;
  placeholder?: string;
  hint: string;
  expectedValue?: number;
  tolerance?: number;
  relativeTolerance?: number;
  acceptedAnswers?: string[];
  acceptedUnits?: string[];
  unitOptions?: string[];
  unitRequired?: boolean;
  displayAnswer: string;
  explanation: string;
}

export interface BugHuntLine {
  lineNumber: number;
  label: string;
  content: string; // KaTeX-enabled math derivation line
}

export interface BugHuntItem {
  id: string;
  difficulty: TaskDifficulty;
  title: string;
  problemStatement: string;
  lines: BugHuntLine[];
  buggyLineNumber: number;
  hint: string;
  correctionFormula: string;
  explanation: string;
}

export interface SpeedDrillItem {
  id: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
}

export interface TopicModulesMeta {
  vn: { difficulty: "Einstieg" | "Basis"; durationMinutes: number; xpReward: number };
  quiz: { difficulty: "Basis" | "Standard"; durationMinutes: number; xpReward: number };
  calc: { difficulty: "Profi" | "Standard"; durationMinutes: number; xpReward: number };
  bughunt: { difficulty: "Profi" | "Anspruchsvoll"; durationMinutes: number; xpReward: number };
  drill: { difficulty: "Sprint 60s"; durationMinutes: number; xpReward: number };
}

export interface TrackLevelMeta {
  id: TrackLevelId;
  label: string;
  description: string;
}

export interface TrackConfig {
  id: TrackId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  keywords: string;
  /** Empty array means no level selection (e.g. Grundlagen) */
  levels: TrackLevelMeta[];
  defaultLevel: TrackLevelId | null;
  /** Tutor who receives +20 % Bond-XP in this track */
  specialtyTutorId: TutorId;
  accentHex: string;
  accentLightHex: string;
  accentSoftBg: string;
  accentBorder: string;
  accentText: string;
}

export interface TopicData {
  id: string;
  trackId: TrackId;
  levelId: TrackLevelId | null;
  /** Optional parent chapter id when this topic is a micro-lesson inside a multi-lesson chapter */
  chapterId?: string;
  order: number;
  topicArea: string;
  title: string;
  subtitle: string;
  playable: boolean;
  modulesMeta: TopicModulesMeta;
  /** Optional Engine v2 episode metadata displayed on the Lesson Hub hero card */
  storyMeta?: {
    episodeTitle?: string;
    intro?: string;
  };
  /** Optional Engine v2 reactive story graph; falls back to legacyStepsToGraph(vnSteps) */
  storyGraph?: StoryGraph;
  bond_level_dialogs: BondLevelDialogs;
  vnSteps: VnStep[];
  quizQuestions: QuizQuestion[];
  calcTasks: CalcTask[];
  bugHuntItems: BugHuntItem[];
  speedDrillItems: SpeedDrillItem[];
}

export type ExamQuestion =
  | ({ kind: "quiz"; lessonTag: string } & QuizQuestion)
  | ({ kind: "calc"; lessonTag: string } & CalcTask);

export interface ChapterExamData {
  id: string;
  chapterId: string;
  trackId: TrackId;
  levelId: TrackLevelId | null;
  title: string;
  subtitle: string;
  durationMinutes: number;
  xpReward: number;
  affectionBonus: number;
  bond_level_dialogs: BondLevelDialogs;
  questions: ExamQuestion[];
}

export interface ChapterData {
  id: string;
  trackId: TrackId;
  levelId: TrackLevelId | null;
  order: number;
  topicArea: string;
  title: string;
  subtitle: string;
  lessons: TopicData[];
  finalExam?: ChapterExamData;
}

export interface RoadmapChapterMeta {
  id: string;
  trackId: TrackId;
  levelId: TrackLevelId | null;
  order: number;
  topicArea: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  xpReward: number;
  affectionMaxReward: number;
  playable: boolean;
}

export interface SecretStudyNote {
  id: string;
  tutorId: TutorId;
  requiredBondLevel: number;
  title: string;
  tag: string;
  content: string;
  formula: string;
  proTip: string;
}

export interface VoiceUnlock {
  id: string;
  requiredBondLevel: number;
  title: string;
  quote: string;
  emotion: TutorEmotion;
}

export interface AvatarTapReaction {
  text: string;
  emotion: TutorEmotion;
}

export interface BondSceneChoice {
  id: string;
  label: string;
  toneTag?: string;
  responseText: string;
  responseEmotion: TutorEmotion;
}

export interface BondSceneLine {
  id: string;
  emotion: TutorEmotion;
  narration?: string;
  text: string;
  choices?: BondSceneChoice[];
}

export interface BondScene {
  id: string;
  tutorId: TutorId;
  requiredBondLevel: number;
  title: string;
  settingTag: string;
  moodTint?: "afternoon" | "rain" | "evening";
  teaser: string;
  durationLabel: string;
  closingNote?: {
    label: string;
    content: string;
  };
  lines: BondSceneLine[];
}

export interface TutorConfig {
  id: TutorId;
  name: string;
  firstName: string;
  shortTrait: string;
  title: string;
  personality: string;
  signatureItem: string;
  catchphrase: string;
  /** Track where this tutor grants +20 % Bond-XP */
  bonusTrackId: TrackId;
  recommended?: boolean;
  recommendedBadge?: string;
  /** Directory name under `/public/characters/` */
  assetFolder: string;
  accentHex: string;
  accentLightHex: string;
  accentSoftBg: string;
  accentBorder: string;
  accentText: string;
  defaultDialogs: BondLevelDialogs;
  avatarTapReactions: Record<BondTier, AvatarTapReaction[]>;
  bondScenes: BondScene[];
  voiceUnlocks: VoiceUnlock[];
  secretNotes: SecretStudyNote[];
}

export interface CompletedModuleRecord {
  key: string; // `${topicId}:${moduleType}`
  topicId: string;
  moduleType: ProgressModuleKeyType;
  trackId: TrackId;
  bestScore: number; // accuracy % or speed-drill points
  attempts: number;
  perfectRun: boolean;
  completedAt: string;
}

export interface UserProfile {
  id: string;
  displayName: string;
  email: string | null;
  authMode: "local" | "supabase";
}

export interface ProgressState {
  profile: UserProfile;
  activeTutorId: TutorId;
  onboardingCompleted: boolean;
  recommendedStart: OnboardingLevelChoice | null;
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  completedModules: Record<string, CompletedModuleRecord>;
  tutorAffection: Record<TutorId, number>;
  unlockedNotes: string[];
  completedBondScenes: string[];
  equippedFrames: Record<TutorId, FrameId>;
}
