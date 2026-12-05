import { useEffect } from 'react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';

import { useAuth } from '../auth/AuthContext';
import { Footer } from '../components/Footer';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';
import { container, glassCard } from '../lib/classes';
import { getGoogleClientId, isValidGoogleClientId } from '../lib/google';
import { PAGE_SEO } from '../seo';

export function LoginPage() {
  const { isAuthenticated, token } = useAuth();
  const [searchParams] = useSearchParams();
  const isMobileSource = searchParams.get('source') === 'mobile';
  const mobileRedirectUrl =
    isMobileSource && token ? `mentora://auth?token=${encodeURIComponent(token)}` : null;

  const googleClientId = getGoogleClientId();
  const googleConfigured = isValidGoogleClientId(googleClientId);

  useEffect(() => {
    if (mobileRedirectUrl) {
      window.location.href = mobileRedirectUrl;
    }
  }, [mobileRedirectUrl]);

  if (isAuthenticated && !isMobileSource) {
    return <Navigate to="/" replace />;
  }

  if (isAuthenticated && mobileRedirectUrl) {
    return (
      <>
        <Seo page={PAGE_SEO.login} />
        <Header />
        <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
          <div className={`${container} max-w-md`}>
            <div className={`${glassCard} p-8 text-center`}>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-3">
                Signed in
              </p>
              <h1 className="font-display text-2xl font-bold mb-2">Return to Mentora Mobile</h1>
              <p className="text-sm text-slate-400 mb-6">
                Tap below if the Mentora app did not open automatically.
              </p>
              <a
                href={mobileRedirectUrl}
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-slate-200 transition-colors"
              >
                Open Mentora Mobile
              </a>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Seo page={PAGE_SEO.login} />
      <Header />
      <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
        <div className={`${container} max-w-md`}>
          <div className={`${glassCard} p-8 text-center`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
              Sign in
            </p>
            <h1 className="font-display text-2xl font-bold mb-2">Sign in to Mentora</h1>
            <p className="text-sm text-slate-400 mb-8">
              Sign in with Google to access your account and sync your Mentora experience.
            </p>

            {googleConfigured ? (
              <div className="flex justify-center">
                <GoogleSignInButton text="signin_with" skipRedirect={isMobileSource} />
              </div>
            ) : (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-left text-sm text-amber-100">
                <p className="font-medium mb-1">Google sign-in is not configured correctly.</p>
                <p className="text-amber-200/80 mb-2">
                  Set a valid <code className="text-amber-50">VITE_GOOGLE_CLIENT_ID</code> in your{' '}
                  <code className="text-amber-50">.env</code> file (local) or Vercel environment
                  variables (production).
                </p>
                {googleClientId ? (
                  <p className="text-amber-200/80 text-xs break-all">
                    Current value looks invalid: <code className="text-amber-50">{googleClientId}</code>
                  </p>
                ) : null}
              </div>
            )}

            <p className="text-xs text-slate-500 mt-8">
              By continuing, you agree to our{' '}
              <Link to="/terms-of-service" className="text-white hover:text-slate-200">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy-policy" className="text-white hover:text-slate-200">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
