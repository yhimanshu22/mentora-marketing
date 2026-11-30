export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  keywords: string;
  relatedSlugs?: readonly string[];
  sections: readonly { heading?: string; paragraphs: readonly string[] }[];
};

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'mentora-vs-cluely-ai-pricing-comparison',
    title: 'Mentora vs Cluely AI: Features, Privacy & Pricing',
    excerpt:
      'Which is better, Mentora or Cluely? Honest tradeoffs on pricing, screen-share privacy, and latency — with when Cluely still wins.',
    publishedAt: '2026-06-25',
    updatedAt: '2026-06-28',
    readMinutes: 8,
    keywords:
      'Mentora vs Cluely, Cluely AI alternatives, Cluely pricing, undetectable interview assistant, Cluely vs Mentora, live call copilot comparison, stealth AI copilot, screen share invisible HUD, LeetCode AI assistant, technical interview copilot',
    relatedSlugs: [
      'top-cluely-alternatives-live-ai-copilots',
      'hide-mode-screen-share-meetings',
      'automated-meeting-notes-action-items-guide',
    ],
    sections: [
      {
        heading: 'Which is better, Mentora or Cluely?',
        paragraphs: [
          'For most candidates and solo professionals, Mentora is the better pick: screen-share invisibility is included from $1, transcription targets sub-second latency, and you are not locked into a $149.99/mo “undetectability” tier. Cluely can still win if you already live in their ecosystem, need their specific sales workflow integrations, or your team is standardized on Cluely already.',
          'Both tools listen to live audio and show on-screen guidance. The real decision is price for privacy, latency, and whether you want resume-grounded answers without a meeting bot. See also [top Cluely alternatives](/blog/top-cluely-alternatives-live-ai-copilots) and [Mentora pricing](/#pricing).',
        ],
      },
      {
        heading: 'Pricing breakdown: Mentora vs Cluely',
        paragraphs: [
          'The most glaring difference is how privacy and undetectability are monetized (as of June 2026):',
          '• Cluely Pricing: free tier with rate limits, Pro around $19.99/month, and critical screen-share undetectability often gated behind a Pro + Undetectability tier priced around $149.99/month.',
          '• Mentora Pricing: native OS window content protection on every tier — Starter $1 (15 credits), Pro $20/month (600 credits), Ultimate $50/month (1,500 credits), Magic $95/month (4,000 credits).',
          'For a 2–4 week interview cycle, $149.99/mo for stealth alone is usually the wrong spend versus validating Mentora for $1.',
        ],
      },
      {
        heading: 'Screen share privacy: included vs paid add-on',
        paragraphs: [
          'In Zoom, Teams, or Meet, if your AI window appears on the shared screen, the interview or demo is compromised.',
          'Cluely commonly restricts full screen-share invisibility to its top paid package. Mentora uses native OS window affinity on Windows and macOS so the HUD stays off screen shares on all plans. Details: [screen share privacy guide](/blog/hide-mode-screen-share-meetings).',
        ],
      },
      {
        heading: 'Audio capture: bot-free on both sides',
        paragraphs: [
          'Neither Mentora nor Cluely needs an intrusive third-party bot in the call room. Mentora pairs OS loopback capture with Groq Whisper for sub-second transcripts so answers can arrive while the question is still being spoken. Compare approaches in [native audio vs meeting bots](/blog/automated-meeting-notes-action-items-guide).',
        ],
      },
      {
        heading: 'Context grounding & resume awareness',
        paragraphs: [
          'Cluely supports document uploads with plan-based limits. Mentora supports unlimited custom profiles — resume, project docs, playbooks — so answers sound like your experience, not a generic textbook. For coding screens, pair this with [Screenshot Assist](/blog/screenshot-assist-meeting-summarisation).',
        ],
      },
      {
        heading: 'Self-hosting & source code option',
        paragraphs: [
          'Mentora offers a one-time $499 full source license for teams that need self-hosting. Cluely does not offer an equivalent self-hostable source license.',
        ],
      },
      {
        heading: 'Honest recommendation',
        paragraphs: [
          'Choose Cluely if your org already standardized on it or you need a Cluely-specific integration Mentora does not offer yet.',
          'Choose Mentora if you want included screen-share invisibility, credit-based pricing from $1, resume-grounded live answers, and a [coding interview workflow](/use-cases/coding-interview-copilot) you can run without an ops hire.',
        ],
      },
    ],
  },
  {
    slug: 'top-cluely-alternatives-live-ai-copilots',
    title: 'Top Cluely AI Alternatives for Live Calls & Interviews',
    excerpt:
      'Best Cluely alternatives in 2026 for live calls and interviews — compared on screen privacy, latency, and price.',
    publishedAt: '2026-06-24',
    updatedAt: '2026-06-28',
    readMinutes: 7,
    keywords:
      'Cluely alternatives, Cluely AI competitors, interview copilot alternatives, best live call AI, Mentora vs Final Round AI, live interview assistant, undetectable AI overlay, bot-free audio transcription, LeetCode assistant, coding interview copilot',
    relatedSlugs: [
      'mentora-vs-cluely-ai-pricing-comparison',
      'ai-meeting-assistant-summarisation-guide',
      'hide-mode-screen-share-meetings',
    ],
    sections: [
      {
        heading: 'What are the best Cluely alternatives for live AI copilots?',
        paragraphs: [
          'The best Cluely alternatives in 2026 are Mentora (best overall for price + stealth), Final Round AI (interview practice focus), sales-specific overlays like Littlebird/Backdrop, and post-call tools like Granola or Fathom if you only need notes. Mentora wins for most buyers who need live answers with screen-share privacy included under $50/mo.',
          'Cluely popularized desktop AI assistance, but a ~$149.99/mo stealth tier pushes many people to compare options. Full [Mentora vs Cluely breakdown](/blog/mentora-vs-cluely-ai-pricing-comparison).',
        ],
      },
      {
        heading: '1. Mentora AI — Best overall Cluely alternative',
        paragraphs: [
          'Mentora is a native desktop AI copilot for Windows and macOS with sub-second audio capture and a floating HUD for talking points, algorithms, and answers.',
          'Why it beats Cluely for most buyers:',
          '• Screen share privacy included on all plans (no $149.99/mo gate).',
          '• Starter at $1 (15 credits) to test on a real call.',
          '• Profile-grounded answers from your resume or sales playbook.',
          '• Screenshot Assist for LeetCode and architecture diagrams.',
          '• Optional $499 full source purchase for data sovereignty.',
          'Narrow use cases: [coding interviews](/use-cases/coding-interview-copilot), [sales calls](/use-cases/sales-call-copilot).',
        ],
      },
      {
        heading: '2. Final Round AI',
        paragraphs: [
          'Final Round AI is strong for mock interviews and coding practice. It often loses on price (commonly $90–$150+/mo) and lock-in for candidates with a short interview window. Prefer Mentora when you need live stealth overlay during real screens, not only practice mode.',
        ],
      },
      {
        heading: '3. Littlebird & Backdrop AI',
        paragraphs: [
          'These lean into B2B sales objection handling and CRM sync. Choose them when Salesforce workflow is the product. Choose Mentora when you need technical + sales live guidance with transparent credits and no meeting bot.',
        ],
      },
      {
        heading: '4. Granola & Fathom',
        paragraphs: [
          'Excellent when you only need post-call notes. They are not live interview copilots. If your job is answering while the interviewer is still talking, you want Mentora — see [native audio vs bots](/blog/automated-meeting-notes-action-items-guide).',
        ],
      },
      {
        heading: 'Summary recommendation',
        paragraphs: [
          'Need live on-screen guidance without paying hundreds per month? Start with Mentora on [pricing](/#pricing), then read the [privacy overlay guide](/blog/hide-mode-screen-share-meetings) before your next shared-screen round.',
        ],
      },
    ],
  },
  {
    slug: 'ai-meeting-assistant-summarisation-guide',
    title: 'Real-Time AI Copilots: Live Call & Interview Guide',
    excerpt:
      'How a real-time AI copilot captures system audio, transcribes live conversation, and streams context-aware talking points.',
    publishedAt: '2026-06-10',
    updatedAt: '2026-06-28',
    readMinutes: 6,
    keywords:
      'real-time AI copilot, live interview assistant, call copilot, AI meeting guidance, Groq Whisper transcription',
    relatedSlugs: [
      'automated-meeting-notes-action-items-guide',
      'screenshot-assist-meeting-summarisation',
      'top-cluely-alternatives-live-ai-copilots',
    ],
    sections: [
      {
        heading: 'What does a real-time AI copilot do on a live call?',
        paragraphs: [
          'A real-time AI copilot listens to live system audio, transcribes with low latency, and streams talking points or code hints onto a private desktop overlay while the conversation is still happening. Mentora does this bot-free on Windows and macOS for interviews, sales calls, and technical screens.',
          'High-stakes remote conversations move too fast for post-call summaries alone. You need answers during the question — then optional notes after. Compare tools in [Cluely alternatives](/blog/top-cluely-alternatives-live-ai-copilots).',
        ],
      },
      {
        heading: 'Why real-time transcription transforms live call performance',
        paragraphs: [
          'Live transcription means you never lose a multi-part question. Mentora uses high-speed speech-to-text (Groq Whisper on supported setups) so you can follow verbatim discussion with sub-second latency.',
        ],
      },
      {
        heading: 'From raw conversation to contextual answers',
        paragraphs: [
          'Upload your resume, portfolio, or playbook. Mentora grounds suggestions in your background instead of generic boilerplate. For visual prompts, use [Screenshot Assist](/blog/screenshot-assist-meeting-summarisation).',
        ],
      },
      {
        heading: '100% bot-free and private',
        paragraphs: [
          'Traditional meeting AI sends a bot into the room. Mentora captures system audio locally with no bot invite. Deep dive: [native audio vs cloud bots](/blog/automated-meeting-notes-action-items-guide). Try it from [pricing](/#pricing).',
        ],
      },
    ],
  },
  {
    slug: 'hide-mode-screen-share-meetings',
    title: 'Screen Share Privacy: Invisible AI Overlays for Zoom & Teams',
    excerpt:
      'How native OS window protection keeps live AI answers off Zoom, Meet, and Teams screen shares.',
    publishedAt: '2026-06-12',
    updatedAt: '2026-06-28',
    readMinutes: 5,
    keywords:
      'screen share privacy, invisible AI overlay, Zoom screen share hide, interview copilot privacy, undetectable AI assistant',
    relatedSlugs: [
      'mentora-vs-cluely-ai-pricing-comparison',
      'screenshot-assist-meeting-summarisation',
      'ai-meeting-assistant-summarisation-guide',
    ],
    sections: [
      {
        heading: 'How do you keep an AI overlay invisible during screen share?',
        paragraphs: [
          'Use an assistant with native OS window content protection — Mentora keeps the HUD on your physical display only while you share Zoom, Meet, Teams, or an IDE window. Competitors often charge ~$149.99/mo for the same class of stealth; Mentora includes it on every plan including $1 Starter (as of June 2026).',
        ],
      },
      {
        heading: 'How native window content protection works',
        paragraphs: [
          'Mentora uses OS window affinity so the assistant stays visible only on your monitor. You can keep a persistent HUD over your IDE, browser, or slides without broadcasting notes to attendees.',
        ],
      },
      {
        heading: 'Why other tools charge ~$150/mo for this feature',
        paragraphs: [
          'Stealth is treated as an upsell elsewhere. Mentora treats it as baseline. Pair privacy with the [Mentora vs Cluely comparison](/blog/mentora-vs-cluely-ai-pricing-comparison) before you renew a stealth add-on.',
        ],
      },
    ],
  },
  {
    slug: 'screenshot-assist-meeting-summarisation',
    title: 'Visual Screenshot Assist: Solving Code & Architecture Live',
    excerpt:
      'Capture LeetCode problems and architecture diagrams with OCR to get algorithms and trade-offs in real time.',
    publishedAt: '2026-06-16',
    updatedAt: '2026-06-28',
    readMinutes: 5,
    keywords:
      'screenshot assist AI, live coding assistant, LeetCode copilot, system design OCR, technical interview AI',
    relatedSlugs: [
      'ai-meeting-assistant-summarisation-guide',
      'hide-mode-screen-share-meetings',
      'mentora-vs-cluely-ai-pricing-comparison',
    ],
    sections: [
      {
        heading: 'How do you solve on-screen coding problems with an AI copilot?',
        paragraphs: [
          'Capture the problem region with Mentora Screenshot Assist: OCR reads LeetCode, CoderPad, or Miro diagrams, then streams structure, algorithms, and edge cases to your private HUD — while [screen share privacy](/blog/hide-mode-screen-share-meetings) keeps the overlay off the broadcast.',
        ],
      },
      {
        heading: 'Instant context from visual problems',
        paragraphs: [
          'A hotkey captures selected screen regions — algorithmic prompts or data pipeline diagrams — and multimodal models extract the prompt so you outline before typing. Built for [coding interviews](/use-cases/coding-interview-copilot) and [system design rounds](/use-cases/system-design-interview-assistant).',
        ],
      },
      {
        heading: 'Accelerating technical confidence',
        paragraphs: [
          'Whether you are on LeetCode-hard screens, live debugging, or microservices trade-offs, visual context stops the freeze. Start from [Mentora pricing](/#pricing).',
        ],
      },
    ],
  },
  {
    slug: 'automated-meeting-notes-action-items-guide',
    title: 'Native Audio Capture vs Cloud Meeting Bots Compared',
    excerpt:
      'Native desktop audio loopback vs cloud meeting bots — latency, privacy, and when each wins.',
    publishedAt: '2026-06-22',
    updatedAt: '2026-06-28',
    readMinutes: 5,
    keywords:
      'native audio capture vs meeting bots, bot-free meeting recorder, private AI call assistant, Groq STT',
    relatedSlugs: [
      'ai-meeting-assistant-summarisation-guide',
      'top-cluely-alternatives-live-ai-copilots',
      'mentora-vs-cluely-ai-pricing-comparison',
    ],
    sections: [
      {
        heading: 'What is the difference between native audio capture and meeting bots?',
        paragraphs: [
          'Meeting bots join Zoom/Teams as participants and upload audio to the cloud — fine for after-the-fact notes, poor for live guidance (often 5–15s delay plus social friction). Native capture (Mentora) reads system audio on your machine with sub-second latency and zero bot invites. Choose bots for archive-only notes; choose Mentora when answers must arrive during the question.',
        ],
      },
      {
        heading: 'The three flaws of meeting bots',
        paragraphs: [
          '1. Social friction: asking an interviewer to admit an AI bot creates awkwardness.',
          '2. Latency: cloud chunking often adds multi-second delay — too slow for live copilots.',
          '3. Security policies: many firms and interview platforms block external bots.',
        ],
      },
      {
        heading: 'The native desktop advantage with Mentora',
        paragraphs: [
          'Mentora runs on Windows and macOS, captures loopback audio locally, and keeps guidance confidential. Continue with the [live copilot guide](/blog/ai-meeting-assistant-summarisation-guide) or [download Mentora](/#download).',
        ],
      },
    ],
  },
  {
    slug: 'screen-aware-ai-technical-interviews',
    title: 'How to Use Screen-Aware AI in Technical Interviews',
    excerpt:
      'How screen-aware AI copilots work in technical interviews — screenshot OCR, undetected overlays for desktop screen sharing, and when Mentora fits.',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    readMinutes: 6,
    keywords:
      'screen-aware AI technical interviews, undetected AI copilots for desktop screen sharing, interview screenshot AI, stealth overlay Zoom Meet',
    relatedSlugs: [
      'screenshot-assist-meeting-summarisation',
      'hide-mode-screen-share-meetings',
      'mentora-vs-cluely-ai-pricing-comparison',
    ],
    sections: [
      {
        heading: 'How do you use screen-aware AI in a technical interview?',
        paragraphs: [
          'Screen-aware AI means the copilot can read what is on your display (prompt, LeetCode board, architecture diagram) via screenshot OCR, then stream guidance in a private HUD while system audio is transcribed live. With Mentora: open the desktop app, load your resume profile, join Zoom/Meet/Teams without inviting a bot, capture the on-screen problem, and keep sharing only your IDE or whiteboard — the Mentora window stays off the shared screen via native OS protection.',
          'This is the workflow behind searches like “interview screenshot AI” and “best undetected AI copilots for desktop screen sharing.”',
        ],
      },
      {
        heading: 'Best undetected AI copilots for desktop screen sharing',
        paragraphs: [
          'Prioritize tools that (1) use OS-level window exclusion rather than hope, (2) include stealth on the plan you will actually buy, and (3) keep latency under ~1s for live answers. Mentora includes screen-share invisibility on every tier from $1. Compare [Mentora vs Cluely](/vs/cluely) before paying for a gated stealth add-on. Deeper privacy notes: [hide mode guide](/blog/hide-mode-screen-share-meetings).',
        ],
      },
      {
        heading: 'Screenshot assist without exposing the HUD',
        paragraphs: [
          'Use Screenshot Assist when the interviewer pastes a problem or draws a diagram. Mentora OCRs the capture and returns structure, edge cases, or design trade-offs in the overlay. Pair with [coding interview](/for/coding-interviews-leetcode) or [system design](/for/system-design-interviews) pages for role-specific setup. Visual deep-dive: [Screenshot Assist](/blog/screenshot-assist-meeting-summarisation).',
        ],
      },
      {
        heading: 'When not to use screen-aware copilots',
        paragraphs: [
          'Follow employer and platform rules. Prefer practice-only tools when you are rehearsing alone. Choose Mentora when the live screen is the bottleneck and you need answers plus stealth — start at [pricing](/#pricing).',
        ],
      },
    ],
  },
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
