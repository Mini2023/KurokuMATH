import { checkAnswer, type AnswerCheckResult } from "@/lib/answerChecker";
import { AFFECTION_VN_CHOICE, AFFECTION_VN_INLINE_CHECK } from "@/lib/bond";
import type { BoardBlock, StagePosition, TopicData, TutorEmotion, VnStep } from "@/types/learning";
import type {
  SessionState,
  StoryBoardAction,
  StoryBoardLine,
  StoryChoice,
  StoryClosingVerdict,
  StoryCondition,
  StoryFlags,
  StoryGraph,
  StoryHistoryEntry,
  StoryNextTarget,
  StoryNode,
} from "@/types/story";

/* -------------------------------------------------------------------------- */
/* Condition & Variant Evaluation                                             */
/* -------------------------------------------------------------------------- */

export function evaluateCondition(cond: StoryCondition, state: SessionState): boolean {
  if (cond.all && !cond.all.every((c) => evaluateCondition(c, state))) {
    return false;
  }
  if (cond.any && !cond.any.some((c) => evaluateCondition(c, state))) {
    return false;
  }
  if (cond.hasFlag !== undefined && !state.flags[cond.hasFlag]) {
    return false;
  }
  if (cond.missingFlag !== undefined && Boolean(state.flags[cond.missingFlag])) {
    return false;
  }
  if (cond.flagEquals !== undefined && state.flags[cond.flagEquals.key] !== cond.flagEquals.value) {
    return false;
  }
  if (cond.minStreak !== undefined && state.streak < cond.minStreak) {
    return false;
  }
  if (cond.maxStreak !== undefined && state.streak > cond.maxStreak) {
    return false;
  }
  if (cond.minMistakes !== undefined && state.mistakes < cond.minMistakes) {
    return false;
  }
  if (cond.maxMistakes !== undefined && state.mistakes > cond.maxMistakes) {
    return false;
  }
  return true;
}

export function resolveNodePresentation(
  node: StoryNode,
  state: SessionState
): {
  text: string;
  emotion: TutorEmotion;
  stagePosition: StagePosition;
  voiceUrl?: string;
} {
  if (node.variants && node.variants.length > 0) {
    for (const variant of node.variants) {
      if (evaluateCondition(variant.when, state)) {
        return {
          text: variant.text,
          emotion: variant.emotion ?? node.emotion,
          stagePosition: variant.stagePosition ?? node.stagePosition ?? "right",
          voiceUrl: variant.voiceUrl ?? node.voiceUrl,
        };
      }
    }
  }
  return {
    text: node.text,
    emotion: node.emotion,
    stagePosition: node.stagePosition ?? "right",
    voiceUrl: node.voiceUrl,
  };
}

export function resolveNextNodeId(
  next: StoryNextTarget | undefined,
  state: SessionState
): string | null {
  if (!next) return null;
  if (typeof next === "string") return next;
  for (const branch of next.branches) {
    if (evaluateCondition(branch.when, state)) {
      return branch.next;
    }
  }
  return next.fallback || null;
}

/* -------------------------------------------------------------------------- */
/* Persistent Academy Whiteboard Reducer                                      */
/* -------------------------------------------------------------------------- */

function mergeLines(existing: StoryBoardLine[], incoming: StoryBoardLine[]): StoryBoardLine[] {
  const result = [...existing];
  for (const line of incoming) {
    const idx = result.findIndex((item) => item.id === line.id);
    if (idx >= 0) {
      result[idx] = line;
    } else {
      result.push(line);
    }
  }
  return result;
}

