import { Link, useParams } from 'react-router-dom';

import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';
import { COMPARISONS, getComparison } from '../content/comparisons';
import { container, glassCard } from '../lib/classes';
import { renderLinkedText } from '../lib/richText';
import { comparisonJsonLd, getComparisonSeo } from '../seo';

export function ComparisonsIndexPage() {
  return (
    <>
      <Seo
        page={{
          title: 'Mentora vs Alternatives — Cluely, Final Round AI & More',
          description:
            'Side-by-side Mentora comparisons: Cluely, Final Round AI, and Orchestra Interview Assistant — stealth, latency, pricing, and OS support.',
          path: '/vs',
          keywords:
            'Mentora vs Cluely, Mentora vs Final Round AI, Cluely alternative, interview copilot comparison',
        }}
      />
      <Header />
      <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
        <div className={`${container} max-w-3xl`}>
          <h1 className="font-display text-[clamp(1.75rem,4vw,2.5rem)] mb-3">
            Mentora vs alternatives
          </h1>
          <p className="text-slate-400 mb-10">
            Honest comparison pages for high-intent “alternatives” and “vs” searches — feature matrices, pros/cons, and when the other tool still wins.
          </p>
          <ul className="flex flex-col gap-4">
            {COMPARISONS.map((page) => (
              <li key={page.slug}>
                <Link
                  to={`/vs/${page.slug}`}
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

export function ComparisonPage() {
  const { slug = '' } = useParams();
  const page = getComparison(slug);
  const seo = getComparisonSeo(slug);
  const jsonLd = comparisonJsonLd(slug);

  if (!page || !seo) {
    return (
      <>
        <Header />
        <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
          <div className={`${container} max-w-2xl`}>
            <h1 className="font-display text-2xl mb-3">Comparison not found</h1>
            <Link to="/vs" className="text-white hover:text-slate-200 text-sm">
              ← All comparisons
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
        <article className={`${container} max-w-3xl`}>
          <Link
            to="/vs"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 mb-5 hover:text-white"
          >
            <i className="fas fa-arrow-left" aria-hidden="true" /> All comparisons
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
            <p className="text-sm text-slate-400">{page.excerpt}</p>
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

            <section className="mt-6 pt-6 border-t border-white/[0.06]">
              <h2 className="text-base font-semibold mb-3">
                Feature matrix: Mentora vs {page.competitorName}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-300">
                      <th className="py-2 pr-3 font-medium">Feature</th>
                      <th className="py-2 pr-3 font-medium">Mentora</th>
                      <th className="py-2 font-medium">{page.competitorName}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {page.matrix.map((row) => (
                      <tr key={row.feature} className="border-b border-white/[0.06] text-slate-400 align-top">
                        <td className="py-2.5 pr-3 text-slate-300">{row.feature}</td>
                        <td className="py-2.5 pr-3">{row.mentora}</td>
                        <td className="py-2.5">{row.competitor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-6 pt-6 border-t border-white/[0.06] grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-base font-semibold mb-2">Mentora pros</h2>
                <ul className="list-disc pl-5 text-[0.9rem] text-slate-400 space-y-1.5">
                  {page.mentoraPros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 className="text-sm font-semibold mt-4 mb-2 text-slate-300">Mentora cons</h3>
                <ul className="list-disc pl-5 text-[0.9rem] text-slate-400 space-y-1.5">
                  {page.mentoraCons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-base font-semibold mb-2">{page.competitorName} pros</h2>
                <ul className="list-disc pl-5 text-[0.9rem] text-slate-400 space-y-1.5">
                  {page.competitorPros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 className="text-sm font-semibold mt-4 mb-2 text-slate-300">
                  {page.competitorName} cons
                </h3>
                <ul className="list-disc pl-5 text-[0.9rem] text-slate-400 space-y-1.5">
                  {page.competitorCons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="mt-6 pt-6 border-t border-white/[0.06]">
              <h2 className="text-base font-semibold mb-2">Explicit use cases</h2>
              <p className="text-[0.9rem] text-slate-400 leading-relaxed">
                <span className="text-slate-300">Mentora:</span> {page.bestForMentora}
              </p>
              <p className="text-[0.9rem] text-slate-400 leading-relaxed mt-2">
                <span className="text-slate-300">{page.competitorName}:</span> {page.bestForCompetitor}
              </p>
            </section>

            <section className="mt-6 pt-6 border-t border-white/[0.06]">
              <h2 className="text-base font-semibold mb-3">FAQ</h2>
              <div className="flex flex-col gap-4">
                {page.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="text-sm font-semibold text-slate-200 mb-1">{faq.question}</h3>
                    <p className="text-[0.9rem] text-slate-400 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <p className="mt-8 pt-6 border-t border-white/[0.06] text-sm text-slate-400">
              Ready to try? See{' '}
              <Link to="/#pricing" className="text-white underline underline-offset-2">
                Mentora pricing
              </Link>
              {page.relatedBlogSlug ? (
                <>
                  {' '}
                  or the long-form{' '}
                  <Link
                    to={`/blog/${page.relatedBlogSlug}`}
                    className="text-white underline underline-offset-2"
                  >
                    blog comparison
                  </Link>
                </>
              ) : null}
              .
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
