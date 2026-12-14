import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CalendarDays, Clock, UserRound } from 'lucide-react';
import { BlogCover } from '@/components/home/BlogCover';
import { EmberShell } from '@/components/home/EmberShell';
import { BLOG_POSTS } from '@/lib/posts';
import '@/components/home/case-study.css';
import '@/components/home/article.css';

interface ArticleProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);
  if (!post) return { title: 'Article Not Found' };
  const images = ['/images/og-image.png'];
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: { title: post.title, description: post.excerpt, type: 'article', url: `/blogs/${slug}`, images },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images },
  };
}

export default async function ArticlePage({ params }: ArticleProps) {
  const { slug } = await params;
  const index = BLOG_POSTS.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const post = BLOG_POSTS[index];
  const previous = BLOG_POSTS[index - 1];
  const next = BLOG_POSTS[index + 1];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: new Date(`${post.date} UTC`).toISOString().slice(0, 10),
    articleSection: post.category,
    url: `https://mkmahmud.dev/blogs/${slug}`,
    author: { '@type': 'Person', name: post.author, url: 'https://mkmahmud.dev' },
  };

  return (
    <EmberShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="cs ar">
        <header className="cs-hero">
          <span className="cs-glow" aria-hidden="true" />
          <div className="cs-wrap">
            <div className="cs-crumbs" data-reveal="rise" data-when="load">
              <Link href="/blogs" className="cs-back"><ArrowLeft size={16} aria-hidden="true" /> All articles</Link>
              <span className="cs-cat">{post.category}</span>
            </div>
            <h1 data-reveal="left" data-when="load">{post.title}</h1>
            <p className="cs-summary" data-reveal="rise" data-when="load">{post.excerpt}</p>
            <ul className="ar-meta" data-cascade data-when="load">
              <li><UserRound size={15} aria-hidden="true" /> {post.author}</li>
              <li><CalendarDays size={15} aria-hidden="true" /> {post.date}</li>
              <li><Clock size={15} aria-hidden="true" /> {post.readTime}</li>
            </ul>
          </div>
        </header>

        <div className="cs-wrap ar-grid">
          <div className="ar-cover" data-reveal="wipe"><BlogCover index={index % 4} /></div>
          <div className="ar-body">
            {post.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link href="/contact" className="text-link">Talk to me about this <ArrowRight size={15} /></Link>
          </div>
        </div>

        <nav className="cs-section cs-wrap cs-pager" aria-label="More articles">
          {previous ? (
            <Link href={`/blogs/${previous.slug}`} className="cs-page" data-reveal="left">
              <small><ArrowLeft size={14} aria-hidden="true" /> Previous</small>
              <strong>{previous.title}</strong>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/blogs/${next.slug}`} className="cs-page is-next" data-reveal="right">
              <small>Next <ArrowRight size={14} aria-hidden="true" /></small>
              <strong>{next.title}</strong>
            </Link>
          )}
        </nav>
      </article>
    </EmberShell>
  );
}
