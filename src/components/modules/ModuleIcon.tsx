import React from "react";
import { Bug, Calculator, ListChecks, Presentation, Timer } from "lucide-react";
import type { ModuleType } from "@/types/learning";

interface ModuleIconProps {
  type: ModuleType;
  className?: string;
}

export function ModuleIcon({ type, className = "h-4 w-4" }: ModuleIconProps) {
  switch (type) {
    case "vn":
      return <Presentation className={className} />;
    case "quiz":
      return <ListChecks className={className} />;
    case "calc":
      return <Calculator className={className} />;
    case "bughunt":
      return <Bug className={className} />;
    case "drill":
      return <Timer className={className} />;
  }
}

export function getModuleAccentStyles(type: ModuleType): {
  pillBg: string;
  iconBg: string;
} {
  switch (type) {
    case "vn":
      return {
        pillBg: "border-[#E6E2DA] bg-[#F5F3EE] text-[#1F1E1D]",
        iconBg: "bg-[#F5F3EE] text-[#4A6B82]",
      };
    case "quiz":
      return {
        pillBg: "border-[#E6E2DA] bg-[#F5F3EE] text-[#1F1E1D]",
        iconBg: "bg-[#EDF3F0] text-[#4F7A65]",
      };
    case "calc":
      return {
        pillBg: "border-[#E6E2DA] bg-[#F5F3EE] text-[#1F1E1D]",
        iconBg: "bg-[#F1EFF6] text-[#635A8A]",
      };
    case "bughunt":
      return {
        pillBg: "border-[#E6E2DA] bg-[#F5F3EE] text-[#1F1E1D]",
        iconBg: "bg-[#FAF3E6] text-[#B87B28]",
      };
    case "drill":
      return {
        pillBg: "border-[#E6E2DA] bg-[#F5F3EE] text-[#1F1E1D]",
        iconBg: "bg-[#F7ECE7] text-[#C96442]",
      };
  }
}
