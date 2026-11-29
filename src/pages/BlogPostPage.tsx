import { Link, useParams } from 'react-router-dom';

import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Seo } from '../components/Seo';
import { BLOG_POSTS, getBlogPost } from '../content/blog';
import { container, glassCard } from '../lib/classes';
import { renderLinkedText } from '../lib/richText';
import { blogPostJsonLd, getBlogPostSeo } from '../seo';

export function BlogPostPage() {
  const { slug = '' } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return (
      <>
        <Header />
        <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
          <div className={`${container} max-w-2xl`}>
            <h1 className="font-display text-2xl mb-3">Article not found</h1>
            <p className="text-slate-400 mb-6">This blog post does not exist.</p>
            <Link to="/blog" className="text-white hover:text-slate-200 text-sm">
              ← Back to blog
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const seo = getBlogPostSeo(post);
  const related = (post.relatedSlugs ?? [])
    .map((relatedSlug) => BLOG_POSTS.find((item) => item.slug === relatedSlug))
    .filter((item): item is (typeof BLOG_POSTS)[number] => Boolean(item));

  return (
    <>
      <Seo page={seo} jsonLd={blogPostJsonLd(post)} />
      <Header />
      <main className="w-full overflow-x-hidden py-20 max-sm:py-14">
        <article className={`${container} max-w-2xl`}>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 mb-5 hover:text-white"
          >
            <i className="fas fa-arrow-left" aria-hidden="true" /> Back to blog
          </Link>
          <header className="mb-8">
            <p className="text-xs text-slate-500 mb-1">
              Published{' '}
              <time dateTime={`${post.publishedAt}T00:00:00+05:30`}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              {' · '}
              Updated{' '}
              <time dateTime={`${post.updatedAt}T00:00:00+05:30`}>
                {new Date(post.updatedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>{' '}
              · {post.readMinutes} min read
            </p>
            <h1 className="font-display text-[clamp(1.75rem,4vw,2.25rem)] mt-2 mb-3 break-words">
              {post.title}
            </h1>
            <p className="text-slate-400">{post.excerpt}</p>
          </header>
          <div className={`${glassCard} p-7`}>
            {post.sections.map((section, index) => (
              <section
                key={section.heading ?? `section-${index}`}
                className={index > 0 ? 'mt-6 pt-6 border-t border-white/[0.06]' : undefined}
              >
                {section.heading ? (
                  <h2 className="text-base font-semibold mb-2.5">{section.heading}</h2>
                ) : null}
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[0.9rem] text-slate-400 leading-relaxed mt-2.5 first:mt-0"
                  >
                    {renderLinkedText(paragraph)}
                  </p>
                ))}
              </section>
            ))}
            <p className="mt-8 pt-6 border-t border-white/[0.06] text-sm text-slate-400">
              Next step:{' '}
              <Link to="/#pricing" className="text-white underline underline-offset-2">
                Mentora pricing
              </Link>{' '}
              ·{' '}
              <Link to="/use-cases" className="text-white underline underline-offset-2">
                Use cases
              </Link>{' '}
              ·{' '}
              <Link to="/#download" className="text-white underline underline-offset-2">
                Download
              </Link>
            </p>
          </div>
          {related.length > 0 ? (
            <aside className="mt-10">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
                Related guides
              </h2>
              <ul className="flex flex-col gap-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="text-sm text-slate-300 hover:text-white underline underline-offset-2"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
}
