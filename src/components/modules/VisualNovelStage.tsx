"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Lightbulb,
  MessageCircle,
  PenTool,
  ScrollText,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";
import { getTrackLevelLabel, TRACKS } from "@/data/tracks";
import { TUTORS } from "@/data/tutors";
import { getBondStatus } from "@/lib/bond";
import { soundEngine } from "@/lib/soundEngine";
import {
  advanceSession,
  createInitialSessionState,
  estimateGraphProgress,
  evaluateBugHuntAttempt,
  evaluateMathInputAttempt,
  evaluateQuizAttempt,
  getTopicStoryGraph,
  resolveClosingVerdict,
  resolveNodePresentation,
  selectStoryChoice,
} from "@/lib/storyEngine";
import { tokenizeForTypewriter } from "@/lib/vnUtils";
import type { StagePosition, TopicData, TutorEmotion } from "@/types/learning";
import type { SessionState, StoryBoardLine, StoryChoice } from "@/types/story";
import { FormulaBlock, MathText } from "../MathText";
import { ClassroomStage } from "../vn/ClassroomStage";
import { StoryInteractionCard } from "../vn/StoryInteractionCard";
import { VnSessionSummary, type VnSessionResultData } from "./VnSessionSummary";

interface VisualNovelStageProps {
  topic: TopicData;
}

interface ActiveReactionOverlay {
  nodeId: string;
  text: string;
  emotion: TutorEmotion;
  stagePosition?: StagePosition;
}

