"use client";

import React, { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { sampleBookData } from "@/lib/bookData";
import PageFace from "./Page";
import BookControls from "./BookControls";
import TableOfContents from "./TableOfContents";

/**
 * FlipBook — uses the page-flip library for realistic paper-curl animation.
 *
 * Each page is a flat div rendered by React. The page-flip library (StPageFlip)
 * wraps them and provides:
 *   - Realistic paper bend / curve during the flip arc
 *   - Dynamic gradient shadows on both pages during the turn
 *   - Momentum-based drag motion
 *
 * Multi-page jumps use staggered flipNext / flipPrev calls so you see
 * each intermediate sheet cascade past.
 */

// ── Constants ────────────────────────────────────────────────────
// Pair consecutive BookPage items into sheets (front + back)
interface Sheet {
  frontPage: (typeof sampleBookData)[number];
  backPage: (typeof sampleBookData)[number] | null;
  frontIndex: number;
  backIndex: number | null;
}

function buildSheets(): Sheet[] {
  const sheets: Sheet[] = [];
  for (let i = 0; i < sampleBookData.length; i += 2) {
    sheets.push({
      frontPage: sampleBookData[i],
      backPage: i + 1 < sampleBookData.length ? sampleBookData[i + 1] : null,
      frontIndex: i,
      backIndex: i + 1 < sampleBookData.length ? i + 1 : null,
    });
  }
  return sheets;
}

// ── Constants ────────────────────────────────────────────────────
// Single flip animation duration (passed to the library)
const FLIP_DURATION_MS = 650;
// Stagger parameters for custom CSS 3D cascade
const CASCADING_FLIP_DURATION_MS = 600;
const CASCADING_STAGGER_DELAY_MS = 120;

// Helper to convert page index to sheet index
const pageToSheet = (page: number) => Math.floor((page + 1) / 2);

// Helper to convert sheet index to page index
const sheetToPage = (sheet: number) => {
  if (sheet <= 0) return 0;
  if (sheet >= 11) return 21; // Clamp to max cover page index (21)
  return 2 * sheet - 1;
};

// ── Component ────────────────────────────────────────────────────
export default function FlipBook() {
  const sheets = useMemo(() => buildSheets(), []);
  // DOM ref for the page-flip container
  const bookRef = useRef<HTMLDivElement>(null);
  // The PageFlip instance
  const pfRef = useRef<any>(null);

  // Current page index as reported by the page-flip library (0 … totalPages-1)
  const [currentPageIdx, setCurrentPageIdx] = useState(0);
  const [isAnimating, setIsAnimating]       = useState(false);
  const [isPageTurning, setIsPageTurning]   = useState(false);
  const [tocOpen, setTocOpen]               = useState(false);
  const [isFullscreen, setIsFullscreen]     = useState(false);
  const [pfReady, setPfReady]               = useState(false);

  // Cascade navigation state
  const [isCascading, setIsCascading] = useState(false);
  const [cascadeCurrentSheet, setCascadeCurrentSheet] = useState(0);
  const cascadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Derived closed/open states
  const totalPages = sampleBookData.length;
  const isClosedFront = currentPageIdx === 0 && !isCascading && !isPageTurning;
  const isClosedBack = currentPageIdx === totalPages - 1 && !isCascading && !isPageTurning;
  const isBookClosed = isClosedFront || isClosedBack;

  // Audio
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    audioRef.current = new Audio("/sounds/page-flip.mp3");
    audioRef.current.volume = 0.5;
  }, []);
  const playFlipSound = useCallback(() => {
    if (!audioRef.current) return;
    const clone = audioRef.current.cloneNode() as HTMLAudioElement;
    clone.playbackRate = 0.82 + Math.random() * 0.36;
    clone.volume       = 0.28 + Math.random() * 0.28;
    clone.play().catch(() => {});
  }, []);

  // Book dimensions — responsive
  // In landscape (two-page spread) mode, `w` is ONE page's width.
  // Total book spread = w * 2.
  const [dims, setDims] = useState({ w: 360, h: 520 });
  useEffect(() => {
    const calc = () => {
      // Half the viewport width minus padding, capped so the full spread fits
      const w = Math.min(380, Math.max(220, (window.innerWidth - 80) * 0.42));
      setDims({ w: Math.round(w), h: Math.round(w * 1.45) });
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  // ── Initialise page-flip ────────────────────────────────────────
  useEffect(() => {
    if (!bookRef.current) return;

    let pf: any = null;
    let destroyed = false;

    const init = async () => {
      // Dynamic import keeps it client-only (no SSR)
      const mod = await import("page-flip");
      const PageFlip = mod.PageFlip ?? (mod as any).default;
      if (!PageFlip || !bookRef.current || destroyed) return;

      pf = new PageFlip(bookRef.current, {
        width:              dims.w,
        height:             dims.h,
        size:               "fixed",
        minWidth:           180,
        minHeight:          252,
        maxWidth:           420,
        maxHeight:          609,
        showCover:          true,   // first/last pages render as full-width covers
        flippingTime:       FLIP_DURATION_MS,
        usePortrait:        false,  // LANDSCAPE: shows left + right pages simultaneously
        startPage:          0,
        drawShadow:         true,   // gradient shadow sweeps during curl
        maxShadowOpacity:   0.6,
        useMouseEvents:     true,
        swipeDistance:      28,
        mobileScrollSupport: false,
        clickEventForward:  true,
        autoSize:           false,
      });

      // Load all .pf-page elements from our rendered DOM
      const pages = bookRef.current.querySelectorAll<HTMLElement>(".pf-page");
      pf.loadFromHTML(pages);

      // Sync state whenever a flip completes
      pf.on("flip", (e: { data: number }) => {
        setCurrentPageIdx(e.data);
        playFlipSound();
      });

      // Sync isAnimating and isPageTurning flag with active state
      pf.on("changeState", (e: { data: string }) => {
        setIsAnimating(e.data !== "read");
        setIsPageTurning(e.data === "flipping" || e.data === "user_fold");
      });

      pfRef.current = pf;
      setPfReady(true);
    };

    // Short delay so React has flushed the DOM
    const t = setTimeout(init, 120);

    return () => {
      destroyed = true;
      clearTimeout(t);
      if (pf) {
        try {
          // Put the .pf-page elements back to parent before unmount/rebuild
          pf.clear();
          // Stub the remove method so page-flip doesn't delete the container
          pf.block = { remove: () => {} };
          pf.destroy();
        } catch (err) {
          console.warn("Error destroying PageFlip:", err);
        }
      }
      pfRef.current = null;
      setPfReady(false);
      if (cascadeIntervalRef.current) clearInterval(cascadeIntervalRef.current);
    };
    // Re-init when dimensions change (responsive resize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dims]);

  // Core navigation: jump to a page with hybrid mechanism ──
  const goToSheet = useCallback(
    (targetPage: number) => {
      const pf = pfRef.current;
      if (!pf || isAnimating || isCascading) return;

      const clampedPage = Math.max(0, Math.min(targetPage, totalPages - 1));
      if (clampedPage === currentPageIdx) return;

      const sA = pageToSheet(currentPageIdx);
      const sB = pageToSheet(clampedPage);
      const steps = Math.abs(sB - sA);

      if (steps === 0) {
        // Same sheet (clicking details on same spread), just turn to page instantly
        pf.turnToPage(clampedPage);
        setCurrentPageIdx(clampedPage);
        return;
      }

      if (steps === 1) {
        // Single sheet flip: use library paper curl animation
        setIsAnimating(true);
        const dir = sB > sA ? 1 : -1;
        if (dir > 0) pf.flipNext("bottom");
        else         pf.flipPrev("bottom");
      } else {
        // Multi-sheet jump: use staggered CSS 3D cascade overlay (rigid flip style)
        setIsCascading(true);
        setCascadeCurrentSheet(sA);

        const dir = sB > sA ? 1 : -1;
        let currentS = sA;

        if (cascadeIntervalRef.current) {
          clearInterval(cascadeIntervalRef.current);
        }

        cascadeIntervalRef.current = setInterval(() => {
          currentS += dir;
          setCascadeCurrentSheet(currentS);
          playFlipSound();

          if (currentS === sB) {
            if (cascadeIntervalRef.current) {
              clearInterval(cascadeIntervalRef.current);
              cascadeIntervalRef.current = null;
            }

            // Wait for final sheet flip rotation to complete
            setTimeout(() => {
              pf.turnToPage(clampedPage);
              setCurrentPageIdx(clampedPage);
              setIsCascading(false);
            }, CASCADING_FLIP_DURATION_MS);
          }
        }, CASCADING_STAGGER_DELAY_MS);
      }
    },
    [currentPageIdx, isAnimating, isCascading, totalPages, playFlipSound]
  );

  const goNext = useCallback(() => {
    const sA = pageToSheet(currentPageIdx);
    goToSheet(sheetToPage(sA + 1));
  }, [currentPageIdx, goToSheet]);

  const goPrev = useCallback(() => {
    const sA = pageToSheet(currentPageIdx);
    goToSheet(sheetToPage(sA - 1));
  }, [currentPageIdx, goToSheet]);

  // From TOC: jump directly to a raw page index
  const goToBookPage = useCallback(
    (pageIndex: number) => goToSheet(pageIndex),
    [goToSheet]
  );

  // ── Keyboard ────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); goNext(); }
      if (e.key === "ArrowLeft")                    { e.preventDefault(); goPrev(); }
      if (e.key === "Escape" && tocOpen)              setTocOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, tocOpen]);

  // ── Touch / swipe (supplement the library's built-in touch) ────
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);
  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx  = e.changedTouches[0].clientX - touchStart.current.x;
    const dy  = e.changedTouches[0].clientY - touchStart.current.y;
    const adx = Math.abs(dx);
    const ady = Math.abs(dy);
    if (adx > 50 && adx > ady * 1.2) {
      if (dx < 0) goNext();
      else        goPrev();
    }
    touchStart.current = null;
  }, [goNext, goPrev]);

  // ── Fullscreen ──────────────────────────────────────────────────
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else                             document.exitFullscreen();
  }, []);
  useEffect(() => {
    const h = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  // Memoize static pages to prevent React from reconciling and resetting library inline style mutations
  const memoizedPages = useMemo(() => {
    return sampleBookData.map((page, index) => (
      <div
        key={page.id}
        className="pf-page"
        data-page-index={index}
        data-last-page={index === totalPages - 1 ? "true" : undefined}
      >
        <PageFace
          page={page}
          pageIndex={index}
          totalPages={totalPages}
          isFrontFace={index % 2 === 0}
        />
      </div>
    ));
  }, [totalPages]);

  // ── Render ──────────────────────────────────────────────────────
  return (
    <>
      {/* ── Table of Contents ── */}
      <TableOfContents
        isOpen={tocOpen}
        onClose={() => setTocOpen(false)}
        currentPage={currentPageIdx}
        onGoToPage={goToBookPage}
      />

      {/* ── Controls ── */}
      <BookControls
        currentPage={isCascading ? sheetToPage(cascadeCurrentSheet) : currentPageIdx}
        totalPages={totalPages}
        onPrev={goPrev}
        onNext={goNext}
        onToggleToc={() => setTocOpen((o) => !o)}
        onToggleFullscreen={toggleFullscreen}
        isFullscreen={isFullscreen}
      />

      {/* ── Scene ── */}
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        style={{
          display:         "flex",
          alignItems:      "center",
          justifyContent:  "center",
          width:           "100%",
          height:          "100%",
          position:        "relative",
          zIndex:          10,
        }}
      >
        <div className="book-scene">
          {/* Outer left spine edge */}
          <div
            className="book-spine"
            style={{
              height: `${dims.h + 4}px`,
              transform: (isClosedFront || isClosedBack) ? `translateX(${dims.w / 2}px)` : "translateX(0)",
              opacity: isClosedBack ? 0 : 1,
              pointerEvents: isClosedBack ? "none" : "auto",
              transition: "transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.65s ease",
            }}
          />

          {/* Active Book Box Shadow Overlay */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: isClosedFront
                ? `${18 + dims.w / 2}px`
                : isClosedBack
                ? `${18 + dims.w / 2}px`
                : "18px",
              width: isBookClosed ? `${dims.w}px` : `${dims.w * 2}px`,
              height: `${dims.h}px`,
              boxShadow: "var(--shadow-book)",
              borderRadius: isClosedFront
                ? "0 6px 6px 0"
                : isClosedBack
                ? "6px 0 0 6px"
                : "6px",
              transition: "left 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), border-radius 0.65s ease",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />

          {/* page-flip container — width = single-page × 2 for two-page spread */}
          <div
            ref={bookRef}
            id="flip-book"
            className={isClosedFront ? "closed-front" : isClosedBack ? "closed-back" : ""}
            style={{
              width:      `${dims.w * 2}px`,
              height:     `${dims.h}px`,
              position:   "relative",
              zIndex:     2,
              visibility: isCascading ? "hidden" : "visible",
              transform: isClosedFront
                ? `translateX(${-dims.w / 2}px)`
                : isClosedBack
                ? `translateX(${dims.w / 2}px)`
                : "translateX(0)",
              transition: "transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          >
            {memoizedPages}
          </div>

          {/* Staggered CSS 3D Page Cascade Overlay */}
          {isCascading && (
            <div
              className="cascade-book"
              style={{
                width:       `${dims.w * 2}px`,
                height:      `${dims.h}px`,
                position:    "absolute",
                left:        "18px", // matches book-spine width (18px)
                top:         0,
                perspective: "2000px",
                zIndex:      15,
                pointerEvents: "none",
              }}
            >
              {sheets.map((sheet: Sheet, index: number) => {
                const isFlipped = index < cascadeCurrentSheet;
                return (
                  <div
                    key={sheet.frontPage.id}
                    className="cascade-sheet"
                    style={{
                      position:        "absolute",
                      width:           `${dims.w}px`,
                      height:          "100%",
                      top:             0,
                      left:            `${dims.w}px`, // hinges at center
                      transformOrigin: "left center",
                      transformStyle:  "preserve-3d",
                      transition:      `transform ${CASCADING_FLIP_DURATION_MS}ms cubic-bezier(0.645, 0.045, 0.355, 1.000)`,
                      transform:       isFlipped ? "rotateY(-180deg)" : "rotateY(0deg)",
                      zIndex:          isFlipped ? index : sheets.length - index,
                      pointerEvents:   "none",
                    }}
                  >
                    {/* Front face (visible when sheet is on the right) */}
                    <div
                      style={{
                        position:           "absolute",
                        inset:              0,
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      <PageFace
                        page={sheet.frontPage}
                        pageIndex={sheet.frontIndex}
                        totalPages={totalPages}
                        isFrontFace={true}
                      />
                    </div>

                    {/* Back face (visible when sheet flips to the left) */}
                    {sheet.backPage && (
                      <div
                        style={{
                          position:           "absolute",
                          inset:              0,
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform:          "rotateY(180deg)",
                        }}
                      >
                        <PageFace
                          page={sheet.backPage}
                          pageIndex={sheet.backIndex!}
                          totalPages={totalPages}
                          isFrontFace={false}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Outer right edge decoration */}
          <div
            className="book-spine book-spine-right"
            style={{
              height: `${dims.h + 4}px`,
              transform: (isClosedFront || isClosedBack) ? `translateX(${-dims.w / 2}px)` : "translateX(0)",
              opacity: isClosedFront ? 0 : 1,
              pointerEvents: isClosedFront ? "none" : "auto",
              transition: "transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.65s ease",
            }}
          />

          {/* Ambient drop shadow under book */}
          <div
            className="book-ambient-shadow"
            style={{
              width: isBookClosed ? `${dims.w + 40}px` : "110%",
              left: isBookClosed ? `${dims.w / 2 - 2}px` : "-5%",
              transition: "width 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), left 0.65s cubic-bezier(0.2, 0.8, 0.2, 1)",
            }}
          />
        </div>
      </div>

      {/* ── First-time hint ── */}
      <div
        style={{
          position:      "fixed",
          bottom:        "80px",
          left:          "50%",
          transform:     "translateX(-50%)",
          zIndex:        100,
          display:       "flex",
          alignItems:    "center",
          gap:           "8px",
          opacity:       currentPageIdx === 0 ? 0.65 : 0,
          transition:    "opacity 0.6s ease",
          pointerEvents: "none",
        }}
      >
        <span
          className="font-ui"
          style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em" }}
        >
          Click the page or drag to flip
        </span>
        <span className="hint-arrow" style={{ color: "var(--color-gold-dim)", fontSize: "1rem" }}>
          →
        </span>
      </div>
    </>
  );
}
