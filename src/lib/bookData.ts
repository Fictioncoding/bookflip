export interface BookPage {
  id: string;
  type: 'cover' | 'content' | 'backcover';
  chapterNumber?: number;
  chapterTitle?: string;
  title?: string;
  subtitle?: string;
  author?: string;
  content?: string;
  contentBack?: string;
  isChapterStart?: boolean;
}

export type BookData = BookPage[];

const STORY_TITLE = "The Last Bookshop";
const STORY_AUTHOR = "A. Lumière";

export const sampleBookData: BookData = [
  // ── Front Cover ──
  {
    id: "cover",
    type: "cover",
    title: STORY_TITLE,
    subtitle: "A Story of Words & Wonder",
    author: STORY_AUTHOR,
  },
  // ── Inside Front Cover ──
  {
    id: "inside-cover",
    type: "cover",
  },

  // ── Chapter 1 ──
  {
    id: "ch1-p1",
    type: "content",
    chapterNumber: 1,
    chapterTitle: "The Bell Above the Door",
    isChapterStart: true,
    content: `The bell above the door had not rung in three days. Eleanor Voss stood behind the counter of Voss & Daughters, watching dust motes drift through the last shaft of afternoon light, and wondered if this was what it felt like to be forgotten.

The bookshop had occupied the corner of Fable Lane for one hundred and twelve years. Her grandmother had built the shelves by hand — each one slightly crooked, as if the wood itself had opinions about how stories should lean. The walls were papered in maps of places that no longer existed, and the ceiling beams were carved with the names of every author who had ever held a reading within these walls.`,
  },
  {
    id: "ch1-p2",
    type: "content",
    content: `Now the shelves were beginning to empty. Not because the books were selling — they weren't — but because Eleanor had taken to reading them herself during the long, silent afternoons. She would finish one, close it gently, and place it on the windowsill where the light was best, as if the story needed sun and fresh air after being trapped between covers for so long.

"You can't read your own inventory," her sister Margaux had said on the phone last Tuesday. "That's not how commerce works."

"Commerce," Eleanor had replied, "is not the point of a bookshop."

There had been a long pause. The kind of pause that carries the weight of an argument too old to have again.`,
  },

  // ── Chapter 2 ──
  {
    id: "ch2-p1",
    type: "content",
    chapterNumber: 2,
    chapterTitle: "The Stranger with Ink-Stained Hands",
    isChapterStart: true,
    content: `On the fourth day, the bell rang.

Eleanor looked up from a first edition of "Persuasion" — the spine was cracked and the frontispiece was water-stained, which somehow made it more beautiful — and saw a man standing in the doorway. He was tall and thin, wearing a coat that looked like it had been borrowed from a much larger person, and his hands were stained with ink.

Not the ink of a fountain pen. This was something older, thicker — the kind of ink that seeps into the creases of your knuckles and stays for days. He looked around the shop with an expression she recognized: the quiet reverence of someone who understood that a room full of books was a sacred thing.`,
  },
  {
    id: "ch2-p2",
    type: "content",
    content: `"Are you open?" he asked. His voice was soft, accented in a way she couldn't place.

"The door was unlocked," Eleanor said. "I suppose that's as open as we get."

He smiled — not broadly, but with the kind of warmth that reaches the eyes — and began to walk along the shelves. His fingers didn't touch the spines. He kept them hovering, half an inch away, as if the books were sleeping and he didn't want to wake them.

"You have a wonderful collection," he said after a long while. "Some of these I haven't seen in... a very long time."

"My grandmother was the collector," Eleanor said. "I'm merely the custodian."`,
  },

  // ── Chapter 3 ──
  {
    id: "ch3-p1",
    type: "content",
    chapterNumber: 3,
    chapterTitle: "The Book That Wasn't There Yesterday",
    isChapterStart: true,
    content: `He came back the next day, and the day after that. He never bought anything. He would arrive in the late afternoon — always in that oversized coat — and spend an hour or two reading in the leather armchair by the window. Eleanor pretended not to watch him, but she did.

On the third visit, she noticed something odd. The book he was reading wasn't one she recognized. Its cover was a deep, shifting blue — the color of the ocean at dusk — and the pages seemed to shimmer faintly when the light caught them.

"What are you reading?" she asked, breaking her own rule about not disturbing customers.`,
  },
  {
    id: "ch3-p2",
    type: "content",
    content: `He looked up, as if surprised to find he wasn't alone. "It's a story about a bookshop," he said. "A bookshop that sits at the intersection of every story ever told. The characters from different novels visit it when their own narratives grow too heavy to bear."

"That sounds..." Eleanor searched for the word. "Impossible."

"Most good stories are." He held the book out to her. "Would you like to see?"

She took it. The cover was warm — warmer than a book should be — and when she opened it, the first page contained a single line, written in handwriting she recognized as her grandmother's:

'Every ending is a door, if you know how to turn the handle.'`,
  },

  // ── Chapter 4 ──
  {
    id: "ch4-p1",
    type: "content",
    chapterNumber: 4,
    chapterTitle: "Between the Pages",
    isChapterStart: true,
    content: `That night, Eleanor couldn't sleep. She sat in the bookshop — she lived in the apartment above it, connected by a narrow spiral staircase that creaked like a ship in a storm — and read the strange blue book by candlelight.

The stories inside were unlike anything she had encountered. They were fragments, pieces of narratives that didn't begin or end but simply existed, the way weather exists, or music. A woman standing on a bridge, watching letters float downstream. A child building a library from fallen leaves. An old man writing his memoirs in invisible ink, knowing that the words would only appear when someone who truly needed them held the pages up to the light.`,
  },
  {
    id: "ch4-p2",
    type: "content",
    content: `Between these fragments were illustrations — not printed, but somehow woven into the paper itself. Trees whose branches formed sentences. Rivers that flowed in the shape of paragraphs. A sky full of stars, each one a different story waiting to be told.

When she turned the last page, she found it was blank. Not empty-blank, but waiting-blank. The kind of blankness that holds its breath.

She picked up a pen from the counter — an old fountain pen that had belonged to her grandmother — and, without thinking, began to write.

The words came easily, as if they had been waiting inside her all along, patient as seeds beneath snow.`,
  },

  // ── Chapter 5 ──
  {
    id: "ch5-p1",
    type: "content",
    chapterNumber: 5,
    chapterTitle: "What the Ink-Stained Man Knew",
    isChapterStart: true,
    content: `"You wrote in it," the man said the next afternoon. He wasn't angry. If anything, he looked relieved.

"I'm sorry," Eleanor said. "I don't know what came over me."

"Don't apologize. That's what the book is for." He sat down in his usual chair, but this time he didn't open a book. He looked at her with those ink-stained hands folded in his lap, and said, "My name is Sable. And I'm not here by accident."

Eleanor felt the floor shift beneath her — not literally, but in that metaphysical way that occurs when the story you're living in reveals it has a plot.

"I've been looking for this bookshop for a very long time," he continued. "Not this building — buildings are just geometry. I've been looking for the story it contains."`,
  },
  {
    id: "ch5-p2",
    type: "content",
    content: `"What story?"

"The one your grandmother started. The one you've been continuing without knowing it." He gestured around the shop — at the crooked shelves, the mapped walls, the carved ceiling beams. "This place isn't just a bookshop, Eleanor. It's a library between libraries. Every book that has ever been lost, forgotten, or unfinished finds its way here eventually."

She wanted to laugh. She wanted to say that she was a practical woman who sold books for a living — or tried to — and that she didn't have time for fairy tales.

But she looked at the shelves. Really looked at them. And she saw titles she had never noticed before, in languages she couldn't read, with authors' names that glowed faintly in the fading light.

"How long has this been happening?" she whispered.`,
  },

  // ── Chapter 6 ──
  {
    id: "ch6-p1",
    type: "content",
    chapterNumber: 6,
    chapterTitle: "The Unfinished Ending",
    isChapterStart: true,
    content: `In the weeks that followed, Eleanor learned to see the bookshop as it truly was. The crooked shelves were crooked because they existed in more than three dimensions — they curved into stories the way roots curve into soil. The maps on the walls weren't of places that no longer existed; they were of places that existed only in fiction, rendered with cartographic precision.

And the books. Oh, the books. Some were warm to the touch. Others hummed softly when you held them close to your ear. A few seemed to breathe — their pages rising and falling in slow, papery rhythms.

Sable taught her to listen. "Every unfinished story," he said, "is a small tragedy. The characters are trapped in amber, waiting for someone to write them free."`,
  },
  {
    id: "ch6-p2",
    type: "content",
    content: `So Eleanor began to write. Not her own stories — not yet — but the endings that had been left unfinished. She wrote the final chapter of a detective novel whose author had died mid-sentence. She completed a love story that had been abandoned when the writer's heart was broken. She gave closure to a children's tale about a fox who couldn't find his way home.

Each time she finished a story, the book would glow briefly — a warm, golden light, like a candle being lit — and then it would disappear from the shelf. Not gone, Sable explained. Released.

"Where do they go?" Eleanor asked.

"Back into the world. Into the dreams of people who need them. Stories are not objects, Eleanor. They are living things. They need to circulate, the way blood does, the way air does. A story that sits unread on a shelf is a story that is holding its breath."`,
  },

  // ── Chapter 7 ──
  {
    id: "ch7-p1",
    type: "content",
    chapterNumber: 7,
    chapterTitle: "The Bell Rings Again",
    isChapterStart: true,
    content: `Spring arrived in Fable Lane the way spring always arrives in stories — suddenly, and with an unreasonable amount of blossoms. Eleanor opened the windows of the bookshop and let the warm air in, carrying with it the scent of jasmine and old paper and the particular electricity that precedes something wonderful.

The bell above the door began to ring again. Not for ordinary customers — though a few of those came too, drawn by some instinct they couldn't name — but for the stories themselves.

They arrived in the strangest ways. Tucked inside other books, like letters hidden in envelopes. Written on napkins left on the counter by invisible hands. Sometimes she would find a new book on the shelf in the morning, its cover still warm from the press, its pages smelling of fresh ink and possibility.`,
  },
  {
    id: "ch7-p2",
    type: "content",
    content: `One morning, she found a book with no title and no author. Its pages were filled with handwriting she recognized — her own — but words she didn't remember writing. It was the story of a woman who ran a bookshop at the edge of the world, a shop where lost stories came to be found, where unfinished tales were given their endings, and where the boundary between reader and character dissolved like sugar in tea.

She read it in one sitting, standing behind the counter as the sun tracked across the floor. When she finished, she was crying — not from sadness, but from the peculiar, bittersweet joy of recognizing your own life as a story worth telling.

"Is it true?" she asked Sable, who was sitting in his armchair, watching her with those kind, ink-stained eyes.

"All the best stories are," he said.`,
  },

  // ── Chapter 8 (Final) ──
  {
    id: "ch8-p1",
    type: "content",
    chapterNumber: 8,
    chapterTitle: "The Door at the End",
    isChapterStart: true,
    content: `On the day Sable left — she always knew he would leave; he was a character in someone else's story, after all — he gave her one last gift. It was a key, made of something that looked like bronze but felt like paper.

"What does it open?" she asked.

"The door at the end of every story. The one that leads to the next one." He paused in the doorway — the real doorway, the one with the bell above it — and said, "You don't need me anymore, Eleanor. You never did. You just needed to remember that you're not the custodian of these stories. You're the author."

The bell rang as he stepped outside, and then he was gone — dissolved into the spring air like ink in water.`,
  },
  {
    id: "ch8-p2",
    type: "content",
    content: `Eleanor stood alone in the bookshop. The shelves were full again — fuller than they had ever been — and every book seemed to lean toward her, the way flowers lean toward the sun.

She picked up her grandmother's fountain pen. She opened the blue book — the one with no title — to a fresh, waiting page. And she began to write the next story.

Outside, the bell above the door rang softly in the breeze, even though no one was coming in or going out. It rang the way all bells ring in stories: as a reminder that every ending is also a beginning, and that somewhere, in a bookshop on a quiet street, the next chapter is always about to start.`,
  },

  // ── Inside Back Cover ──
  {
    id: "inside-backcover",
    type: "backcover",
  },
  // ── Back Cover ──
  {
    id: "backcover",
    type: "backcover",
    title: STORY_TITLE,
    author: STORY_AUTHOR,
    content: `"Every ending is a door, if you know how to turn the handle."

A story about stories, and the people who keep them alive.`,
  },
];

// Helper to get chapter info for TOC
export function getChapters(): { chapterNumber: number; chapterTitle: string; pageIndex: number }[] {
  const chapters: { chapterNumber: number; chapterTitle: string; pageIndex: number }[] = [];
  sampleBookData.forEach((page, index) => {
    if (page.isChapterStart && page.chapterNumber && page.chapterTitle) {
      chapters.push({
        chapterNumber: page.chapterNumber,
        chapterTitle: page.chapterTitle,
        pageIndex: index,
      });
    }
  });
  return chapters;
}

export const BOOK_TITLE = STORY_TITLE;
export const BOOK_AUTHOR = STORY_AUTHOR;
