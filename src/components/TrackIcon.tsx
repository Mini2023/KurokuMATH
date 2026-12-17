import React from "react";
import { Axis3d, BarChart3, Orbit, Radical, Sigma } from "lucide-react";
import type { TrackId } from "@/types/learning";

interface TrackIconProps {
  trackId: TrackId;
  className?: string;
}

export function TrackIcon({ trackId, className = "h-5 w-5" }: TrackIconProps) {
  switch (trackId) {
    case "grundlagen":
      return <Radical className={className} />;
    case "analysis":
      return <Sigma className={className} />;
    case "lineare-algebra":
      return <Axis3d className={className} />;
    case "stochastik":
      return <BarChart3 className={className} />;
    case "angewandte-quanten":
      return <Orbit className={className} />;
  }
}
