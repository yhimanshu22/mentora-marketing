import { GoogleOAuthProvider } from '@react-oauth/google';
import { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';

import { AuthProvider } from './auth/AuthContext';
import { AppRoutes } from './AppRoutes';
import { trackAiReferralOnce } from './lib/analytics';
import { getGoogleClientId, isValidGoogleClientId } from './lib/google';

const googleClientId = getGoogleClientId();

function AiReferralTracker() {
  useEffect(() => {
    trackAiReferralOnce();
  }, []);
  return null;
}

export default function App() {
  const app = (
    <AuthProvider>
      <BrowserRouter>
        <AiReferralTracker />
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );

  if (!isValidGoogleClientId(googleClientId)) {
    return app;
  }

  return <GoogleOAuthProvider clientId={googleClientId}>{app}</GoogleOAuthProvider>;
}
