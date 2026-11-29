import { BLOG_POSTS } from './content/blog';
import { USE_CASES } from './content/useCases';
import { FOOTER_LEGAL_LINKS } from './content';

export function getPrerenderRoutes(): string[] {
  return [
    '/',
    '/login',
    '/billing',
    '/billing/success',
    '/blog',
    ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
    '/use-cases',
    ...USE_CASES.map((useCase) => `/use-cases/${useCase.slug}`),
    ...FOOTER_LEGAL_LINKS.map((link) => link.to),
  ];
}
