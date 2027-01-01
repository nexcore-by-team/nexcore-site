import { aboutContent } from '@/config/about';
import { blogConfig } from '@/config/blog';
import { absoluteUrl } from '@/config/seo';
import { siteConfig } from '@/config/site';
import { blogPostPath, type BlogPost } from '@/lib/blog/posts';

function breadcrumbs(post?: BlogPost) {
  const entries = [
    { name: 'Главная', item: absoluteUrl('/') },
    { name: 'Блог', item: absoluteUrl('/blog') },
    ...(post
      ? [{ name: post.title, item: absoluteUrl(blogPostPath(post.slug)) }]
      : []),
  ];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      ...entry,
    })),
  };
}

export function blogStructuredData(posts: readonly BlogPost[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': absoluteUrl('/blog#blog'),
        url: absoluteUrl('/blog'),
        name: blogConfig.title,
        description: blogConfig.description,
        inLanguage: 'ru',
        publisher: {
          '@type': 'Organization',
          '@id': absoluteUrl('/#organization'),
          name: siteConfig.name,
        },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          '@id': absoluteUrl(`${blogPostPath(post.slug)}#article`),
          url: absoluteUrl(blogPostPath(post.slug)),
          headline: post.title,
        })),
      },
      breadcrumbs(),
    ],
  };
}

export function articleStructuredData(post: BlogPost) {
  const url = absoluteUrl(blogPostPath(post.slug));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        url,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: post.title,
        description: post.description,
        image: [absoluteUrl(post.cover.url)],
        datePublished: post.publishedAt,
        ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
        articleSection: post.category,
        inLanguage: 'ru',
        isPartOf: { '@id': absoluteUrl('/blog#blog') },
        author: {
          '@type': 'Person',
          '@id': absoluteUrl('/#person'),
          name: aboutContent.name,
          url: absoluteUrl('/#about'),
        },
        publisher: {
          '@type': 'Organization',
          '@id': absoluteUrl('/#organization'),
          name: siteConfig.name,
          logo: { '@type': 'ImageObject', url: absoluteUrl('/apple-icon.png') },
        },
      },
      breadcrumbs(post),
    ],
  };
}
