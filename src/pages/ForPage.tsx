import { Link, useParams } from 'react-router-dom';

import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';
import { FOR_PAGES, getForPage } from '../content/forPages';
import { container, glassCard } from '../lib/classes';
import { renderLinkedText } from '../lib/richText';
import { forPageJsonLd, getForPageSeo } from '../seo';

export function ForIndexPage() {
  return (
    <>
      <Seo
        page={{
          title: 'Mentora for Coding, System Design & Behavioral Interviews',
          description:
            'Role-specific Mentora pages: coding/LeetCode interviews, system design rounds, and behavioral interviews with stealth desktop AI.',
          path: '/for',
          keywords:
            'AI for coding interviews, AI for system design interviews, AI for behavioral interviews, Mentora for interviews',
        }}
      />
      <Header />
      <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
        <div className={`${container} max-w-3xl`}>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] mb-3">
            Mentora for your interview type
          </h1>
          <p className="text-slate-400 mb-10">
            Narrow landing pages for long-tail technical and role-specific searches — not a generic homepage catch-all.
          </p>
          <ul className="flex flex-col gap-4">
            {FOR_PAGES.map((page) => (
              <li key={page.slug}>
                <Link
                  to={`/for/${page.slug}`}
                  className={`${glassCard} block p-5 hover:border-white/20 transition-colors`}
                >
                  <h2 className="text-base font-semibold text-white mb-1">{page.h1}</h2>
                  <p className="text-sm text-slate-400">{page.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function ForPage() {
  const { slug = '' } = useParams();
  const page = getForPage(slug);
  const seo = getForPageSeo(slug);
  const jsonLd = forPageJsonLd(slug);

  if (!page || !seo) {
    return (
      <>
        <Header />
        <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
          <div className={`${container} max-w-2xl`}>
            <h1 className="font-display text-2xl mb-3">Page not found</h1>
            <Link to="/for" className="text-white hover:text-slate-200 text-sm">
              ← All role pages
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Seo page={seo} jsonLd={jsonLd ?? undefined} />
      <Header />
      <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
        <article className={`${container} max-w-2xl`}>
          <Link
            to="/for"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 mb-5 hover:text-white"
          >
            <i className="fas fa-arrow-left" aria-hidden="true" /> All role pages
          </Link>
          <header className="mb-8">
            <p className="text-xs text-slate-500 mb-1">
              Published{' '}
              <time dateTime={`${page.publishedAt}T00:00:00+05:30`}>
                {new Date(page.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              {' · '}
              Updated{' '}
              <time dateTime={`${page.updatedAt}T00:00:00+05:30`}>
                {new Date(page.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </p>
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] mt-2 mb-3 break-words">
              {page.h1}
            </h1>
            <p className="text-sm text-slate-400">
              For: {page.audience}. Not for: {page.notFor}.
            </p>
          </header>
          <div className={`${glassCard} p-7`}>
            {page.sections.map((section, index) => (
              <section
                key={section.heading ?? `section-${index}`}
                className={index > 0 ? 'mt-6 pt-6 border-t border-white/[0.06]' : undefined}
              >
                {section.heading ? (
                  <h2 className="text-base font-semibold mb-2.5">{section.heading}</h2>
                ) : null}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[0.9rem] text-slate-400 leading-relaxed mt-2.5 first:mt-0">
                    {renderLinkedText(paragraph)}
                  </p>
                ))}
              </section>
            ))}
            <p className="mt-8 pt-6 border-t border-white/[0.06] text-sm text-slate-400">
              Ready to try? See{' '}
              <Link to="/#pricing" className="text-white underline underline-offset-2">
                Mentora pricing
              </Link>
              {page.relatedUseCaseSlug ? (
                <>
                  {' '}
                  or the related{' '}
                  <Link
                    to={`/use-cases/${page.relatedUseCaseSlug}`}
                    className="text-white underline underline-offset-2"
                  >
                    use case
                  </Link>
                </>
              ) : null}
              {' · '}
              <Link to="/vs/cluely" className="text-white underline underline-offset-2">
                Mentora vs Cluely
              </Link>
              .
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
