export interface BookPage {
  id: string;
  title?: string;
  content: string;
  image?: string;
}

export type BookData = BookPage[];

export const sampleBookData: BookData = Array.from({ length: 22 }).map((_, i) => {
  if (i === 0) {
    return {
      id: `page-${i}`,
      title: "The Cosmos",
      content: "A Journey Through the Universe.\n\nSwipe horizontally to open.",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=800",
    };
  }
  
  if (i === 21) {
    return {
      id: `page-${i}`,
      title: "The End",
      content: "Thank you for reading.",
    };
  }

  return {
    id: `page-${i}`,
    title: `Chapter ${Math.ceil(i / 2)}`,
    content: `The universe is vastly expanding, carrying with it the secrets of billions of galaxies. Through the cosmic dust and dark matter, light travels for millennia to reach our eyes.\n\nThis is page ${i} of our interactive journey. The cosmos is all that is or ever was or ever will be. Our feeblest contemplations of the Cosmos stir us -- there is a tingling in the spine, a catch in the voice, a faint sensation, as if a distant memory, of falling from a height. We know we are approaching the greatest of mysteries.`,
  };
});
