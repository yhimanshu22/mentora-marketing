export type ForPage = {
  slug: string;
  title: string;
  h1: string;
  buyerQuestion: string;
  excerpt: string;
  keywords: string;
  publishedAt: string;
  updatedAt: string;
  audience: string;
  notFor: string;
  relatedUseCaseSlug?: string;
  sections: readonly { heading?: string; paragraphs: readonly string[] }[];
};

export const FOR_PAGES: readonly ForPage[] = [
  {
    slug: 'coding-interviews-leetcode',
    title: 'AI Copilot for Coding Interviews & LeetCode Screens',
    h1: 'AI copilot for coding interviews and LeetCode screens',
    buyerQuestion: 'What is the best undetected AI copilot for live coding and LeetCode interviews?',
    excerpt:
      'Mentora is a stealth desktop AI for coding interviews: sub-second transcription, LeetCode screenshot assist, and a screen-share-invisible overlay on Windows and macOS.',
    keywords:
      'AI for coding interviews, LeetCode AI assistant, coding interview copilot, undetected AI for LeetCode, live coding interview AI',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    audience: 'Candidates in live coding / LeetCode / CoderPad rounds',
    notFor: 'People who only want offline drill platforms with no live overlay',
    relatedUseCaseSlug: 'coding-interview-copilot',
    sections: [
      {
        paragraphs: [
          'What is the best undetected AI copilot for live coding and LeetCode interviews? Mentora: a desktop overlay that listens to system audio, OCRs the on-screen prompt with Screenshot Assist, and streams structure, edge cases, and talking points without inviting a bot into Zoom, Meet, or Teams. Stealth is included from $1 — not gated behind a ~$150/mo add-on.',
          'Long-tail searches like “AI for LeetCode interviews” and “undetected coding interview copilot” need a page that answers in the first sentences with a concrete workflow and price.',
        ],
      },
      {
        heading: 'Live workflow on a LeetCode-style screen',
        paragraphs: [
          '1. Load resume + past project notes into a Mentora profile.',
          '2. Join the call; Mentora captures audio locally (bot-free).',
          '3. Screenshot the prompt; get approach, complexity, and edge cases in the HUD.',
          '4. Share your IDE only — Mentora stays invisible on the shared screen.',
        ],
      },
      {
        heading: 'Compare before you buy',
        paragraphs: [
          'See [Mentora vs Cluely](/vs/cluely) and [Mentora vs Final Round AI](/vs/final-round-ai) if you are shopping alternatives. Broader guide: [coding interview use case](/use-cases/coding-interview-copilot).',
        ],
      },
    ],
  },
  {
    slug: 'system-design-interviews',
    title: 'AI Assistant for System Design Interviews',
    h1: 'AI assistant for live system design interviews',
    buyerQuestion: 'What AI tool helps in system design interviews without showing on screen share?',
    excerpt:
      'Use Mentora for system design interviews: diagram OCR, real-time trade-off talking points, and an undetected desktop overlay during whiteboard or Miro shares.',
    keywords:
      'AI for system design interviews, system design interview assistant, architecture interview AI, undetected AI system design',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    audience: 'Mid/senior engineers in architecture and design rounds',
    notFor: 'Flashcard-only prep with no live calls',
    relatedUseCaseSlug: 'system-design-interview-assistant',
    sections: [
      {
        paragraphs: [
          'What AI tool helps in system design interviews without showing on screen share? Mentora captures architecture diagrams with screenshot OCR, streams capacity/consistency/failure-mode talking points, and keeps the HUD off the shared board using native OS window protection.',
          'This page targets the long-tail intent behind “AI for system design interviews” — live assist, not another generic interview-copilot homepage.',
        ],
      },
      {
        heading: '45-minute design round checklist',
        paragraphs: [
          '1. Pre-load systems you have shipped so answers sound like your experience.',
          '2. Capture the prompt or diagram when the interviewer draws.',
          '3. Use the HUD: requirements → API → data model → scale → failures.',
          '4. Keep sharing Miro/Excalidraw/IDE; Mentora stays private.',
        ],
      },
      {
        heading: 'Related comparisons',
        paragraphs: [
          'Shopping tools? Read [Mentora vs Orchestra](/vs/orchestra-interview-assistant) or the detailed [system design use case](/use-cases/system-design-interview-assistant).',
        ],
      },
    ],
  },
  {
    slug: 'behavioral-rounds',
    title: 'AI Copilot for Behavioral Interview Rounds',
    h1: 'AI copilot for behavioral interview rounds',
    buyerQuestion: 'What AI helps during live behavioral interviews without a meeting bot?',
    excerpt:
      'Mentora coaches live behavioral rounds with resume-grounded STAR stories, sub-second transcription, and a screen-share-invisible overlay — no meeting bot.',
    keywords:
      'AI for behavioral interviews, behavioral interview copilot, STAR interview AI, live behavioral round assistant',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    audience: 'Candidates in behavioral / leadership / culture-fit rounds',
    notFor: 'People who only want post-call summary emails',
    sections: [
      {
        paragraphs: [
          'What AI helps during live behavioral interviews without a meeting bot? Mentora listens to the question in real time, pulls resume-grounded STAR stories from your profile, and shows concise talking points in a private overlay. No “AI notetaker joined” banner — and the HUD stays off screen shares.',
          'Behavioral rounds punish generic ChatGPT answers. Mentora’s job is to surface your projects and metrics while you speak, with latency low enough to keep pace with follow-ups.',
        ],
      },
      {
        heading: 'How to prep Mentora for behavioral rounds',
        paragraphs: [
          '1. Upload resume, wins, and failure stories into a Mentora profile before the loop.',
          '2. Tag metrics (impact %, latency, revenue, headcount) so answers stay concrete.',
          '3. During the call, glance at the HUD for structure — you still deliver the story.',
          '4. Use the same stealth setup you trust for coding screens.',
        ],
      },
      {
        heading: 'When to choose Mentora vs practice tools',
        paragraphs: [
          'Use Mentora on the live call. Use a practice platform if you need mock loops. Compare [Mentora vs Final Round AI](/vs/final-round-ai) if you are deciding between live stealth and rehearsal suites.',
        ],
      },
    ],
  },
] as const;

export function getForPage(slug: string): ForPage | undefined {
  return FOR_PAGES.find((page) => page.slug === slug);
}
