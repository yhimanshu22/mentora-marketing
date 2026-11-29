import { Link, useParams } from 'react-router-dom';

import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';
import { getUseCase, USE_CASES } from '../content/useCases';
import { container, glassCard } from '../lib/classes';
import { renderLinkedText } from '../lib/richText';
import { getUseCaseSeo, useCaseJsonLd } from '../seo';

export function UseCasesIndexPage() {
  return (
    <>
      <Seo
        page={{
          title: 'Mentora Use Cases — Coding Interviews, Sales Calls, System Design',
          description:
            'Narrow Mentora use cases: coding interview copilot, bot-free sales call assistant, and system design interview AI with screen-share privacy.',
          path: '/use-cases',
          keywords:
            'Mentora use cases, coding interview copilot, sales call AI, system design interview assistant',
        }}
      />
      <Header />
      <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
        <div className={`${container} max-w-3xl`}>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] mb-3">
            Mentora use cases
          </h1>
          <p className="text-slate-400 mb-10">
            One page per narrow job Mentora can win — answered in the first 100 words, with a real workflow.
          </p>
          <ul className="flex flex-col gap-4">
            {USE_CASES.map((useCase) => (
              <li key={useCase.slug}>
                <Link
                  to={`/use-cases/${useCase.slug}`}
                  className={`${glassCard} block p-5 hover:border-white/20 transition-colors`}
                >
                  <h2 className="text-base font-semibold text-white mb-1">{useCase.h1}</h2>
                  <p className="text-sm text-slate-400">{useCase.excerpt}</p>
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

export function UseCasePage() {
  const { slug = '' } = useParams();
  const useCase = getUseCase(slug);
  const seo = getUseCaseSeo(slug);
  const jsonLd = useCaseJsonLd(slug);

  if (!useCase || !seo) {
    return (
      <>
        <Header />
        <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
          <div className={`${container} max-w-2xl`}>
            <h1 className="font-display text-2xl mb-3">Use case not found</h1>
            <Link to="/use-cases" className="text-white hover:text-slate-200 text-sm">
              ← All use cases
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
            to="/use-cases"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 mb-5 hover:text-white"
          >
            <i className="fas fa-arrow-left" aria-hidden="true" /> All use cases
          </Link>
          <header className="mb-8">
            <p className="text-xs text-slate-500 mb-1">
              Published{' '}
              <time dateTime={`${useCase.publishedAt}T00:00:00+05:30`}>
                {new Date(useCase.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              {' · '}
              Updated{' '}
              <time dateTime={`${useCase.updatedAt}T00:00:00+05:30`}>
                {new Date(useCase.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </p>
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] mt-2 mb-3 break-words">
              {useCase.h1}
            </h1>
            <p className="text-sm text-slate-400">
              For: {useCase.audience}. Not for: {useCase.notFor}.
            </p>
          </header>
          <div className={`${glassCard} p-7`}>
            {useCase.sections.map((section, index) => (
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
              </Link>{' '}
              or read{' '}
              <Link
                to="/blog/mentora-vs-cluely-ai-pricing-comparison"
                className="text-white underline underline-offset-2"
              >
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
