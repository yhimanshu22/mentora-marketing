import { Route, Routes } from 'react-router-dom';

import { FOOTER_LEGAL_LINKS } from './content';
import { BillingPage } from './pages/BillingPage';
import { BillingSuccessPage } from './pages/BillingSuccessPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ComparisonPage, ComparisonsIndexPage } from './pages/ComparisonPage';
import { ForIndexPage, ForPage } from './pages/ForPage';
import { HomePage } from './pages/HomePage';
import { InfoPage } from './pages/InfoPage';
import { LoginPage } from './pages/LoginPage';
import { UseCasePage, UseCasesIndexPage } from './pages/UseCasePage';

export function AppRoutes() {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.18),transparent)] bg-bg">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/billing/success" element={<BillingSuccessPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/use-cases" element={<UseCasesIndexPage />} />
        <Route path="/use-cases/:slug" element={<UseCasePage />} />
        <Route path="/vs" element={<ComparisonsIndexPage />} />
        <Route path="/vs/:slug" element={<ComparisonPage />} />
        <Route path="/for" element={<ForIndexPage />} />
        <Route path="/for/:slug" element={<ForPage />} />
        {FOOTER_LEGAL_LINKS.map((link) => (
          <Route
            key={link.to}
            path={link.to}
            element={<InfoPage pageId={link.pageId} />}
          />
        ))}
      </Routes>
    </div>
  );
}
