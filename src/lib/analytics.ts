declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const AI_REFERRER_HOSTS = [
  'chatgpt.com',
  'chat.openai.com',
  'claude.ai',
  'perplexity.ai',
  'gemini.google.com',
  'copilot.microsoft.com',
  'bing.com',
  'you.com',
  'phind.com',
  'poe.com',
] as const;

export function trackEvent(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

function hostFromReferrer(referrer: string): string | null {
  try {
    return new URL(referrer).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

export function detectAiReferrer(referrer = typeof document !== 'undefined' ? document.referrer : ''): string | null {
  const host = hostFromReferrer(referrer);
  if (!host) {
    return null;
  }

  const match = AI_REFERRER_HOSTS.find((aiHost) => host === aiHost || host.endsWith(`.${aiHost}`));
  return match ?? null;
}

/** Fire once per session so AI traffic is a distinct GA4 channel from Google organic. */
export function trackAiReferralOnce(): void {
  if (typeof window === 'undefined' || typeof sessionStorage === 'undefined') {
    return;
  }

  if (sessionStorage.getItem('mentora_ai_referral_tracked')) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const utmSource = (params.get('utm_source') || '').toLowerCase();
  const utmMedium = (params.get('utm_medium') || '').toLowerCase();
  const aiFromUtm =
    utmMedium === 'ai' ||
    ['chatgpt', 'claude', 'perplexity', 'gemini', 'copilot', 'openai'].some((token) =>
      utmSource.includes(token),
    )
      ? utmSource || 'utm_ai'
      : null;

  const aiHost = aiFromUtm ?? detectAiReferrer();
  if (!aiHost) {
    return;
  }

  sessionStorage.setItem('mentora_ai_referral_tracked', aiHost);
  trackEvent('ai_referral', {
    ai_source: aiHost,
    page_path: window.location.pathname,
    transport_type: 'beacon',
  });
  trackEvent('page_view', {
    traffic_channel: 'ai_referral',
    ai_source: aiHost,
  });
}

export function trackSignUp(method: string = 'google'): void {
  trackEvent('sign_up', {
    method,
  });
}

export function trackLogin(method: string = 'google'): void {
  trackEvent('login', {
    method,
  });
}

export function trackDownload(platform?: string, fileName?: string): void {
  trackEvent('file_download', {
    platform,
    file_name: fileName,
  });
}

export function trackPurchase(params: {
  transactionId: string;
  value?: number;
  currency?: string;
  tier?: string;
}): void {
  trackEvent('purchase', {
    transaction_id: params.transactionId,
    value: params.value ?? 1.0,
    currency: params.currency ?? 'USD',
    items: [
      {
        item_id: params.tier ?? 'starter',
        item_name: params.tier ? `Mentora ${params.tier}` : 'Mentora Credits',
        price: params.value ?? 1.0,
        quantity: 1,
      },
    ],
  });
}