export function applyBoardAction(
  currentLines: StoryBoardLine[],
  currentTitle: string,
  action?: StoryBoardAction
): { boardLines: StoryBoardLine[]; boardTitle: string } {
  if (!action) {
    return { boardLines: currentLines, boardTitle: currentTitle };
  }

  const nextTitle = action.boardTitle ?? currentTitle;

  switch (action.mode) {
    case "clear":
      return { boardLines: [], boardTitle: nextTitle };

    case "replace":
      return {
        boardLines: action.lines ? [...action.lines] : [],
        boardTitle: nextTitle,
      };

    case "append":
      return {
        boardLines: action.lines ? mergeLines(currentLines, action.lines) : currentLines,
        boardTitle: nextTitle,
      };

    case "highlight": {
      const targetSet = new Set(action.targetLineIds ?? []);
      const updated = currentLines.map((line) =>
        targetSet.has(line.id) ? { ...line, status: "highlight" as const } : line
      );
      const extra = (action.lines ?? []).map((line) => ({
        ...line,
        status: line.status ?? ("highlight" as const),
      }));
      return {
        boardLines: extra.length > 0 ? mergeLines(updated, extra) : updated,
        boardTitle: nextTitle,
      };
    }

    case "error": {
      const targetSet = new Set(action.targetLineIds ?? []);
      const updated = currentLines.map((line) =>
        targetSet.has(line.id) ? { ...line, status: "error" as const } : line
      );
      const extra = (action.lines ?? []).map((line) => ({
        ...line,
        status: line.status ?? ("error" as const),
      }));
      return {
        boardLines: extra.length > 0 ? mergeLines(updated, extra) : updated,
        boardTitle: nextTitle,
      };
    }
  }
}

function summarizeBoardSnippet(action?: StoryBoardAction): string | undefined {
  if (!action?.lines || action.lines.length === 0) return undefined;
  const preferred =
    action.lines.find((l) => l.kind === "formula") ??
    action.lines.find((l) => l.kind === "merksatz") ??
    action.lines[0];
  if (!preferred) return undefined;
  if (preferred.kind === "formula") {
    return `$${preferred.content}$`;
  }
  return preferred.content;
}

/* -------------------------------------------------------------------------- */
/* Graph Navigation & Session State Machine                                   */
/* -------------------------------------------------------------------------- */

export function countInteractiveNodes(graph: StoryGraph): number {
  return Object.values(graph.nodes).filter(
    (node) =>
      node.type === "quiz" ||
      node.type === "math_input" ||
      node.type === "bug_hunt" ||
      Boolean(node.interaction)
  ).length;
}

export function estimateGraphProgress(graph: StoryGraph, state: SessionState): number {
  if (state.finished) return 100;
  // Estimate main-path length excluding branch-only alternatives conservatively
  const nodeIds = Object.keys(graph.nodes);
  const effectiveTotal = Math.max(1, Math.round(nodeIds.length * 0.85));
  const visited = state.visitedNodeIds.length;
  return Math.min(96, Math.max(6, Math.round((visited / effectiveTotal) * 100)));
}

function enterNode(
  graph: StoryGraph,
  baseState: SessionState,
  targetId: string | null,
  defaultSpeaker: string
): { state: SessionState; affectionEarned: number } {
  let state = baseState;
  let nextId = targetId;
  let affectionEarned = 0;
  let guard = 0;

  while (nextId && guard < 16) {
    guard++;
    const node = graph.nodes[nextId];
    if (!node) {
      return { state: { ...state, finished: true }, affectionEarned };
    }

    const mergedFlags: StoryFlags = node.setFlags
      ? { ...state.flags, ...node.setFlags }
      : state.flags;

    const { boardLines, boardTitle } = applyBoardAction(
      state.boardLines,
      state.boardTitle,
      node.boardAction
    );

    const delta = node.affectionDelta ?? 0;
    affectionEarned += delta;

    state = {
      ...state,
      currentNodeId: node.id,
      flags: mergedFlags,
      boardLines,
      boardTitle,
      affectionGained: state.affectionGained + delta,
      reactionBeat: null,
      visitedNodeIds: state.visitedNodeIds.includes(node.id)
        ? state.visitedNodeIds
        : [...state.visitedNodeIds, node.id],
    };

    // Pure `branch` router nodes immediately evaluate conditions and continue
    if (node.type === "branch") {
      nextId = resolveNextNodeId(node.next, state);
      continue;
    }

    const presentation = resolveNodePresentation(node, state);
    const historyEntry: StoryHistoryEntry = {
      id: `${node.id}-${state.history.length + 1}`,
      nodeId: node.id,
      speaker: node.speaker ?? defaultSpeaker,
      text: presentation.text,
      emotion: presentation.emotion,
      boardSnippet: summarizeBoardSnippet(node.boardAction),
    };

    return {
      state: {
        ...state,
        history: [...state.history, historyEntry],
      },
      affectionEarned,
    };
  }

  return {
    state: { ...state, finished: true },
    affectionEarned,
  };
}

