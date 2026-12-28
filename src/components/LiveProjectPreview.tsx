"use client";

import { ExternalLink, MonitorPlay } from "lucide-react";

type LiveProjectPreviewProps = {
  title: string;
  url: string;
  className?: string;
  compact?: boolean;
};

export default function LiveProjectPreview({
  title,
  url,
  className = "",
  compact = false,
}: LiveProjectPreviewProps) {
  if (!url) {
    return (
      <div className={`relative flex items-center justify-center overflow-hidden rounded-[inherit] border border-black/10 bg-[#f4f2ef] text-[#737373] ${compact ? "h-48" : "min-h-[22rem]"} ${className}`}>
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <MonitorPlay className="h-7 w-7" />
          <span className="text-sm font-medium">Live preview unavailable</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`group/live relative isolate overflow-hidden rounded-[inherit] bg-[#f1f0ed] ${compact ? "h-52 sm:h-60" : "h-[clamp(20rem,52vw,38rem)]"} ${className}`}>
      <iframe
        src={url}
        title={`Live website preview: ${title}`}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="fullscreen"
        className="h-full w-full border-0 bg-white"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/45 to-transparent px-4 py-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-[0.65rem] font-semibold tracking-[0.16em] text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          LIVE PREVIEW
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${title} in a new tab`}
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/60"
        >
          Open site <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
