"use client";

import React from "react";
import { X, BookMarked } from "lucide-react";
import { getChapters, BOOK_TITLE, BOOK_AUTHOR } from "@/lib/bookData";

interface TableOfContentsProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: number;
  onGoToPage: (pageIndex: number) => void;
}

export default function TableOfContents({
  isOpen,
  onClose,
  currentPage,
  onGoToPage,
}: TableOfContentsProps) {
  const chapters = getChapters();

  const handleChapterClick = (pageIndex: number) => {
    onGoToPage(pageIndex);
    onClose();
  };

  // Determine which chapter is active based on current page
  const activeChapter = (() => {
    let active = 0;
    for (let i = 0; i < chapters.length; i++) {
      if (currentPage >= chapters[i].pageIndex) {
        active = i;
      }
    }
    return active;
  })();

  return (
    <>
      {/* Overlay */}
      <div
        className={`toc-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <nav
        className={`toc-panel ${isOpen ? "open" : ""}`}
        aria-label="Table of Contents"
        role="navigation"
      >
        {/* Header */}
        <div
          style={{
            padding: "28px 24px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h2
              className="font-display"
              style={{
                fontSize: "1.1rem",
                color: "var(--color-accent-glow)",
                margin: 0,
                fontWeight: 600,
              }}
            >
              {BOOK_TITLE}
            </h2>
            <p
              className="font-ui"
              style={{
                fontSize: "0.7rem",
                color: "rgba(255,255,255,0.35)",
                margin: "4px 0 0",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              by {BOOK_AUTHOR}
            </p>
          </div>
          <button
            className="control-btn"
            onClick={onClose}
            aria-label="Close table of contents"
            style={{ width: "32px", height: "32px" }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Section label */}
        <div
          style={{
            padding: "16px 24px 8px",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.25)",
          }}
          className="font-ui"
        >
          Chapters
        </div>

        {/* Chapter list */}
        <div style={{ padding: "0 0 24px" }}>
          {/* Cover */}
          <div
            className={`toc-item ${currentPage === 0 ? "active" : ""}`}
            onClick={() => handleChapterClick(0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleChapterClick(0)}
          >
            <BookMarked size={14} style={{ opacity: 0.5, flexShrink: 0 }} />
            <span>Cover</span>
            <span className="toc-page-num">i</span>
          </div>

          {/* Chapters */}
          {chapters.map((ch, index) => (
            <div
              key={ch.chapterNumber}
              className={`toc-item ${index === activeChapter && currentPage > 0 ? "active" : ""}`}
              onClick={() => handleChapterClick(ch.pageIndex)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleChapterClick(ch.pageIndex)}
            >
              <span
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  border: "1px solid rgba(201, 169, 110, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.65rem",
                  flexShrink: 0,
                  color: "var(--color-gold-dim)",
                }}
                className="font-ui"
              >
                {ch.chapterNumber}
              </span>
              <span>{ch.chapterTitle}</span>
              <span className="toc-page-num">{ch.pageIndex - 1}</span>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}
