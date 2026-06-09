"use client";

import React from "react";
import { ChevronLeft, ChevronRight, BookOpen, Maximize2, Minimize2, List } from "lucide-react";

interface BookControlsProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onToggleToc: () => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
}

export default function BookControls({
  currentPage,
  totalPages,
  onPrev,
  onNext,
  onToggleToc,
  onToggleFullscreen,
  isFullscreen,
}: BookControlsProps) {
  const progress = totalPages > 0 ? (currentPage / (totalPages - 1)) * 100 : 0;
  const isFirstPage = currentPage === 0;
  const isLastPage = currentPage >= totalPages - 1;

  return (
    <>
      {/* Reading progress bar */}
      <div
        className="reading-progress"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      {/* Control bar */}
      <div
        className="glass-panel"
        style={{
          position: "fixed",
          bottom: "24px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 16px",
          borderRadius: "9999px",
        }}
      >
        {/* TOC button */}
        <button
          className="control-btn"
          onClick={onToggleToc}
          title="Table of Contents"
          aria-label="Toggle table of contents"
        >
          <List size={18} />
        </button>

        {/* Divider */}
        <div style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.1)", margin: "0 4px" }} />

        {/* Prev */}
        <button
          className={`control-btn ${isFirstPage ? "disabled" : ""}`}
          onClick={onPrev}
          title="Previous page"
          aria-label="Previous page"
          disabled={isFirstPage}
        >
          <ChevronLeft size={20} />
        </button>

        {/* Page indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "0 8px",
            minWidth: "80px",
            justifyContent: "center",
          }}
        >
          <BookOpen size={14} style={{ opacity: 0.5, color: "var(--color-accent)" }} />
          <span
            className="font-ui"
            style={{
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.05em",
              whiteSpace: "nowrap",
            }}
          >
            {currentPage === 0 ? "Cover" : `${currentPage} / ${totalPages - 1}`}
          </span>
        </div>

        {/* Next */}
        <button
          className={`control-btn ${isLastPage ? "disabled" : ""}`}
          onClick={onNext}
          title="Next page"
          aria-label="Next page"
          disabled={isLastPage}
        >
          <ChevronRight size={20} />
        </button>

        {/* Divider */}
        <div style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.1)", margin: "0 4px" }} />

        {/* Fullscreen */}
        <button
          className="control-btn"
          onClick={onToggleFullscreen}
          title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </button>
      </div>
    </>
  );
}
