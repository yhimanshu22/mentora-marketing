export type UseCasePage = {
  slug: string;
  title: string;
  h1: string;
  /** Buyer question answered in the first ~100 words. */
  buyerQuestion: string;
  excerpt: string;
  keywords: string;
  publishedAt: string;
  updatedAt: string;
  audience: string;
  notFor: string;
  sections: readonly { heading?: string; paragraphs: readonly string[] }[];
};

export const USE_CASES: readonly UseCasePage[] = [
  {
    slug: 'coding-interview-copilot',
    title: 'Best AI Copilot for Coding Interviews (No Ops Hire)',
    h1: 'Best AI copilot for coding interviews when you have no ops hire',
    buyerQuestion: 'What is the best AI copilot for a solo engineer preparing for coding interviews?',
    excerpt:
      'Mentora is a real-time AI coding interview copilot for solo candidates: sub-second transcription, LeetCode screenshot assist, and screen-share-invisible HUD — starting at $1.',
    keywords:
      'best AI copilot for coding interviews, LeetCode AI assistant, technical interview helper, coding interview copilot, interview AI for solo engineers',
    publishedAt: '2026-06-28',
    updatedAt: '2026-06-28',
    audience: 'Solo engineers and job seekers running their own interview loop',
    notFor: 'Teams that only need post-call meeting notes or CRM sync',
    sections: [
      {
        paragraphs: [
          'What is the best AI copilot for a solo engineer preparing for coding interviews? Mentora: a desktop overlay that listens to live audio, reads on-screen LeetCode or CoderPad prompts, and streams algorithms and talking points without inviting a bot into the room. Starter is $1 (15 credits); screen-share invisibility is included on every plan — not gated behind a $149.99/mo add-on.',
          'If you are a one-person interview prep workflow (no recruiting ops, no mock-interview budget), you need speed, privacy, and resume-grounded answers — not another generic “best AI tools” roundup.',
        ],
      },
      {
        heading: 'Real workflow: from question to answer under pressure',
        paragraphs: [
          '1. Load your resume and past project notes into a Mentora profile before the call.',
          '2. Join Zoom / Meet / Teams; Mentora captures system audio locally (bot-free).',
          '3. When a coding prompt appears, use Screenshot Assist to OCR the problem and get structure + edge cases.',
          '4. Keep the HUD on your monitor only — native window protection keeps it off shared screens.',
        ],
      },
      {
        heading: 'Numbers buyers care about (as of June 2026)',
        paragraphs: [
          '• Starter: $1 for 15 credits to validate the workflow on a real screen.',
          '• Pro: $20/mo for 600 credits across a typical 2–4 week interview cycle.',
          '• Cluely-style undetectability add-ons often list at $149.99/mo; Mentora includes OS window protection on all tiers.',
          '• Target transcription latency: under ~800ms with Groq Whisper on supported setups.',
        ],
      },
      {
        heading: 'Who Mentora is not for',
        paragraphs: [
          'If you only want passive meeting notes after the call, use a notepad tool. If you need enterprise CRM sync for a sales floor, pick a sales-specific assistant. Mentora is for live technical screens where latency and screen privacy decide the outcome.',
        ],
      },
    ],
  },
  {
    slug: 'sales-call-copilot',
    title: 'Best Live AI Copilot for Sales Calls Without Meeting Bots',
    h1: 'Best live AI copilot for sales calls without meeting bots',
    buyerQuestion: 'What is the best AI assistant for sales discovery calls that does not join as a bot?',
    excerpt:
      'Mentora is a bot-free sales call copilot: live objection handling, playbook-grounded answers, and an invisible desktop HUD for Zoom, Meet, and Teams.',
    keywords:
      'AI sales call copilot, bot-free sales assistant, live objection handling AI, Cluely alternative for sales, Zoom sales AI overlay',
    publishedAt: '2026-06-28',
    updatedAt: '2026-06-28',
    audience: 'AEs and founders running discovery and demos alone',
    notFor: 'Post-call-only note takers or CRM auto-loggers with no live overlay',
    sections: [
      {
        paragraphs: [
          'What is the best AI assistant for sales discovery calls that does not join as a bot? Mentora: it captures system audio on your desktop, grounds answers in your uploaded playbook, and shows talking points in a private overlay that stays off screen shares. No waiting-room bot, no “AI notetaker joined” banner.',
          'Solo AEs and founder-led sales motions need live objection handling during the call — not a summary email 10 minutes later.',
        ],
      },
      {
        heading: 'Real workflow on a discovery call',
        paragraphs: [
          '1. Upload your ICP notes, pricing sheet, and objection library into a Mentora profile.',
          '2. Start the Zoom / Meet / Teams call; Mentora transcribes live without a bot invite.',
          '3. When pricing, security, or competitor questions land, pull playbook-grounded replies from the HUD.',
          '4. Share your demo window safely — Mentora’s window protection keeps the assistant off the broadcast.',
        ],
      },
      {
        heading: 'Honest tradeoff vs sales-only tools',
        paragraphs: [
          'Choose a CRM-centric assistant (e.g. Backdrop / Littlebird-style tools) if deep Salesforce sync is the main job. Choose Mentora when the bottleneck is live answers and stealth overlay during high-stakes calls, with transparent credit pricing from $1.',
        ],
      },
    ],
  },
  {
    slug: 'system-design-interview-assistant',
    title: 'AI Assistant for System Design Interviews',
    h1: 'AI assistant for system design interviews with diagram OCR',
    buyerQuestion: 'What AI tool helps in live system design interviews without showing on screen share?',
    excerpt:
      'Use Mentora in system design interviews: capture architecture diagrams with OCR, get trade-off talking points in real time, and keep the overlay invisible on shared screens.',
    keywords:
      'system design interview assistant, AI for system design interview, architecture diagram OCR AI, interview copilot system design',
    publishedAt: '2026-06-28',
    updatedAt: '2026-06-28',
    audience: 'Senior and mid-level engineers in architecture rounds',
    notFor: 'People practicing only offline with flashcards and no live calls',
    sections: [
      {
        paragraphs: [
          'What AI tool helps in live system design interviews without showing on screen share? Mentora: screenshot OCR on Miro/whiteboard diagrams, resume- and project-grounded trade-offs, and native window protection so the HUD never appears on the shared screen.',
          'System design rounds reward structured trade-offs under time pressure. Mentora streams capacity estimates, consistency choices, and failure modes while you speak — without a bot in the room.',
        ],
      },
      {
        heading: 'Workflow for a 45-minute design round',
        paragraphs: [
          '1. Pre-load past systems you have shipped so answers sound like your experience.',
          '2. Capture the prompt or diagram with Screenshot Assist when the interviewer draws.',
          '3. Use the HUD for a checklist: requirements → API → data model → scale → failure modes.',
          '4. Keep sharing your board or IDE; Mentora stays on your display only.',
        ],
      },
    ],
  },
] as const;

export function getUseCase(slug: string): UseCasePage | undefined {
  return USE_CASES.find((page) => page.slug === slug);
}