export function createInitialSessionState(
  graph: StoryGraph,
  defaultTitle: string,
  defaultSpeaker: string
): SessionState {
  const checksTotal = countInteractiveNodes(graph);
  const seed: SessionState = {
    currentNodeId: graph.startNodeId,
    history: [],
    boardTitle: defaultTitle,
    boardLines: [],
    flags: {},
    streak: 0,
    mistakes: 0,
    checksTotal,
    checksSolved: 0,
    checksFirstTry: 0,
    banterCount: 0,
    affectionGained: 0,
    finished: false,
    reactionBeat: null,
    comboPulseKey: 0,
    visitedNodeIds: [],
  };

  return enterNode(graph, seed, graph.startNodeId, defaultSpeaker).state;
}

export function advanceSession(
  graph: StoryGraph,
  state: SessionState,
  defaultSpeaker: string
): { state: SessionState; affectionEarned: number } {
  const current = graph.nodes[state.currentNodeId];
  if (!current) {
    return { state: { ...state, finished: true }, affectionEarned: 0 };
  }
  const nextId = resolveNextNodeId(current.next, state);
  return enterNode(graph, state, nextId, defaultSpeaker);
}

export function selectStoryChoice(
  graph: StoryGraph,
  state: SessionState,
  choice: StoryChoice,
  defaultSpeaker: string
): { state: SessionState; affectionEarned: number } {
  const choiceAffection = choice.affectionDelta ?? AFFECTION_VN_CHOICE;
  const updatedFlags: StoryFlags = choice.setFlags
    ? { ...state.flags, ...choice.setFlags }
    : state.flags;

  // Annotate the latest history entry with what the player replied
  const updatedHistory = state.history.map((entry, idx) =>
    idx === state.history.length - 1 ? { ...entry, playerChoiceLabel: choice.label } : entry
  );

  const preTransitionState: SessionState = {
    ...state,
    flags: updatedFlags,
    history: updatedHistory,
    banterCount: state.banterCount + 1,
    affectionGained: state.affectionGained + choiceAffection,
  };

  const entered = enterNode(graph, preTransitionState, choice.next, defaultSpeaker);
  return {
    state: entered.state,
    affectionEarned: choiceAffection + entered.affectionEarned,
  };
}

/* -------------------------------------------------------------------------- */
/* Inline Interaction Evaluators (Quiz, Math Input via answerChecker, BugHunt)*/
/* -------------------------------------------------------------------------- */

export interface InteractionEvaluationResult {
  nextState: SessionState;
  isCorrect: boolean;
  isNearMiss?: boolean;
  firstTry: boolean;
  affectionEarned: number;
  comboTriggered: boolean;
  feedbackText: string;
  feedbackEmotion: TutorEmotion;
  feedbackStagePosition?: StagePosition;
  answerCheck?: AnswerCheckResult;
}

