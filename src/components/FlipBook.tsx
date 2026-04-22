"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
// We cast the HTML elements to fix typing with PageFlip since library exports are generic
import { PageFlip } from "page-flip";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from "lucide-react";
import { Page, PageCover } from "./Page";
import { sampleBookData } from "@/lib/bookData";

export default function FlipBook() {
  const bookRef = useRef<HTMLDivElement>(null);
  const pageFlipRef = useRef<any>(null); // Instance of PageFlip
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(sampleBookData.length);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Initialize Audio
  useEffect(() => {
    // We use a real audio file for accurate page flip sounds
    const audio = new Audio("/sounds/page-flip.mp3");
    audio.volume = 0.6;
    audioRef.current = audio;
  }, []);

  const playTurnSound = useCallback(() => {
    if (audioRef.current) {
      // Create a clone to allow overlapping sounds (e.g. fast flips)
      const soundClone = audioRef.current.cloneNode() as HTMLAudioElement;
      
      // Randomize playback rate for slight variation (pitch shifting)
      soundClone.playbackRate = 0.85 + Math.random() * 0.3; // 0.85 to 1.15
      
      soundClone.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, []);

  // Initialize PageFlip
  useEffect(() => {
    if (!bookRef.current) return;

    // The timeout allows React to render the children before PageFlip takes over the DOM
    const timer = setTimeout(() => {
      const pageFlip = new PageFlip(bookRef.current as HTMLElement, {
        width: 450, // Base page width
        height: 600, // Base page height
        size: "stretch", // Responsively scale up
        minWidth: 315,
        maxWidth: 600,
        minHeight: 420,
        maxHeight: 800,
        maxShadowOpacity: 0.5,
        showCover: true,
        mobileScrollSupport: true, 
        usePortrait: true, // Show 1 page on mobile portrait
      });

      // Pass elements manually avoiding querySelector conflicts
      const pages = Array.from(bookRef.current!.children) as HTMLElement[];
      
      if (pages.length > 0) {
        pageFlip.loadFromHTML(pages);
        pageFlipRef.current = pageFlip;

        pageFlip.on('flip', (e) => {
          setCurrentPage(pageFlip.getCurrentPageIndex());
          playTurnSound();
        });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (pageFlipRef.current) {
        pageFlipRef.current.destroy();
        pageFlipRef.current = null;
      }
    };
  }, [playTurnSound]);

  // Audio unlock is naturally handled by user interaction (click/swipe) on the page.

  const goNext = () => pageFlipRef.current?.flipNext();
  const goPrev = () => pageFlipRef.current?.flipPrev();

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default to avoid scrolling when using arrows
      if (e.key === 'ArrowRight') {
         e.preventDefault();
         goNext();
      }
      if (e.key === 'ArrowLeft') {
         e.preventDefault();
         goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 md:p-8 relative">
      {/* Controls */}
      <div className="flex items-center gap-6 mb-8 text-slate-300 z-10 bg-slate-900/50 backdrop-blur-md px-6 py-3 rounded-full border border-slate-700 shadow-xl">
        <button onClick={goPrev} className="p-2 hover:text-white transition-colors hover:-translate-x-1 duration-200">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="text-sm tracking-widest font-serif min-w-[4rem] text-center">
          {currentPage} / {totalPages}
        </div>
        <button onClick={goNext} className="p-2 hover:text-white transition-colors hover:translate-x-1 duration-200">
          <ChevronRight className="w-5 h-5" />
        </button>
        <div className="w-px h-6 bg-slate-700 mx-2"></div>
        <button onClick={toggleFullscreen} className="p-2 hover:text-white transition-colors">
          {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Book Container Wrapper */}
      {/* Flex-grow ensures it takes remaining space, overflow-hidden stops scrolling */}
      <div className="relative w-full max-w-[1000px] h-[70vh] flex items-center justify-center perspective-[2000px]">
        {/* Deep ambient shadow under the book */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-black/50 blur-[50px] -z-10 rounded-[3rem]"></div>
        
        {/* The target for React initialization. StPageFlip modifies DOM inside here */}
        <div ref={bookRef}>
          {sampleBookData.map((pageData, index) => {
            const isCover = index === 0;
            const isBackCover = index === sampleBookData.length - 1;

            if (isCover || isBackCover) {
              return (
                <PageCover key={pageData.id}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight drop-shadow-md text-white">{pageData.title}</h1>
                  {pageData.content && (
                    <p className="text-lg md:text-xl text-slate-200 opacity-90 whitespace-pre-line mt-8 max-w-sm drop-shadow">{pageData.content}</p>
                  )}
                  {pageData.image && (
                    <img 
                      src={pageData.image} 
                      alt="cover background" 
                      className="absolute inset-0 w-full h-full object-cover -z-10 mix-blend-overlay opacity-60" 
                    />
                  )}
                </PageCover>
              );
            }

            return (
              <Page key={pageData.id} number={index}>
                {pageData.title && (
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 font-serif">{pageData.title}</h2>
                )}
                <p className="text-slate-600 leading-relaxed whitespace-pre-line text-base md:text-lg flex-grow">
                  {pageData.content}
                </p>
                {pageData.image && (
                  <div className="mt-8 relative w-full h-48 md:h-64 rounded overflow-hidden shadow-inner border border-slate-200 shrink-0">
                    <img src={pageData.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  </div>
                )}
              </Page>
            );
          })}
        </div>
      </div>
      
      <div className="mt-12 text-slate-400 text-sm tracking-wide bg-slate-900/40 backdrop-blur-sm px-4 py-2 rounded-lg pointer-events-none">
        Swipe across pages or use arrow keys to flip
      </div>
    </div>
  );
}
