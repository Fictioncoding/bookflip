import React, { forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface PageProps extends React.HTMLAttributes<HTMLDivElement> {
  number?: number;
  children: React.ReactNode;
}

export const Page = forwardRef<HTMLDivElement, PageProps>(
  ({ children, className, number, ...props }, ref) => {
    return (
      <div 
        className={cn(
          "page bg-[#fdfaf6] flex flex-col items-stretch overflow-hidden relative shadow-[inset_0_0_20px_rgba(0,0,0,0.05)] text-slate-800 border-x border-[#e3d7c5]",
          className
        )} 
        ref={ref} 
        {...props}
      >
        <div className="page-content px-8 md:px-12 py-10 md:py-14 flex-1 flex flex-col z-10 w-full h-full">
          {children}
        </div>
        {number !== undefined && (
          <div className="page-footer absolute bottom-6 w-full text-center text-xs text-stone-400 font-serif">
            {number}
          </div>
        )}
        {/* Shadow to simulate spine curve */}
        <div className={cn(
          "absolute top-0 bottom-0 w-12 pointer-events-none mix-blend-multiply opacity-20 z-20",
          number !== undefined && number % 2 === 0 ? "right-0 bg-gradient-to-l from-black to-transparent" : "left-0 bg-gradient-to-r from-black to-transparent" 
        )} />
      </div>
    );
  }
);
Page.displayName = 'Page';

export const PageCover = forwardRef<HTMLDivElement, PageProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div 
        className={cn(
          "page page-cover bg-slate-900 border border-slate-700 text-slate-100 flex items-center justify-center relative overflow-hidden font-serif",
          className
        )} 
        ref={ref} 
        {...props}
      >
        <div className="page-content p-8 md:p-12 z-10 text-center flex flex-col items-center justify-center w-full h-full bg-slate-900/60 backdrop-blur-sm">
          {children}
        </div>
        <div className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none filter noise"></div>
        {/* Book spine simulation using shadow */}
        <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black/60 to-transparent pointer-events-none z-20" />
      </div>
    );
  }
);
PageCover.displayName = 'PageCover';