export function evaluateQuizAttempt(
  state: SessionState,
  node: StoryNode,
  optionId: string,
  previousWrongCount: number
): InteractionEvaluationResult | null {
  const interaction = node.interaction;
  if (!interaction || interaction.kind !== "quiz") return null;

  const option = interaction.options.find((o) => o.id === optionId);
  if (!option) return null;

  const isCorrect = optionId === interaction.correctOptionId;
  const firstTry = isCorrect && previousWrongCount === 0;
  const now = Date.now();

  if (isCorrect) {
    const nextStreak = firstTry ? state.streak + 1 : 0;
    const comboTriggered = nextStreak >= 2;
    const affectionEarned = interaction.affectionDelta ?? AFFECTION_VN_INLINE_CHECK;
    const nextFlags = interaction.setFlagsOnCorrect
      ? { ...state.flags, ...interaction.setFlagsOnCorrect }
      : state.flags;
    const nextLines = interaction.successBoardLines
      ? mergeLines(
          state.boardLines,
          interaction.successBoardLines.map((l) => ({ ...l, status: l.status ?? "highlight" }))
        )
      : state.boardLines;

    return {
      nextState: {
        ...state,
        flags: nextFlags,
        boardLines: nextLines,
        streak: nextStreak,
        checksSolved: state.checksSolved + 1,
        checksFirstTry: state.checksFirstTry + (firstTry ? 1 : 0),
        affectionGained: state.affectionGained + affectionEarned,
        reactionBeat: { id: now, kind: "success", label: comboTriggered ? "Sauber! Serie aktiv" : "Richtig!" },
        comboPulseKey: comboTriggered ? now : state.comboPulseKey,
      },
      isCorrect: true,
      firstTry,
      affectionEarned,
      comboTriggered,
      feedbackText: interaction.correctText,
      feedbackEmotion: interaction.correctEmotion ?? "happy",
    };
  }

  const nextFlags: StoryFlags = {
    ...state.flags,
    ...(interaction.setFlagsOnMistake ?? {}),
    ...(option.setFlagsOnWrong ?? {}),
  };

  return {
    nextState: {
      ...state,
      flags: nextFlags,
      streak: 0,
      mistakes: state.mistakes + 1,
      reactionBeat: { id: now, kind: "error", label: "Noch mal prüfen" },
    },
    isCorrect: false,
    firstTry: false,
    affectionEarned: 0,
    comboTriggered: false,
    feedbackText:
      option.wrongText ??
      interaction.wrongText ??
      "Knapp daneben – schau noch einmal kurz auf die Regel an der Tafel!",
    feedbackEmotion: option.wrongEmotion ?? interaction.wrongEmotion ?? "thinking",
  };
}

