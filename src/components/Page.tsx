"use client";

import React from "react";
import type { BookPage } from "@/lib/bookData";

interface PageFaceProps {
  page: BookPage;
  pageIndex: number;
  totalPages: number;
  isFrontFace: boolean;
}

/**
 * Renders the HTML content for one page face.
 *
 * IMPORTANT: With the page-flip library managing the 3D flip animation,
 * we must NOT apply rotateY / backface-visibility here — the library
 * handles all orientation transforms itself. Each .pf-page div is a
 * flat, face-up page; page-flip clones and positions them during the flip.
 */
export default function PageFace({ page, pageIndex, totalPages, isFrontFace }: PageFaceProps) {

  // ── Front Cover ─────────────────────────────────────────────────────────────
  if (page.type === "cover" && isFrontFace) {
    return (
      <div className="page-face cover-front">
        <div className="cover-texture" />
        <div className="cover-border-inlay" />
        <div
          style={{
            display:        "flex",
            flexDirection:  "column",
            alignItems:     "center",
            justifyContent: "center",
            height:         "100%",
            padding:        "40px 30px",
            position:       "relative",
            zIndex:         2,
          }}
        >
          {/* Decorative top rule */}
          <div
            style={{
              width:      "40px",
              height:     "2px",
              background: "linear-gradient(to right, transparent, var(--color-gold), transparent)",
              marginBottom: "24px",
            }}
          />
          <h1 className="cover-title">{page.title}</h1>
          {page.subtitle && <p className="cover-subtitle">{page.subtitle}</p>}

          {/* Decorative diamond */}
          <div
            style={{
              width:     "8px",
              height:    "8px",
              border:    "1px solid var(--color-gold-dim)",
              transform: "rotate(45deg)",
              margin:    "28px 0",
              opacity:   0.6,
            }}
          />

          {page.author && <p className="cover-author">{page.author}</p>}
        </div>
      </div>
    );
  }

  // ── Inside Front Cover (back face of page 0, shown after first flip) ────────
  if (page.type === "cover" && !isFrontFace) {
    return (
      <div className={`page-face page-inner ${pageIndex % 2 === 0 ? 'page-right' : 'page-left'}`}>
        <div className="page-content-inner" style={{ justifyContent: "center", alignItems: "center" }}>
          <p
            className="font-body"
            style={{
              color:      "var(--color-ink-light)",
              fontStyle:  "italic",
              textAlign:  "center",
              lineHeight: 2,
              fontSize:   "0.85rem",
              maxWidth:   "300px",
            }}
          >
            For everyone who has ever lost themselves in a book — and found themselves there too.
          </p>
        </div>
      </div>
    );
  }

  // ── Inside Back Cover (front face of last page) ──────────────────────────────
  if (page.type === "backcover" && isFrontFace) {
    return (
      <div className={`page-face page-inner ${pageIndex % 2 === 0 ? 'page-right' : 'page-left'}`}>
        <div className="page-content-inner" style={{ justifyContent: "center", alignItems: "center" }}>
          <p
            className="font-display"
            style={{
              color:      "var(--color-ink-light)",
              fontStyle:  "italic",
              textAlign:  "center",
              lineHeight: 2,
              fontSize:   "1rem",
            }}
          >
            — Finis —
          </p>
        </div>
      </div>
    );
  }

  // ── Back Cover ───────────────────────────────────────────────────────────────
  if (page.type === "backcover" && !isFrontFace) {
    return (
      <div className="page-face cover-back">
        <div className="cover-texture" />
        <div className="cover-border-inlay" />
        <div
          style={{
            display:        "flex",
            flexDirection:  "column",
            alignItems:     "center",
            justifyContent: "center",
            height:         "100%",
            padding:        "40px 30px",
            position:       "relative",
            zIndex:         2,
          }}
        >
          {page.content && (
            <p
              className="font-body"
              style={{
                color:      "rgba(212, 165, 116, 0.6)",
                fontStyle:  "italic",
                textAlign:  "center",
                lineHeight: 1.8,
                maxWidth:   "280px",
                fontSize:   "0.9rem",
              }}
            >
              {page.content}
            </p>
          )}

          <div
            style={{
              width:      "40px",
              height:     "2px",
              background: "linear-gradient(to right, transparent, var(--color-gold-dim), transparent)",
              margin:     "24px 0",
            }}
          />

          {page.title && (
            <p
              className="font-display"
              style={{
                color:         "var(--color-gold-dim)",
                fontSize:      "0.85rem",
                letterSpacing: "0.1em",
              }}
            >
              {page.title}
            </p>
          )}
          {page.author && (
            <p className="cover-author" style={{ marginTop: "6px" }}>
              {page.author}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ── Regular Content Page ─────────────────────────────────────────────────────
  return (
    <div className={`page-face page-content-face ${pageIndex % 2 === 0 ? 'page-right' : 'page-left'}`}>
      <div className="page-content-inner">

        {/* Chapter start decoration */}
        {page.isChapterStart && isFrontFace && (
          <>
            <div className="chapter-ornament">
              <span>Chapter {page.chapterNumber}</span>
            </div>
            <h2
              className="font-display"
              style={{
                fontSize:     "1.5rem",
                fontWeight:   700,
                color:        "var(--color-ink)",
                marginBottom: "20px",
                lineHeight:   1.3,
              }}
            >
              {page.chapterTitle}
            </h2>
            <div
              style={{
                width:        "50px",
                height:       "1px",
                background:   "linear-gradient(to right, var(--color-gold-dim), transparent)",
                marginBottom: "20px",
              }}
            />
          </>
        )}

        {/* Body text */}
        {page.content && (
          <div
            className={`font-body ${page.isChapterStart && isFrontFace ? "drop-cap" : ""}`}
            style={{
              fontSize:   "1.05rem",
              lineHeight: 1.65,
              color:      "var(--color-ink)",
              flex:       1,
              whiteSpace: "pre-line",
              textAlign:  "justify",
              hyphens:    "auto",
              letterSpacing: "0.2px",
            }}
          >
            {page.content}
          </div>
        )}
      </div>

      {/* Page number (skip cover pages) */}
      {pageIndex > 1 && pageIndex < totalPages - 2 && (
        <div className="page-number">{pageIndex - 1}</div>
      )}
    </div>
  );
}
