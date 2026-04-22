declare module 'page-flip' {
  export class PageFlip {
    constructor(element: HTMLElement, options: any);
    loadFromHTML(items: HTMLElement[] | NodeListOf<HTMLElement>): void;
    on(eventName: string, callback: (e: any) => void): void;
    flipNext(): void;
    flipPrev(): void;
    getCurrentPageIndex(): number;
    destroy(): void;
  }
}
