import type { StagePosition, TutorEmotion, VnInlineInputSpec } from "./learning";

export type { StagePosition };

export type StoryNodeType =
  | "dialogue"
  | "board_append"
  | "choice"
  | "quiz"
  | "math_input"
  | "bug_hunt"
  | "branch";

export type StoryFlagValue = boolean | number | string;
export type StoryFlags = Record<string, StoryFlagValue>;

export interface StoryCondition {
  /** Flag must exist and be truthy */
  hasFlag?: string;
  /** Flag must be absent or falsy */
  missingFlag?: string;
  /** Flag must strictly equal the provided value */
  flagEquals?: { key: string; value: StoryFlagValue };
  /** All sub-conditions must hold */
  all?: StoryCondition[];
  /** At least one sub-condition must hold */
  any?: StoryCondition[];
  minStreak?: number;
  maxStreak?: number;
  minMistakes?: number;
  maxMistakes?: number;
}

export interface StoryTextVariant {
  when: StoryCondition;
  text: string;
  emotion?: TutorEmotion;
  stagePosition?: StagePosition;
  voiceUrl?: string;
}

export interface StoryConditionalNext {
  when: StoryCondition;
  next: string;
}

export type StoryNextTarget =
  | string
  | {
      branches: StoryConditionalNext[];
      fallback: string;
    };

export type StoryBoardLineKind = "heading" | "formula" | "step" | "sketch" | "merksatz";
export type StoryBoardLineStatus = "normal" | "highlight" | "error" | "resolved";

export interface StoryBoardLine {
  id: string;
  kind: StoryBoardLineKind;
  label?: string;
  /** KaTeX-enabled prose, or raw LaTeX string when kind === "formula" */
  content: string;
  status?: StoryBoardLineStatus;
}

export type StoryBoardActionMode = "replace" | "append" | "highlight" | "error" | "clear";

export interface StoryBoardAction {
  mode: StoryBoardActionMode;
  boardTitle?: string;
  lines?: StoryBoardLine[];
  /** Line IDs to switch to `highlight` or `error` status on the persistent board */
  targetLineIds?: string[];
}

export interface StoryChoice {
  id: string;
  label: string;
  toneTag?: string;
  setFlags?: StoryFlags;
  affectionDelta?: number;
  next: string;
}

export interface StoryQuizOption {
  id: string;
  label: string;
  text: string;
  wrongText?: string;
  wrongEmotion?: TutorEmotion;
  setFlagsOnWrong?: StoryFlags;
}

export interface StoryQuizInteraction {
  kind: "quiz";
  badge?: string;
  prompt: string;
  options: StoryQuizOption[];
  correctOptionId: string;
  correctText: string;
  correctEmotion?: TutorEmotion;
  wrongText?: string;
  wrongEmotion?: TutorEmotion;
  setFlagsOnCorrect?: StoryFlags;
  setFlagsOnMistake?: StoryFlags;
  successBoardLines?: StoryBoardLine[];
  affectionDelta?: number;
}

export interface StoryInputPatternFlag {
  /** Flag to set if condition matches on a correct submission */
  flag: string;
  value?: StoryFlagValue;
  /** Regex string (case-insensitive) that raw user input must MATCH to trigger */
  whenRawMatches?: string;
  /** Regex string (case-insensitive) that raw user input must NOT match to trigger */
  whenRawMissing?: string;
  /** Optional custom tutor reaction replacing default correctText when this pattern fires */
  overrideText?: string;
  overrideEmotion?: TutorEmotion;
  overrideStagePosition?: StagePosition;
}

export interface StoryMathInputInteraction {
  kind: "math_input";
  badge?: string;
  prompt: string;
  placeholder?: string;
  hint?: string;
  answerSpec: VnInlineInputSpec;
  unitOptions?: string[];
  displayAnswer: string;
  correctText: string;
  correctEmotion?: TutorEmotion;
  nearMissText?: string;
  wrongText: string;
  wrongEmotion?: TutorEmotion;
  setFlagsOnCorrect?: StoryFlags;
  setFlagsOnMistake?: StoryFlags;
  /** Optional inspection of raw user input on solve (e.g. detecting missing "+ C") */
  inputPatternFlags?: StoryInputPatternFlag[];
  successBoardLines?: StoryBoardLine[];
  affectionDelta?: number;
}

export interface StoryBugHuntLine {
  id: string;
  lineNumber: number;
  label: string;
  content: string;
  wrongText?: string;
  wrongEmotion?: TutorEmotion;
}

export interface StoryBugHuntInteraction {
  kind: "bug_hunt";
  badge?: string;
  prompt: string;
  lines: StoryBugHuntLine[];
  targetLineNumber: number;
  correctionLatex?: string;
  correctionLabel?: string;
  correctText: string;
  correctEmotion?: TutorEmotion;
  wrongText: string;
  wrongEmotion?: TutorEmotion;
  setFlagsOnCorrect?: StoryFlags;
  setFlagsOnMistake?: StoryFlags;
  successBoardLines?: StoryBoardLine[];
  affectionDelta?: number;
}

export type StoryInteraction =
  | StoryQuizInteraction
  | StoryMathInputInteraction
  | StoryBugHuntInteraction;

export interface StoryNode {
  id: string;
  type: StoryNodeType;
  speaker?: string;
  emotion: TutorEmotion;
  /** Optional dynamic tutor camera / stage placement inside <ClassroomStage /> */
  stagePosition?: StagePosition;
  /** Optional audio URL for future voice acting; auto-played when present and unmuted */
  voiceUrl?: string;
  text: string;
  /** Optional dynamic dialogue variants chosen by flags, streak, or mistakes */
  variants?: StoryTextVariant[];
  boardAction?: StoryBoardAction;
  choicePrompt?: string;
  choices?: StoryChoice[];
  interaction?: StoryInteraction;
  setFlags?: StoryFlags;
  affectionDelta?: number;
  next?: StoryNextTarget;
}

export interface StoryClosingVerdict {
  when: StoryCondition;
  emotion?: TutorEmotion;
  impressionLabel: string;
  impressionSublabel?: string;
  quote: string;
}

export interface StoryGraph {
  id: string;
  startNodeId: string;
  episodeTitle?: string;
  intro?: string;
  nodes: Record<string, StoryNode>;
  /** Flag-/streak-/mistake-aware personalized closing remarks for the session summary */
  closingVerdicts?: StoryClosingVerdict[];
}

export interface StoryHistoryEntry {
  id: string;
  nodeId: string;
  speaker: string;
  text: string;
  emotion: TutorEmotion;
  boardSnippet?: string;
  playerChoiceLabel?: string;
}

export interface StoryReactionBeat {
  id: number;
  kind: "success" | "error";
  label: string;
}

export interface SessionState {
  currentNodeId: string;
  history: StoryHistoryEntry[];
  boardTitle: string;
  /** Persistent whiteboard lines accumulated across nodes */
  boardLines: StoryBoardLine[];
  flags: StoryFlags;
  streak: number;
  mistakes: number;
  checksTotal: number;
  checksSolved: number;
  checksFirstTry: number;
  banterCount: number;
  affectionGained: number;
  finished: boolean;
  reactionBeat: StoryReactionBeat | null;
  comboPulseKey: number;
  visitedNodeIds: string[];
}