export function evaluateMathInputAttempt(
  state: SessionState,
  node: StoryNode,
  rawValue: string,
  rawUnit: string | undefined,
  previousWrongCount: number
): InteractionEvaluationResult | null {
  const interaction = node.interaction;
  if (!interaction || interaction.kind !== "math_input") return null;

  const check = checkAnswer({ rawValue, rawUnit }, interaction.answerSpec);
  const now = Date.now();

  if (check.isCorrect) {
    const firstTry = previousWrongCount === 0;
    const nextStreak = firstTry ? state.streak + 1 : 0;
    const comboTriggered = nextStreak >= 2;
    const affectionEarned = interaction.affectionDelta ?? AFFECTION_VN_INLINE_CHECK;

    const nextFlags: StoryFlags = {
      ...state.flags,
      ...(interaction.setFlagsOnCorrect ?? {}),
    };
    let feedbackText = interaction.correctText;
    let feedbackEmotion: TutorEmotion = interaction.correctEmotion ?? "happy";
    let feedbackStagePosition: StagePosition | undefined;

    // Inspect raw input patterns (e.g. detecting whether student wrote "+ C")
    if (interaction.inputPatternFlags && interaction.inputPatternFlags.length > 0) {
      const trimmed = rawValue.trim();
      for (const rule of interaction.inputPatternFlags) {
        let matched = true;
        if (rule.whenRawMatches) {
          matched = matched && new RegExp(rule.whenRawMatches, "i").test(trimmed);
        }
        if (rule.whenRawMissing) {
          matched = matched && !new RegExp(rule.whenRawMissing, "i").test(trimmed);
        }
        if (matched) {
          nextFlags[rule.flag] = rule.value ?? true;
          if (rule.overrideText) feedbackText = rule.overrideText;
          if (rule.overrideEmotion) feedbackEmotion = rule.overrideEmotion;
          if (rule.overrideStagePosition) feedbackStagePosition = rule.overrideStagePosition;
        }
      }
    }

    const nextLines = interaction.successBoardLines
      ? mergeLines(
          state.boardLines,
          interaction.successBoardLines.map((l) => ({ ...l, status: l.status ?? "highlight" }))
        )
      : state.boardLines;

    return {
      nextState: {
        ...state,
        flags: nextFlags,
        boardLines: nextLines,
        streak: nextStreak,
        checksSolved: state.checksSolved + 1,
        checksFirstTry: state.checksFirstTry + (firstTry ? 1 : 0),
        affectionGained: state.affectionGained + affectionEarned,
        reactionBeat: {
          id: now,
          kind: "success",
          label: comboTriggered ? "Perfekt! Serie läuft" : "Stimmt exakt!",
        },
        comboPulseKey: comboTriggered ? now : state.comboPulseKey,
      },
      isCorrect: true,
      firstTry,
      affectionEarned,
      comboTriggered,
      feedbackText,
      feedbackEmotion,
      feedbackStagePosition,
      answerCheck: check,
    };
  }

  const nextFlags = interaction.setFlagsOnMistake
    ? { ...state.flags, ...interaction.setFlagsOnMistake }
    : state.flags;

  return {
    nextState: {
      ...state,
      flags: nextFlags,
      streak: 0,
      mistakes: state.mistakes + 1,
      reactionBeat: {
        id: now,
        kind: "error",
        label: check.isNearMiss ? "Fast richtig!" : "Rechenweg prüfen",
      },
    },
    isCorrect: false,
    isNearMiss: check.isNearMiss,
    firstTry: false,
    affectionEarned: 0,
    comboTriggered: false,
    feedbackText: check.isNearMiss
      ? (interaction.nearMissText ?? check.feedbackMessage)
      : interaction.wrongText,
    feedbackEmotion: check.isNearMiss
      ? check.recommendedEmotion
      : (interaction.wrongEmotion ?? "thinking"),
    answerCheck: check,
  };
}

export function evaluateBugHuntAttempt(
  state: SessionState,
  node: StoryNode,
  lineNumber: number,
  previousWrongCount: number
): InteractionEvaluationResult | null {
  const interaction = node.interaction;
  if (!interaction || interaction.kind !== "bug_hunt") return null;

  const line = interaction.lines.find((l) => l.lineNumber === lineNumber);
  if (!line) return null;

  const isCorrect = lineNumber === interaction.targetLineNumber;
  const now = Date.now();

  if (isCorrect) {
    const firstTry = previousWrongCount === 0;
    const nextStreak = firstTry ? state.streak + 1 : 0;
    const comboTriggered = nextStreak >= 2;
    const affectionEarned = interaction.affectionDelta ?? AFFECTION_VN_INLINE_CHECK;
    const nextFlags = interaction.setFlagsOnCorrect
      ? { ...state.flags, ...interaction.setFlagsOnCorrect }
      : state.flags;

    const nextLines = interaction.successBoardLines
      ? mergeLines(
          state.boardLines,
          interaction.successBoardLines.map((l) => ({ ...l, status: l.status ?? "highlight" }))
        )
      : state.boardLines;

    return {
      nextState: {
        ...state,
        flags: nextFlags,
        boardLines: nextLines,
        streak: nextStreak,
        checksSolved: state.checksSolved + 1,
        checksFirstTry: state.checksFirstTry + (firstTry ? 1 : 0),
        affectionGained: state.affectionGained + affectionEarned,
        reactionBeat: {
          id: now,
          kind: "success",
          label: comboTriggered ? "Fehler entlarvt! Serie" : "Fehler entlarvt!",
        },
        comboPulseKey: comboTriggered ? now : state.comboPulseKey,
      },
      isCorrect: true,
      firstTry,
      affectionEarned,
      comboTriggered,
      feedbackText: interaction.correctText,
      feedbackEmotion: interaction.correctEmotion ?? "happy",
    };
  }

  const nextFlags = interaction.setFlagsOnMistake
    ? { ...state.flags, ...interaction.setFlagsOnMistake }
    : state.flags;

  return {
    nextState: {
      ...state,
      flags: nextFlags,
      streak: 0,
      mistakes: state.mistakes + 1,
      reactionBeat: { id: now, kind: "error", label: "Zeile ist sauber" },
    },
    isCorrect: false,
    firstTry: false,
    affectionEarned: 0,
    comboTriggered: false,
    feedbackText: line.wrongText ?? interaction.wrongText,
    feedbackEmotion: line.wrongEmotion ?? interaction.wrongEmotion ?? "thinking",
  };
}

