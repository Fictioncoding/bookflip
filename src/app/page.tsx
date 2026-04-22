"use client";

import dynamic from 'next/dynamic';

const FlipBook = dynamic(() => import('@/components/FlipBook'), {
  ssr: false, // CRITICAL: Disable SSR for flipbook as it needs window/DOM access
  loading: () => (
    <div className="flex items-center justify-center w-full min-h-screen text-slate-400 font-serif gap-3">
      <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin"></div>
      Loading Book...
    </div>
  )
});

export default function Home() {
  return (
    <main className="min-h-[100svh] bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 to-slate-950 overflow-hidden flex flex-col selection:bg-slate-700 selection:text-white">
      <FlipBook />
    </main>
  );
}
