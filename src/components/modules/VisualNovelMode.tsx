"use client";

import React from "react";
import type { TopicData } from "@/types/learning";
import { VisualNovelStage } from "./VisualNovelStage";

interface VisualNovelModeProps {
  topic: TopicData;
}

/**
 * Compatibility wrapper delegating directly to the Engine v2 `<VisualNovelStage />`.
 */
export function VisualNovelMode({ topic }: VisualNovelModeProps) {
  return <VisualNovelStage topic={topic} />;
}
