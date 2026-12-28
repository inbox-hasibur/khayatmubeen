"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ZoomIn, ZoomOut, RotateCcw, X } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function ImageViewerModal() {
  const { lang, imageViewer, closeImageViewer } = useStore();
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(1);
  }, [imageViewer?.src]);

  useEffect(() => {
    if (!imageViewer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeImageViewer();
      if (e.key === "+" || e.key === "=") setScale((s) => Math.min(4, s + 0.35));
      if (e.key === "-") setScale((s) => Math.max(1, s - 0.35));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [imageViewer, closeImageViewer]);

  if (!imageViewer) return null;

  const zoomIn = () => setScale((s) => Math.min(4, +(s + 0.5).toFixed(2)));
  const zoomOut = () => setScale((s) => Math.max(1, +(s - 0.5).toFixed(2)));
  const reset = () => setScale(1);

  return (
    <div
      className="fixed inset-0 z-[120] flex flex-col bg-black/95 text-ivory backdrop-blur-md"
      onWheel={(e) => {
        if (e.deltaY < 0) zoomIn();
        else zoomOut();
      }}
    >
      {/* Top Bar with prominent Top-Left Back Button */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-4 py-3 sm:px-6">
        <button
          type="button"
          id="image-viewer-back"
          onClick={closeImageViewer}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-ivory transition hover:border-gold hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{lang === "ar" ? "رجوع" : "Back"}</span>
        </button>

        <p className="hidden max-w-md truncate text-xs text-sand/85 sm:block">
          {imageViewer.alt}
        </p>

        <button
          type="button"
          aria-label="Close image viewer"
          onClick={closeImageViewer}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ivory transition hover:border-gold hover:text-gold"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable/Pannable Full-Screen Zoom Stage */}
      <div className="flex flex-1 items-center justify-center overflow-auto p-4">
        <img
          src={imageViewer.src}
          alt={imageViewer.alt}
          onDoubleClick={() => setScale((s) => (s > 1 ? 1 : 2.2))}
          className="max-h-[82vh] max-w-full cursor-zoom-in select-none object-contain transition-transform duration-200 ease-out"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* Bottom Zoom Controls */}
      <div className="flex items-center justify-center gap-3 border-t border-white/10 bg-black/70 px-4 py-3">
        <button
          type="button"
          onClick={zoomOut}
          disabled={scale <= 1}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ivory transition hover:border-gold disabled:opacity-35"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <span className="min-w-[54px] text-center text-xs font-semibold tabular-nums text-gold">
          {Math.round(scale * 100)}%
        </span>
        <button
          type="button"
          onClick={zoomIn}
          disabled={scale >= 4}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ivory transition hover:border-gold disabled:opacity-35"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] text-sand/85 transition hover:border-gold hover:text-gold"
        >
          <RotateCcw className="h-3 w-3" />
          <span>{lang === "ar" ? "إعادة" : "Reset"}</span>
        </button>
      </div>
    </div>
  );
}
