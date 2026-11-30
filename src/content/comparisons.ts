export type ComparisonMatrixRow = {
  feature: string;
  mentora: string;
  competitor: string;
};

export type ComparisonFaq = {
  question: string;
  answer: string;
};

export type ComparisonPage = {
  slug: string;
  competitorName: string;
  title: string;
  h1: string;
  excerpt: string;
  keywords: string;
  publishedAt: string;
  updatedAt: string;
  bestForMentora: string;
  bestForCompetitor: string;
  matrix: readonly ComparisonMatrixRow[];
  mentoraPros: readonly string[];
  mentoraCons: readonly string[];
  competitorPros: readonly string[];
  competitorCons: readonly string[];
  sections: readonly { heading?: string; paragraphs: readonly string[] }[];
  faqs: readonly ComparisonFaq[];
  relatedBlogSlug?: string;
};

export const COMPARISONS: readonly ComparisonPage[] = [
  {
    slug: 'cluely',
    competitorName: 'Cluely',
    title: 'Mentora vs Cluely — Pricing, Stealth & Live Interview Copilot',
    h1: 'Mentora vs Cluely: which live AI interview copilot should you use?',
    excerpt:
      'Looking for a Cluely alternative? Compare Mentora vs Cluely on stealth mode, real-time latency, pricing, and Windows/macOS support — with an honest feature matrix.',
    keywords:
      'Mentora vs Cluely, Cluely alternative, Cluely pricing, undetectable interview assistant, live AI interview copilot comparison, stealth desktop overlay',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    bestForMentora: 'Best for technical interviews, coding screens, and candidates who need stealth included under $50/mo',
    bestForCompetitor: 'Best if your team is already standardized on Cluely or needs a Cluely-specific sales workflow',
    matrix: [
      { feature: 'Stealth / screen-share invisible overlay', mentora: 'Included on every plan', competitor: 'Often gated (~$149.99/mo undetectability tier)' },
      { feature: 'Real-time audio latency', mentora: 'Sub-second (Groq Whisper target ~<800ms)', competitor: 'Live transcription; latency varies by plan/region' },
      { feature: 'Entry pricing', mentora: 'Starter $1 (15 credits)', competitor: 'Free tier + Pro ~$19.99/mo' },
      { feature: 'Typical paid plan', mentora: 'Pro $20/mo · Ultimate $50/mo · Magic $95/mo', competitor: 'Pro + stealth can approach ~$150/mo' },
      { feature: 'OS support', mentora: 'Windows 10+, macOS 11+', competitor: 'Desktop apps (Windows/macOS)' },
      { feature: 'Meeting bots', mentora: 'None — local system audio', competitor: 'Bot-free desktop approach' },
      { feature: 'Resume / profile grounding', mentora: 'Unlimited custom profiles', competitor: 'Document uploads with plan limits' },
      { feature: 'Screenshot / screen-aware assist', mentora: 'Yes (LeetCode, boards, prompts)', competitor: 'Varies by product surface' },
      { feature: 'Self-host / source license', mentora: '$499 one-time source license', competitor: 'No equivalent source license' },
    ],
    mentoraPros: [
      'Screen-share invisibility included from $1 — not an upsell',
      'Credit pricing that fits a 2–4 week interview cycle',
      'Resume-grounded answers + screenshot assist for coding/system design',
      'Optional $499 source license for self-hosting',
    ],
    mentoraCons: [
      'Younger brand than Cluely; fewer third-party reviews',
      'No deep Cluely-ecosystem integrations',
      'Credit model needs a quick learn vs flat “unlimited” marketing',
    ],
    competitorPros: [
      'Strong brand recognition in the stealth-copilot category',
      'Mature sales/workflow positioning for some teams',
      'Existing user base and ecosystem familiarity',
    ],
    competitorCons: [
      'Full undetectability often priced as a premium add-on (~$149.99/mo)',
      'Easy to overspend for a short interview window',
      'Stealth gated behind top tiers frustrates candidates shopping alternatives',
    ],
    sections: [
      {
        paragraphs: [
          'Which is better, Mentora or Cluely? For most candidates and solo professionals, Mentora wins on price-for-privacy: native OS window protection on every plan starting at $1, sub-second transcription, and resume-grounded live answers without a meeting bot. Cluely can still win if your org already standardized on it or you need a Cluely-only workflow Mentora does not offer yet.',
          'Both tools aim at live guidance during calls. The buying decision is whether stealth is included, how fast transcripts arrive, and whether you want credit-based pricing instead of a high monthly stealth lock-in.',
        ],
      },
      {
        heading: 'Best for technical interviews vs sales workflows',
        paragraphs: [
          'Choose Mentora when the job is live coding, system design, or behavioral rounds with a private overlay on Zoom, Meet, or Teams. See [coding interview copilot](/for/coding-interviews-leetcode) and [system design](/for/system-design-interviews).',
          'Choose Cluely when your team already runs on Cluely playbooks or you specifically need their sales-oriented packaging. For a broader list, read [top Cluely alternatives](/blog/top-cluely-alternatives-live-ai-copilots).',
        ],
      },
      {
        heading: 'Honest recommendation',
        paragraphs: [
          'Validate Mentora for $1 before renewing a ~$150/mo stealth tier. If Cluely’s integrations are mandatory for your company, stay — otherwise Mentora is the stronger Cluely alternative for live technical interviews.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Mentora a good Cluely alternative?',
        answer:
          'Yes for most candidates: Mentora includes screen-share-invisible overlay on all plans from $1, targets sub-second transcription, and grounds answers in your resume — without a meeting bot.',
      },
      {
        question: 'Does Mentora show up on screen share like some copilots?',
        answer:
          'Mentora uses native OS window content protection on Windows and macOS so the HUD stays off shared screens on every plan, not only a top stealth tier.',
      },
      {
        question: 'How does Mentora pricing compare to Cluely?',
        answer:
          'Mentora starts at $1 (15 credits), with Pro at $20/mo, Ultimate $50/mo, and Magic $95/mo. Cluely’s full undetectability is commonly packaged near $149.99/mo — a poor fit for a short interview cycle.',
      },
    ],
    relatedBlogSlug: 'mentora-vs-cluely-ai-pricing-comparison',
  },
  {
    slug: 'final-round-ai',
    competitorName: 'Final Round AI',
    title: 'Mentora vs Final Round AI — Live Copilot vs Interview Practice',
    h1: 'Mentora vs Final Round AI: live stealth copilot or practice platform?',
    excerpt:
      'Looking for a Final Round AI alternative? Compare Mentora vs Final Round AI on live overlay stealth, latency, pricing, and when practice tools still win.',
    keywords:
      'Mentora vs Final Round AI, Final Round AI alternative, best Final Round AI alternative, live interview copilot, interview practice AI comparison',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    bestForMentora: 'Best for live interviews where you need real-time answers and an undetected desktop overlay',
    bestForCompetitor: 'Best for structured mock interviews and practice drills before the real screen',
    matrix: [
      { feature: 'Primary job', mentora: 'Live call/interview copilot during the real screen', competitor: 'Interview practice / mock coaching focus' },
      { feature: 'Stealth desktop overlay', mentora: 'Included (Windows/macOS window protection)', competitor: 'Not the same “always-on live stealth HUD” job' },
      { feature: 'Real-time latency', mentora: 'Sub-second audio → guidance loop', competitor: 'Practice sessions; not optimized as live stealth HUD' },
      { feature: 'Entry pricing', mentora: 'Starter $1', competitor: 'Often $90–$150+/mo depending on package' },
      { feature: 'OS support', mentora: 'Windows 10+, macOS 11+', competitor: 'Web/app surfaces for practice workflows' },
      { feature: 'Meeting bots', mentora: 'None', competitor: 'Practice-centric; not bot-free live overlay' },
      { feature: 'Coding / LeetCode assist', mentora: 'Screenshot Assist + live HUD', competitor: 'Strong practice/coding prep positioning' },
      { feature: 'Screen-share invisible on paid base plans', mentora: 'Yes on all plans', competitor: 'Different product category' },
    ],
    mentoraPros: [
      'Built for the live interview, not only rehearsal',
      'Stealth overlay included without a premium lock-in',
      'Transparent credit pricing from $1',
      'Works on real Zoom/Meet/Teams screens',
    ],
    mentoraCons: [
      'Less of a guided “mock interview curriculum” product',
      'You bring your own practice problems if you want drills',
    ],
    competitorPros: [
      'Strong for mock interviews and structured practice',
      'Helpful when you need coaching loops before offer season',
    ],
    competitorCons: [
      'Higher monthly cost for many packages ($90–$150+/mo)',
      'Not a 1:1 substitute when you need live stealth during the real call',
      'Easy lock-in for a short interview window',
    ],
    sections: [
      {
        paragraphs: [
          'Mentora vs Final Round AI is usually a category choice: Mentora is a live desktop copilot with sub-second transcription and a screen-share-invisible overlay; Final Round AI is stronger when you want practice and mock interview structure. If your bottleneck is the real screen tomorrow morning, Mentora is the better Final Round AI alternative for live stealth guidance.',
          'Candidates often search “Final Round AI alternative” after sticker shock. Mentora’s Starter plan is $1 so you can validate the live workflow before paying for a practice suite you may not need.',
        ],
      },
      {
        heading: 'Best for coding interviews vs practice mode',
        paragraphs: [
          'Use Mentora for [coding interviews / LeetCode screens](/for/coding-interviews-leetcode) and [behavioral rounds](/for/behavioral-rounds) when the interviewer is live. Keep Final Round AI (or similar) if your main gap is rehearsal volume, not live overlay privacy.',
        ],
      },
      {
        heading: 'Honest recommendation',
        paragraphs: [
          'Pick Final Round AI for deliberate practice. Pick Mentora when you need answers during the real interview without showing an AI window on screen share — see also [Cluely alternatives](/blog/top-cluely-alternatives-live-ai-copilots).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Mentora a Final Round AI alternative?',
        answer:
          'Yes if you need a live stealth interview copilot. Final Round AI is stronger for mock practice; Mentora is stronger for real-time desktop guidance with screen-share invisibility included.',
      },
      {
        question: 'Which is cheaper for a short interview cycle?',
        answer:
          'Mentora starts at $1 and Pro is $20/mo. Final Round AI packages commonly land in the $90–$150+/mo range — usually worse for a 2–4 week loop if you only need live stealth.',
      },
      {
        question: 'Can Mentora help with coding interviews like Final Round AI?',
        answer:
          'Mentora provides live screenshot assist and resume-grounded answers during the screen. For curriculum-style mocks, pair Mentora with your own practice set or a practice-focused tool.',
      },
    ],
    relatedBlogSlug: 'top-cluely-alternatives-live-ai-copilots',
  },
  {
    slug: 'orchestra-interview-assistant',
    competitorName: 'Orchestra Interview Assistant',
    title: 'Mentora vs Orchestra Interview Assistant — Live Overlay Compared',
    h1: 'Mentora vs Orchestra Interview Assistant: live AI for real screens',
    excerpt:
      'Compare Mentora vs Orchestra Interview Assistant on stealth overlay, latency, pricing, OS support, and which fits technical interviews vs assisted workflows.',
    keywords:
      'Mentora vs Orchestra Interview Assistant, Orchestra Interview Assistant alternative, interview assistant comparison, live AI interview overlay',
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    bestForMentora: 'Best for candidates who need a stealth desktop HUD with transparent credit pricing',
    bestForCompetitor: 'Best if Orchestra’s specific interview workflow or packaging already fits your team',
    matrix: [
      { feature: 'Stealth / invisible overlay', mentora: 'Native OS protection on all plans', competitor: 'Depends on Orchestra plan/features' },
      { feature: 'Real-time latency', mentora: 'Sub-second transcription target', competitor: 'Live assist; verify on your network' },
      { feature: 'Pricing transparency', mentora: 'Public $1 / $20 / $50 / $95 credit plans', competitor: 'Check current Orchestra packaging' },
      { feature: 'OS support', mentora: 'Windows + macOS desktop app', competitor: 'Confirm current desktop/web support' },
      { feature: 'Meeting bots', mentora: 'Bot-free local audio capture', competitor: 'Varies — prefer bot-free for interviews' },
      { feature: 'Resume grounding', mentora: 'Unlimited profiles', competitor: 'Varies by product' },
      { feature: 'Screenshot / screen-aware AI', mentora: 'Yes', competitor: 'Varies' },
      { feature: 'Source / self-host option', mentora: '$499 source license', competitor: 'Typically none' },
    ],
    mentoraPros: [
      'Clear public pricing with stealth included',
      'Built for coding, system design, and live calls',
      'Windows and macOS desktop overlay',
      'Markdown/llms.txt-friendly product facts for buyers comparing options',
    ],
    mentoraCons: [
      'Newer brand; fewer directory reviews than incumbents',
      'Credit model vs “all-you-can-eat” marketing elsewhere',
    ],
    competitorPros: [
      'May fit teams already evaluating Orchestra-specific flows',
      'Another option in the interview-assistant category',
    ],
    competitorCons: [
      'Buyers must verify stealth, latency, and OS claims on the current plan',
      'Less public, citation-friendly pricing detail than Mentora publishes',
    ],
    sections: [
      {
        paragraphs: [
          'Mentora vs Orchestra Interview Assistant comes down to whether you want a documented stealth desktop copilot with public credit pricing. Mentora ships a screen-share-invisible overlay on Windows and macOS, sub-second audio transcription, and resume-grounded answers starting at $1.',
          'If Orchestra already matches your company’s preferred interview workflow, stay. If you are searching for an Orchestra Interview Assistant alternative with unmistakable pricing and included stealth, Mentora is the clearer pick for live technical interviews.',
        ],
      },
      {
        heading: 'Best for technical interviews',
        paragraphs: [
          'Mentora is built for [coding interviews](/for/coding-interviews-leetcode), [system design](/for/system-design-interviews), and [behavioral rounds](/for/behavioral-rounds). Pair this page with [how screen-aware AI works in interviews](/blog/screen-aware-ai-technical-interviews).',
        ],
      },
      {
        heading: 'Honest recommendation',
        paragraphs: [
          'Trial Mentora for $1 and confirm stealth on your own Zoom/Meet share before committing to any interview assistant monthly plan. Prefer the tool that publishes OS support, latency targets, and stealth inclusion in writing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is Mentora an alternative to Orchestra Interview Assistant?',
        answer:
          'Yes. Mentora is a desktop AI interview copilot with bot-free audio, resume grounding, and screen-share-invisible overlay included on every plan.',
      },
      {
        question: 'What should I compare before switching?',
        answer:
          'Stealth inclusion, real-time latency, Windows/macOS support, whether a bot joins the call, and total cost for a 2–4 week interview cycle.',
      },
      {
        question: 'Does Mentora work during live technical interviews?',
        answer:
          'Yes — Mentora is designed for live coding and system design screens with screenshot assist and a private HUD that stays off shared screens.',
      },
    ],
  },
] as const;

export function getComparison(slug: string): ComparisonPage | undefined {
  return COMPARISONS.find((page) => page.slug === slug);
}
