declare module 'page-flip' {
  export type CornerType = 'top' | 'bottom';
  export type SizeType = 'fixed' | 'stretch';
  export type OrientationType = 'portrait' | 'landscape';
  export type FlipStateType = 'user_fold' | 'fold_corner' | 'flipping' | 'read';

  export interface PageFlipOptions {
    width: number;
    height: number;
    size?: SizeType;
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    showCover?: boolean;
    flippingTime?: number;
    usePortrait?: boolean;
    startPage?: number;
    drawShadow?: boolean;
    useMouseEvents?: boolean;
    swipeDistance?: number;
    maxShadowOpacity?: number;
    mobileScrollSupport?: boolean;
    clickEventForward?: boolean;
    autoSize?: boolean;
  }

  export class PageFlip {
    constructor(element: HTMLElement, options: PageFlipOptions);
    loadFromHTML(items: HTMLElement[] | NodeListOf<HTMLElement>): void;
    on(eventName: 'flip' | 'changeOrientation' | 'changeState' | 'init' | 'update', callback: (e: { data: any }) => void): void;
    off(eventName: string): void;
    flip(page: number, corner?: CornerType): void;
    flipNext(corner?: CornerType): void;
    flipPrev(corner?: CornerType): void;
    turnToPage(page: number): void;
    turnToNextPage(): void;
    turnToPrevPage(): void;
    getCurrentPageIndex(): number;
    getPageCount(): number;
    getOrientation(): OrientationType;
    destroy(): void;
    update(): void;
  }

  export default PageFlip;
}