export function resolveClosingVerdict(
  graph: StoryGraph,
  state: SessionState
): StoryClosingVerdict | null {
  if (!graph.closingVerdicts || graph.closingVerdicts.length === 0) return null;
  for (const verdict of graph.closingVerdicts) {
    if (evaluateCondition(verdict.when, state)) {
      return verdict;
    }
  }
  return null;
}

/* -------------------------------------------------------------------------- */
/* Backward Compatibility: legacyStepsToGraph(steps)                          */
/* -------------------------------------------------------------------------- */

function convertBoardBlock(block: BoardBlock): StoryBoardLine {
  return {
    id: block.id,
    kind: block.kind,
    label: block.label,
    content: block.content,
    status: block.highlight ? "highlight" : "normal",
  };
}

/**
 * Converts legacy linear `VnStep[]` arrays into a valid StoryEngine v2 `StoryGraph`
 * so every KurokuMATH lesson runs seamlessly on the unified `<VisualNovelStage />`.
 */
export function legacyStepsToGraph(
  steps: VnStep[],
  options?: { id?: string; title?: string }
): StoryGraph {
  const nodes: Record<string, StoryNode> = {};

  if (steps.length === 0) {
    const emptyId = `${options?.id ?? "legacy"}-empty`;
    nodes[emptyId] = {
      id: emptyId,
      type: "dialogue",
      emotion: "neutral",
      text: "Willkommen zur Lektion!",
    };
    return {
      id: options?.id ?? "legacy-graph",
      startNodeId: emptyId,
      nodes,
    };
  }

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    const nextStepId = i < steps.length - 1 ? steps[i + 1].id : undefined;

    const boardLines = step.boardContent.map(convertBoardBlock);
    const boardAction: StoryBoardAction | undefined =
      step.clearBoard || boardLines.length > 0 || step.boardTitle
        ? {
            mode: step.clearBoard ? "replace" : "append",
            boardTitle: step.boardTitle,
            lines: boardLines,
          }
        : undefined;

    // 1) Legacy step with inline interaction (quick_check / input / board_click)
    if (step.interaction) {
      if (step.interaction.kind === "quick_check") {
        const qc = step.interaction;
        nodes[step.id] = {
          id: step.id,
          type: "quiz",
          emotion: step.emotion,
          text: step.dialogue,
          boardAction,
          interaction: {
            kind: "quiz",
            badge: qc.badge,
            prompt: qc.prompt,
            options: qc.options.map((o) => ({
              id: o.id,
              label: o.label,
              text: o.text,
              wrongText: o.wrongDialogue,
              wrongEmotion: o.wrongEmotion,
            })),
            correctOptionId: qc.correctOptionId,
            correctText: qc.correctDialogue,
            correctEmotion: qc.correctEmotion,
            wrongText: qc.wrongDialogue,
            wrongEmotion: qc.wrongEmotion,
            successBoardLines: qc.explanationBlock ? [convertBoardBlock(qc.explanationBlock)] : undefined,
          },
          next: nextStepId,
        };
        continue;
      }

      if (step.interaction.kind === "input") {
        const inp = step.interaction;
        nodes[step.id] = {
          id: step.id,
          type: "math_input",
          emotion: step.emotion,
          text: step.dialogue,
          boardAction,
          interaction: {
            kind: "math_input",
            badge: inp.badge,
            prompt: inp.prompt,
            placeholder: inp.placeholder,
            hint: inp.hint,
            answerSpec: inp.answerSpec,
            unitOptions: inp.unitOptions,
            displayAnswer: inp.displayAnswer,
            correctText: inp.correctDialogue,
            correctEmotion: inp.correctEmotion,
            nearMissText: inp.nearMissDialogue,
            wrongText: inp.wrongDialogue,
            wrongEmotion: inp.wrongEmotion,
            successBoardLines: inp.explanationBlock ? [convertBoardBlock(inp.explanationBlock)] : undefined,
          },
          next: nextStepId,
        };
        continue;
      }

      if (step.interaction.kind === "board_click") {
        const bc = step.interaction;
        nodes[step.id] = {
          id: step.id,
          type: "bug_hunt",
          emotion: step.emotion,
          text: step.dialogue,
          boardAction,
          interaction: {
            kind: "bug_hunt",
            badge: bc.badge,
            prompt: bc.prompt,
            lines: bc.lines.map((l) => ({
              id: l.id,
              lineNumber: l.lineNumber,
              label: l.label,
              content: l.content,
              wrongText: l.wrongDialogue,
              wrongEmotion: l.wrongEmotion,
            })),
            targetLineNumber: bc.targetLineNumber,
            correctionLatex: bc.correctionLatex,
            correctionLabel: bc.correctionLabel,
            correctText: bc.correctDialogue,
            correctEmotion: bc.correctEmotion,
            wrongText: bc.wrongDialogue,
            wrongEmotion: bc.wrongEmotion,
          },
          next: nextStepId,
        };
        continue;
      }
    }

    // 2) Legacy step with banter/study choices -> branch to response nodes then merge to nextStepId
    if (step.choices && step.choices.length > 0) {
      const convertedChoices: StoryChoice[] = step.choices.map((ch) => {
        const replyNodeId = `${step.id}__reply__${ch.id}`;
        nodes[replyNodeId] = {
          id: replyNodeId,
          type: ch.extraBoardBlock ? "board_append" : "dialogue",
          emotion: ch.responseEmotion,
          text: ch.responseText,
          boardAction: ch.extraBoardBlock
            ? { mode: "append", lines: [convertBoardBlock(ch.extraBoardBlock)] }
            : undefined,
          next: nextStepId,
        };
        return {
          id: ch.id,
          label: ch.label,
          toneTag: ch.toneTag,
          affectionDelta: ch.affectionBonus ?? AFFECTION_VN_CHOICE,
          next: replyNodeId,
        };
      });

      nodes[step.id] = {
        id: step.id,
        type: "choice",
        emotion: step.emotion,
        text: step.dialogue,
        boardAction,
        choicePrompt: step.choicePrompt,
        choices: convertedChoices,
      };
      continue;
    }

    // 3) Standard dialogue / board_append step
    nodes[step.id] = {
      id: step.id,
      type: boardLines.length > 0 ? "board_append" : "dialogue",
      emotion: step.emotion,
      text: step.dialogue,
      boardAction,
      next: nextStepId,
    };
  }

  return {
    id: options?.id ?? "legacy-graph",
    startNodeId: steps[0].id,
    episodeTitle: options?.title,
    nodes,
  };
}

export function getTopicStoryGraph(topic: TopicData): StoryGraph {
  if (topic.storyGraph) return topic.storyGraph;
  return legacyStepsToGraph(topic.vnSteps, { id: topic.id, title: topic.title });
}
