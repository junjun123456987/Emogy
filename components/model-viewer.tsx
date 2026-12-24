"use client";

import { Box } from "lucide-react";
import { createElement, useEffect, useState } from "react";
import { asset } from "@/components/ui";

type ModelViewerProps = {
  src: string;
  alt: string;
  loadingLabel: string;
};

export function ModelViewer({ src, alt, loadingLabel }: ModelViewerProps) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    import("@google/model-viewer")
      .then(() => { if (active) setReady(true); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, []);

  return (
    <div className="relative min-h-[340px] w-full overflow-hidden rounded-[24px] bg-lilac md:min-h-[440px]">
      {!ready && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-lilac text-navy/55">
          <div className="flex items-center gap-3 px-6 text-center text-xs font-bold">{failed ? alt : <><Box size={20} className="animate-pulse" />{loadingLabel}</>}</div>
        </div>
      )}
      {createElement("model-viewer", {
        src: asset(src),
        alt,
        "camera-controls": true,
        "auto-rotate": true,
        "auto-rotate-delay": 600,
        "rotation-per-second": "16deg",
        "interaction-prompt": "auto",
        "touch-action": "pan-y",
        "shadow-intensity": "0.85",
        exposure: "1.1",
        "draco-decoder": asset("/draco/"),
        loading: "lazy",
        reveal: "auto",
        style: { width: "100%", height: "100%", minHeight: "340px", backgroundColor: "transparent" },
      })}
    </div>
  );
}