export function VisualNovelStage({ topic }: VisualNovelStageProps) {
  const { state, hydrated, addAffection, completeModule } = useProgress();
  const track = TRACKS[topic.trackId];
  const levelLabel = getTrackLevelLabel(topic.levelId);
  const activeTutorId = hydrated ? state.activeTutorId : "sora";
  const activeTutor = TUTORS[activeTutorId];
  const graph = useMemo(() => getTopicStoryGraph(topic), [topic]);
  const defaultTitle = graph.episodeTitle ?? topic.title;

  const [session, setSession] = useState<SessionState>(() =>
    createInitialSessionState(graph, defaultTitle, activeTutor.name)
  );
  const [snapshots, setSnapshots] = useState<SessionState[]>([]);
  const [solvedNodes, setSolvedNodes] = useState<Record<string, boolean>>({});
  const [rewardedNodes, setRewardedNodes] = useState<Record<string, boolean>>({});
  const [reactionOverlay, setReactionOverlay] = useState<ActiveReactionOverlay | null>(null);
  const [heartWhisperKey, setHeartWhisperKey] = useState(0);
  const [heartPulseKey, setHeartPulseKey] = useState(0);
  const [heartLit, setHeartLit] = useState(false);
  const [boardShakeKey, setBoardShakeKey] = useState(0);
  const [boardHighlightKey, setBoardHighlightKey] = useState(0);
  const [tutorShakeKey, setTutorShakeKey] = useState(0);
  const [tutorGlowKey, setTutorGlowKey] = useState(0);
  const [audioMuted, setAudioMuted] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [bestStreak, setBestStreak] = useState(0);
  const [sessionResult, setSessionResult] = useState<VnSessionResultData | null>(null);

  const heartLitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const beatDelayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const boardEndRef = useRef<HTMLDivElement | null>(null);

  // Sync audio mute preference on client mount & clean up voice playback on unmount
  useEffect(() => {
    setAudioMuted(soundEngine.isMuted());
    return () => {
      soundEngine.stopVoice();
    };
  }, []);

  // Reset if topic changes (intentionally keep activeTutor out of deps so hydration doesn't reset progress)
  useEffect(() => {
    soundEngine.stopVoice();
    setSession(createInitialSessionState(graph, defaultTitle, activeTutor.name));
    setSnapshots([]);
    setSolvedNodes({});
    setRewardedNodes({});
    setReactionOverlay(null);
    setBestStreak(0);
    setSessionResult(null);
    setLogOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [graph, defaultTitle]);

  const currentNode = graph.nodes[session.currentNodeId];
  const basePresentation = useMemo(
    () =>
      currentNode
        ? resolveNodePresentation(currentNode, session)
        : {
            text: "",
            emotion: "neutral" as TutorEmotion,
            stagePosition: "right" as StagePosition,
            voiceUrl: undefined,
          },
    [currentNode, session]
  );

  const activeOverlay =
    reactionOverlay && reactionOverlay.nodeId === session.currentNodeId
      ? reactionOverlay
      : null;

  const activeText = activeOverlay ? activeOverlay.text : basePresentation.text;
  const activeEmotion: TutorEmotion = activeOverlay
    ? activeOverlay.emotion
    : basePresentation.emotion;
  const activeStagePosition: StagePosition =
    activeOverlay?.stagePosition ?? basePresentation.stagePosition;

  // Voice-acting hook: auto-play optional StoryNode `voiceUrl` when unmuted
  useEffect(() => {
    if (sessionResult) {
      soundEngine.stopVoice();
      return;
    }
    if (basePresentation.voiceUrl && !audioMuted) {
      soundEngine.playVoice(basePresentation.voiceUrl);
    } else {
      soundEngine.stopVoice();
    }
    return () => {
      soundEngine.stopVoice();
    };
  }, [basePresentation.voiceUrl, session.currentNodeId, audioMuted, sessionResult]);

  // Subtle board shake if a story node explicitly flags a board error state
  useEffect(() => {
    if (currentNode?.boardAction?.mode === "error") {
      setBoardShakeKey(Date.now());
    }
  }, [currentNode?.id, currentNode?.boardAction?.mode]);

  const tokens = useMemo(() => tokenizeForTypewriter(activeText), [activeText]);
  const [visibleCount, setVisibleCount] = useState<number>(0);

  useEffect(() => {
    setVisibleCount(0);
  }, [activeText, session.currentNodeId]);

  useEffect(() => {
    if (visibleCount >= tokens.length) return;
    const timer = setTimeout(() => {
      const nextToken = tokens[visibleCount];
      if (nextToken && /\S/.test(nextToken) && !nextToken.startsWith("$")) {
        soundEngine.playTypewriterTick();
      }
      setVisibleCount((prev) => Math.min(tokens.length, prev + 1));
    }, 15);
    return () => clearTimeout(timer);
  }, [visibleCount, tokens]);

  const isTyping = visibleCount < tokens.length;
  const displayedDialogue = useMemo(
    () => (isTyping ? tokens.slice(0, visibleCount).join("") : activeText),
    [isTyping, tokens, visibleCount, activeText]
  );

  const skipTypewriter = useCallback(() => {
    setVisibleCount(tokens.length);
  }, [tokens.length]);

  useEffect(() => {
    boardEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [session.boardLines.length, session.currentNodeId]);

  useEffect(() => {
    if (!logOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLogOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [logOpen]);

  useEffect(() => {
    return () => {
      if (heartLitTimerRef.current) clearTimeout(heartLitTimerRef.current);
      if (beatDelayTimerRef.current) clearTimeout(beatDelayTimerRef.current);
    };
  }, []);

  const handleToggleAudioMute = useCallback(() => {
    const nextMuted = soundEngine.toggleMuted();
    setAudioMuted(nextMuted);
  }, []);

  const triggerSubtleAffectionPulse = useCallback(() => {
    const now = Date.now();
    setHeartWhisperKey(now);
    setHeartPulseKey(now);
    setHeartLit(true);
    soundEngine.playAffectionPop();
    if (heartLitTimerRef.current) clearTimeout(heartLitTimerRef.current);
    heartLitTimerRef.current = setTimeout(() => setHeartLit(false), 1150);
  }, []);

  /**
   * Brief reaction beat: board flashes feedback immediately, then after ~260ms
   * the tutor responds with her pose transition, camera cue, and reaction dialogue.
   */
  const scheduleTutorReaction = useCallback(
    (
      nodeId: string,
      text: string,
      emotion: TutorEmotion,
      shouldPulseHeart: boolean,
      options?: {
        stagePosition?: StagePosition;
        triggerGlow?: boolean;
      }
    ) => {
      if (beatDelayTimerRef.current) clearTimeout(beatDelayTimerRef.current);
      beatDelayTimerRef.current = setTimeout(() => {
        setReactionOverlay({
          nodeId,
          text,
          emotion,
          stagePosition: options?.stagePosition,
        });
        if (options?.triggerGlow) {
          setTutorGlowKey(Date.now());
        }
        if (shouldPulseHeart) {
          triggerSubtleAffectionPulse();
        }
      }, 260);
    },
    [triggerSubtleAffectionPulse]
  );

  const finalizeSession = useCallback(
    (finalState: SessionState) => {
      soundEngine.stopVoice();
      const totalChecks = finalState.checksTotal;
      const solvedChecks = finalState.checksSolved;
      const firstTryChecks = finalState.checksFirstTry;
      const perfectRun =
        totalChecks === 0 || (firstTryChecks === totalChecks && finalState.mistakes === 0);
      const score =
        totalChecks > 0 ? Math.max(80, Math.round((firstTryChecks / totalChecks) * 100)) : 100;

      const rewardDelta = completeModule({
        trackId: topic.trackId,
        topicId: topic.id,
        moduleType: "vn",
        score,
        perfectRun,
        xpReward: topic.modulesMeta.vn.xpReward,
      });

      const customVerdict = resolveClosingVerdict(graph, finalState);

      setSessionResult({
        totalSteps: finalState.visitedNodeIds.length,
        totalChecks,
        solvedChecks,
        firstTryChecks,
        banterCount: finalState.banterCount,
        mistakes: finalState.mistakes,
        bestStreak: Math.max(bestStreak, finalState.streak),
        customVerdict,
        rewardDelta,
      });
    },
    [bestStreak, completeModule, graph, topic.id, topic.modulesMeta.vn.xpReward, topic.trackId]
  );

  const handleSelectChoice = (choice: StoryChoice) => {
    if (!currentNode) return;
    if (beatDelayTimerRef.current) clearTimeout(beatDelayTimerRef.current);
    setReactionOverlay(null);
    setSnapshots((prev) => [...prev, session]);

    const { state: nextState, affectionEarned } = selectStoryChoice(
      graph,
      session,
      choice,
      activeTutor.name
    );

    if (affectionEarned > 0 && !rewardedNodes[currentNode.id]) {
      setRewardedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
      addAffection(topic.trackId, affectionEarned, 10);
      triggerSubtleAffectionPulse();
    }

    if (nextState.finished) {
      setSession(nextState);
      finalizeSession(nextState);
      return;
    }

    setSession(nextState);
  };

  const handleQuizAttempt = useCallback(
    (optionId: string, wrongCountSoFar: number): boolean => {
      if (!currentNode) return false;
      const evalResult = evaluateQuizAttempt(session, currentNode, optionId, wrongCountSoFar);
      if (!evalResult) return false;

      setSession(evalResult.nextState);
      if (evalResult.nextState.streak > bestStreak) {
        setBestStreak(evalResult.nextState.streak);
      }

      if (evalResult.isCorrect) {
        const now = Date.now();
        setSolvedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
        setBoardHighlightKey(now);
        soundEngine.playCorrectChime();
        let shouldPulse = evalResult.comboTriggered;
        if (evalResult.affectionEarned > 0 && !rewardedNodes[currentNode.id]) {
          setRewardedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
          addAffection(topic.trackId, evalResult.affectionEarned, 10);
          shouldPulse = true;
        }
        scheduleTutorReaction(
          currentNode.id,
          evalResult.feedbackText,
          evalResult.feedbackEmotion,
          shouldPulse,
          {
            stagePosition: evalResult.feedbackStagePosition,
            triggerGlow: true,
          }
        );
      } else {
        const now = Date.now();
        setBoardShakeKey(now);
        setTutorShakeKey(now);
        soundEngine.playWrongThud();
        // Gently lean/zoom closer if the learner makes multiple mistakes
        const repeatErrorZoom: StagePosition | undefined =
          wrongCountSoFar >= 1 ? "close_up" : undefined;
        scheduleTutorReaction(
          currentNode.id,
          evalResult.feedbackText,
          evalResult.feedbackEmotion,
          false,
          { stagePosition: repeatErrorZoom }
        );
      }

      return evalResult.isCorrect;
    },
    [
      addAffection,
      bestStreak,
      currentNode,
      rewardedNodes,
      scheduleTutorReaction,
      session,
      topic.trackId,
    ]
  );

  const handleMathInputAttempt = useCallback(
    (rawValue: string, rawUnit: string | undefined, wrongCountSoFar: number) => {
      if (!currentNode) return { isCorrect: false };
      const evalResult = evaluateMathInputAttempt(
        session,
        currentNode,
        rawValue,
        rawUnit,
        wrongCountSoFar
      );
      if (!evalResult) return { isCorrect: false };

      setSession(evalResult.nextState);
      if (evalResult.nextState.streak > bestStreak) {
        setBestStreak(evalResult.nextState.streak);
      }

      if (evalResult.isCorrect) {
        const now = Date.now();
        setSolvedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
        setBoardHighlightKey(now);
        soundEngine.playCorrectChime();
        let shouldPulse = evalResult.comboTriggered;
        if (evalResult.affectionEarned > 0 && !rewardedNodes[currentNode.id]) {
          setRewardedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
          addAffection(topic.trackId, evalResult.affectionEarned, 10);
          shouldPulse = true;
        }
        scheduleTutorReaction(
          currentNode.id,
          evalResult.feedbackText,
          evalResult.feedbackEmotion,
          shouldPulse,
          {
            stagePosition: evalResult.feedbackStagePosition,
            triggerGlow: true,
          }
        );
      } else {
        const now = Date.now();
        setBoardShakeKey(now);
        setTutorShakeKey(now);
        soundEngine.playWrongThud();
        const repeatErrorZoom: StagePosition | undefined =
          wrongCountSoFar >= 1 ? "close_up" : undefined;
        scheduleTutorReaction(
          currentNode.id,
          evalResult.feedbackText,
          evalResult.feedbackEmotion,
          false,
          { stagePosition: repeatErrorZoom }
        );
      }

      return { isCorrect: evalResult.isCorrect, check: evalResult.answerCheck };
    },
    [
      addAffection,
      bestStreak,
      currentNode,
      rewardedNodes,
      scheduleTutorReaction,
      session,
      topic.trackId,
    ]
  );

  const handleMathRevealSolution = useCallback(() => {
    if (!currentNode) return;
    setSolvedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
    setBoardHighlightKey(Date.now());
    setSession((prev) => ({
      ...prev,
      checksSolved: prev.checksSolved + 1,
      streak: 0,
      reactionBeat: { id: Date.now(), kind: "success", label: "Lösung übernommen" },
    }));
    scheduleTutorReaction(
      currentNode.id,
      "Kein Stress – schau dir die Lösung an der Tafel kurz in Ruhe an. Beim nächsten Mal sitzt der Schritt wie von selbst!",
      "neutral",
      false,
      { stagePosition: "right" }
    );
  }, [currentNode, scheduleTutorReaction]);

  const handleBugHuntAttempt = useCallback(
    (lineNumber: number, wrongCountSoFar: number): boolean => {
      if (!currentNode) return false;
      const evalResult = evaluateBugHuntAttempt(session, currentNode, lineNumber, wrongCountSoFar);
      if (!evalResult) return false;

      setSession(evalResult.nextState);
      if (evalResult.nextState.streak > bestStreak) {
        setBestStreak(evalResult.nextState.streak);
      }

      if (evalResult.isCorrect) {
        const now = Date.now();
        setSolvedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
        setBoardHighlightKey(now);
        soundEngine.playCorrectChime();
        let shouldPulse = evalResult.comboTriggered;
        if (evalResult.affectionEarned > 0 && !rewardedNodes[currentNode.id]) {
          setRewardedNodes((prev) => ({ ...prev, [currentNode.id]: true }));
          addAffection(topic.trackId, evalResult.affectionEarned, 10);
          shouldPulse = true;
        }
        scheduleTutorReaction(
          currentNode.id,
          evalResult.feedbackText,
          evalResult.feedbackEmotion,
          shouldPulse,
          {
            stagePosition: evalResult.feedbackStagePosition,
            triggerGlow: true,
          }
        );
      } else {
        const now = Date.now();
        setBoardShakeKey(now);
        setTutorShakeKey(now);
        soundEngine.playWrongThud();
        const repeatErrorZoom: StagePosition | undefined =
          wrongCountSoFar >= 1 ? "close_up" : undefined;
        scheduleTutorReaction(
          currentNode.id,
          evalResult.feedbackText,
          evalResult.feedbackEmotion,
          false,
          { stagePosition: repeatErrorZoom }
        );
      }

      return evalResult.isCorrect;
    },
    [
      addAffection,
      bestStreak,
      currentNode,
      rewardedNodes,
      scheduleTutorReaction,
      session,
      topic.trackId,
    ]
  );

  const hasUnsolvedInteraction = Boolean(
    currentNode?.interaction && !solvedNodes[currentNode.id]
  );
  const hasPendingChoice = Boolean(
    currentNode?.type === "choice" && currentNode.choices && currentNode.choices.length > 0
  );
  const isBlocked = hasUnsolvedInteraction || hasPendingChoice;

  const handleNext = () => {
    if (isTyping) {
      skipTypewriter();
      return;
    }
    if (isBlocked || !currentNode) return;
    if (beatDelayTimerRef.current) clearTimeout(beatDelayTimerRef.current);

    setReactionOverlay(null);
    setSnapshots((prev) => [...prev, session]);

    const { state: nextState, affectionEarned } = advanceSession(
      graph,
      session,
      activeTutor.name
    );

    if (affectionEarned > 0 && !rewardedNodes[nextState.currentNodeId]) {
      setRewardedNodes((prev) => ({ ...prev, [nextState.currentNodeId]: true }));
      addAffection(topic.trackId, affectionEarned, 5);
      triggerSubtleAffectionPulse();
    }

    if (nextState.finished) {
      setSession(nextState);
      finalizeSession(nextState);
      return;
    }

    setSession(nextState);
  };

  const handleBack = () => {
    if (snapshots.length === 0) return;
    if (beatDelayTimerRef.current) clearTimeout(beatDelayTimerRef.current);
    const previous = snapshots[snapshots.length - 1];
    setSnapshots((prev) => prev.slice(0, -1));
    setReactionOverlay(null);
    setSession(previous);
  };

  const handleReplay = () => {
    if (beatDelayTimerRef.current) clearTimeout(beatDelayTimerRef.current);
    soundEngine.stopVoice();
    setSession(createInitialSessionState(graph, defaultTitle, activeTutor.name));
    setSnapshots([]);
    setSolvedNodes({});
    setRewardedNodes({});
    setReactionOverlay(null);
    setHeartWhisperKey(0);
    setHeartPulseKey(0);
    setHeartLit(false);
    setBoardShakeKey(0);
    setBoardHighlightKey(0);
    setTutorShakeKey(0);
    setTutorGlowKey(0);
    setBestStreak(0);
    setSessionResult(null);
    setLogOpen(false);
  };

  if (sessionResult) {
    return (
      <VnSessionSummary
        topic={topic}
        result={sessionResult}
        onReplay={handleReplay}
      />
    );
  }

  const affection = hydrated ? (state.tutorAffection[activeTutorId] ?? 0) : 0;
  const bond = getBondStatus(affection);
  const progressPct = estimateGraphProgress(graph, session);
  const isFinalNode = !currentNode?.next && !hasPendingChoice;
  const recentLogEntries = session.history.slice(-5);
  const hasActiveInteraction = Boolean(currentNode?.interaction);
  const hasBoardFocus = Boolean(
    currentNode?.boardAction && currentNode.boardAction.mode !== "clear"
  );

  const boardContent = (
    <div className="space-y-3.5">
      {session.boardLines.map((line) => (
        <PersistentBoardLine
          key={line.id}
          line={line}
          accentHex={track.accentHex}
        />
      ))}

      {currentNode?.interaction && (
        <StoryInteractionCard
          key={currentNode.id}
          interaction={currentNode.interaction}
          accentHex={track.accentHex}
          isSolved={Boolean(solvedNodes[currentNode.id])}
          onQuizAttempt={handleQuizAttempt}
          onMathInputAttempt={handleMathInputAttempt}
          onMathRevealSolution={handleMathRevealSolution}
          onBugHuntAttempt={handleBugHuntAttempt}
        />
      )}

      <div ref={boardEndRef} />
    </div>
  );

  const dialogueContent = (
    <div>
      {/* Floating Dialogue Header: Speaker Pill, Pulsing Heart, Mute Toggle & Log */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white shadow-[0_1px_2px_rgba(31,30,29,0.08)]"
            style={{ backgroundColor: activeTutor.accentHex }}
          >
            <span>{currentNode?.speaker ?? activeTutor.name}</span>
          </span>

          {/* Minimalist Subtle Affection Heart */}
          <span
            key={heartPulseKey}
            title={`Bindung · ${bond.title}`}
            aria-label="Bindungs-Feedback"
            className={`inline-flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-500 ${
              heartLit
                ? "animate-dialogue-heart border-[#C26D6A]/65 bg-[#F6EAE9] text-[#C26D6A]"
                : "border-[#EAE2E1] bg-white text-[#D0A5A3]"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 transition-all duration-300 ${
                heartLit ? "fill-[#C26D6A] text-[#C26D6A]" : "fill-transparent"
              }`}
            />
          </span>

          {/* Quiet Combo Spark when streak >= 2 */}
          {session.streak >= 2 && (
            <span className="animate-speech-pop inline-flex items-center gap-1 rounded-full border border-[#E2C9C8] bg-[#FBF4F3] px-2 py-0.5 text-[11px] font-medium text-[#9E4F4C]">
              <Sparkles className="h-3 w-3 text-[#C26D6A]" />
              <span>Im Flow</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isTyping && (
            <span className="hidden text-[11px] font-medium text-[#8C877E] sm:inline">
              Klicken zum Überspringen
            </span>
          )}

          {/* Audio Mute Toggle */}
          <button
            type="button"
            onClick={handleToggleAudioMute}
            aria-pressed={audioMuted}
            aria-label={audioMuted ? "Ton einschalten" : "Ton stummschalten"}
            title={audioMuted ? "Ton einschalten" : "Ton stummschalten"}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
              audioMuted
                ? "border-[#E6E2DA] bg-[#F5F3EE] text-[#8C877E] hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
                : "border-[#E6E2DA] bg-white text-[#6B6860] hover:border-[#C96442]/45 hover:text-[#1F1E1D]"
            }`}
          >
            {audioMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#A09B92]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#C96442]" />
            )}
            <span className="hidden sm:inline">{audioMuted ? "Stumm" : "Ton"}</span>
          </button>

          {/* Discreet Log Button (last 5 spoken beats & formulas) */}
          <button
            type="button"
            onClick={() => setLogOpen(true)}
            aria-label="Verlauf der letzten 5 Sätze öffnen"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-white px-2.5 py-1 text-[11px] font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D]"
          >
            <ScrollText className="h-3.5 w-3.5 text-[#8C877E]" />
            <span>Log</span>
          </button>
        </div>
      </div>

      {/* Clickable Typewriter Dialogue Area */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => {
          if (isTyping) skipTypewriter();
        }}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && isTyping) {
            e.preventDefault();
            skipTypewriter();
          }
        }}
        className="classroom-scroll max-h-[112px] min-h-[58px] cursor-pointer overflow-y-auto rounded-xl border border-[#EBE5DC] bg-white/90 px-4 py-2.5 text-sm leading-relaxed text-[#1F1E1D] transition-colors hover:border-[#D5CFC4] sm:min-h-[64px] sm:py-3 sm:text-[15px]"
      >
        <MathText text={displayedDialogue} />
        {isTyping && (
          <span className="animate-caret ml-0.5 inline-block h-4 w-0.5 bg-[#C96442] align-middle" />
        )}
      </div>

      {/* Branching Choice Buttons */}
      {hasPendingChoice && currentNode?.choices && (
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#6B6860]">
            <MessageCircle className="h-3.5 w-3.5 text-[#C96442]" />
            <span>
              {currentNode.choicePrompt ?? `Wie antwortest du ${activeTutor.firstName}?`}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {currentNode.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => handleSelectChoice(choice)}
                className="group flex items-center justify-between gap-2.5 rounded-xl border border-[#E6E2DA] bg-white/95 px-3.5 py-2.5 text-left text-xs font-medium text-[#1F1E1D] transition-all hover:border-[#C96442]/65 hover:bg-[#FAF9F6] sm:text-sm"
              >
                <span className="min-w-0 flex-1 leading-snug">
                  <MathText text={choice.label} />
                </span>
                {choice.toneTag && (
                  <span className="shrink-0 rounded-full border border-[#E6E2DA] bg-[#FAF9F6] px-2 py-0.5 text-[10px] font-medium text-[#8C877E] transition-colors group-hover:border-[#DFC7B8] group-hover:text-[#B55535]">
                    {choice.toneTag}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#EFEAE1] pt-2.5">
        <button
          type="button"
          onClick={handleBack}
          disabled={snapshots.length === 0}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-xs font-medium text-[#6B6860] transition-colors hover:border-[#D5CFC4] hover:text-[#1F1E1D] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Zurück</span>
        </button>

        <div className="flex items-center gap-2 text-[11px] font-medium text-[#8C877E]">
          <span>
            {session.checksTotal > 0
              ? `${session.checksSolved} / ${session.checksTotal} Tafel-Checks`
              : `Szene ${session.visitedNodeIds.length}`}
          </span>
        </div>

        <button
          type="button"
          onClick={handleNext}
          disabled={!isTyping && isBlocked}
          className="inline-flex items-center gap-2 rounded-xl bg-[#C96442] px-4 py-2 text-xs font-medium text-white shadow-[0_1px_2px_rgba(31,30,29,0.1)] transition-colors hover:bg-[#B55535] disabled:cursor-not-allowed disabled:opacity-45 sm:px-5 sm:text-sm"
        >
          <span>
            {isTyping
              ? "Text überspringen"
              : hasUnsolvedInteraction
                ? "Erst Tafel-Check lösen"
                : hasPendingChoice
                  ? "Antwort wählen"
                  : isFinalNode
                    ? "Hauptstunde abschließen"
                    : "Weiter"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const logOverlay = logOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={() => setLogOpen(false)}
        className="fixed inset-0 bg-[#1F1E1D]/30 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Dialog-Log der letzten 5 Schritte"
        className="animate-micro-bubble relative z-10 flex max-h-[82vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#FAF9F6] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E6E2DA] bg-white px-5 py-3.5">
          <div className="flex items-center gap-2">
            <ScrollText className="h-4 w-4 text-[#C96442]" />
            <h3 className="font-serif text-base font-semibold text-[#1F1E1D]">
              Gesprächs-Log (letzte {recentLogEntries.length} Schritte)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setLogOpen(false)}
            aria-label="Log schließen"
            className="rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] p-1 text-[#6B6860] transition-colors hover:text-[#1F1E1D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {recentLogEntries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-[#E6E2DA] bg-white p-3.5 text-xs leading-relaxed text-[#1F1E1D]"
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-semibold" style={{ color: activeTutor.accentHex }}>
                  {entry.speaker}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#1F1E1D] sm:text-sm">
                <MathText text={entry.text} />
              </p>
              {entry.boardSnippet && (
                <div className="mt-2 rounded-lg border border-[#ECE8E0] bg-[#FAF9F6] px-3 py-1.5 text-[11px] text-[#6B6860]">
                  <span className="mr-1.5 font-semibold text-[#8C877E]">Tafel:</span>
                  <MathText text={entry.boardSnippet} />
                </div>
              )}
              {entry.playerChoiceLabel && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#E6C7BA] bg-[#F7ECE7] px-2.5 py-0.5 text-[11px] font-medium text-[#9A4B32]">
                  <span>Deine Antwort:</span>
                  <span>{entry.playerChoiceLabel}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <ClassroomStage
      backHref={`/gebiet/${topic.trackId}/${topic.id}`}
      backLabel="Lektion"
      trackName={track.name}
      levelLabel={levelLabel}
      accentHex={track.accentHex}
      episodeTitle={graph.episodeTitle ?? topic.title}
      boardTitle={session.boardTitle}
      progressLabel={`Szene ${session.visitedNodeIds.length}`}
      progressPercent={progressPct}
      reactionBeat={session.reactionBeat}
      tutorId={activeTutorId}
      emotion={activeEmotion}
      stagePosition={activeStagePosition}
      bondTier={bond.tier}
      heartWhisperKey={heartWhisperKey}
      resetKey={session.currentNodeId}
      boardShakeKey={boardShakeKey}
      boardHighlightKey={boardHighlightKey}
      tutorShakeKey={tutorShakeKey}
      tutorGlowKey={tutorGlowKey}
      hasActiveInteraction={hasActiveInteraction}
      hasBoardFocus={hasBoardFocus}
      boardContent={boardContent}
      dialogueContent={dialogueContent}
      overlay={logOverlay}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Persistent Animated Whiteboard Line Renderer                               */
/* -------------------------------------------------------------------------- */

function PersistentBoardLine({
  line,
  accentHex,
}: {
  line: StoryBoardLine;
  accentHex: string;
}) {
  const isHighlighted = line.status === "highlight";
  const isError = line.status === "error";

  const statusWrapperClass = isError
    ? "border-[#C96442]/70 bg-[#FDF3EF]"
    : isHighlighted
      ? "animate-board-highlight border-[#9FC0AD] bg-[#F3F8F5]"
      : "border-[#E6E2DA] bg-[#FDFCFB]";

  return (
    <div className="animate-board-in">
      {line.kind === "heading" && (
        <div className="flex items-center gap-2.5 pb-0.5">
          <span
            className="h-5 w-1 rounded-full"
            style={{ backgroundColor: accentHex }}
          />
          <h3 className="font-serif text-lg font-semibold tracking-tight text-[#1F1E1D] sm:text-xl">
            <MathText text={line.content} />
          </h3>
        </div>
      )}

      {line.kind === "formula" && (
        <FormulaBlock
          latex={line.content}
          label={line.label}
          accentHex={isError ? "#C96442" : isHighlighted ? "#4F7A65" : accentHex}
          className={
            isError
              ? "border-[#C96442]/70 bg-[#FDF3EF]"
              : isHighlighted
                ? "animate-board-highlight border-[#B9D3C4] bg-[#F6FAF7]"
                : "border-[#E6E2DA] bg-white"
          }
        />
      )}

      {line.kind === "step" && (
        <div className={`rounded-xl border px-4 py-3 transition-colors ${statusWrapperClass}`}>
          {(line.label || isError) && (
            <div className="mb-1 flex items-center justify-between gap-2">
              {line.label && (
                <span
                  className="text-[11px] font-semibold tracking-wide uppercase"
                  style={{ color: isError ? "#B55535" : isHighlighted ? "#3F6351" : accentHex }}
                >
                  {line.label}
                </span>
              )}
              {isError && (
                <span className="rounded-full bg-[#C96442] px-2 py-0.5 text-[10px] font-semibold text-white">
                  Fehlerstelle
                </span>
              )}
            </div>
          )}
          <div className="text-sm leading-relaxed text-[#1F1E1D]">
            <MathText text={line.content} />
          </div>
        </div>
      )}

      {line.kind === "sketch" && (
        <div
          className={`rounded-xl border border-dashed px-4 py-3.5 transition-colors ${
            isError
              ? "border-[#C96442]/70 bg-[#FDF3EF]"
              : isHighlighted
                ? "animate-board-highlight border-[#8EB69F] bg-[#F3F8F5]"
                : "border-[#D5CFC4] bg-[#FAF9F6]"
          }`}
        >
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#6B6860] uppercase">
            <PenTool className="h-3.5 w-3.5 text-[#8C877E]" />
            <span>{line.label ?? "Tafel-Skizze"}</span>
          </div>
          <div className="text-xs leading-relaxed text-[#1F1E1D] sm:text-sm">
            <MathText text={line.content} />
          </div>
        </div>
      )}

      {line.kind === "merksatz" && (
        <div
          className={`rounded-xl border px-4 py-3.5 transition-colors ${
            isError
              ? "border-[#C96442]/70 bg-[#FDF3EF]"
              : "border-[#E7D5B3] bg-[#FAF3E6]"
          }`}
        >
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-[#8F5E1B] uppercase">
            <Lightbulb className="h-3.5 w-3.5 text-[#B87B28]" />
            <span>{line.label ?? "Merksatz"}</span>
          </div>
          <div className="text-xs leading-relaxed text-[#1F1E1D] sm:text-sm">
            <MathText text={line.content} />
          </div>
        </div>
      )}
    </div>
  );
}
