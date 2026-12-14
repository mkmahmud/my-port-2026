'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { Title } from '@/components/motion';
import { BLOG_POSTS as POSTS } from '@/lib/posts';
import { BlogCover } from './BlogCover';

/** The article list. `bare` drops the visible header on pages that already have one. */
export function BlogList({ bare = false }: { bare?: boolean }) {
  const list = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const movers = useRef<{ x: (v: number) => void; y: (v: number) => void; r: (v: number) => void } | null>(null);
  const last = useRef(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (!float.current) return;
    movers.current = {
      x: gsap.quickTo(float.current, 'x', { duration: 0.55, ease: 'power3.out' }),
      y: gsap.quickTo(float.current, 'y', { duration: 0.55, ease: 'power3.out' }),
      r: gsap.quickTo(float.current, 'rotation', { duration: 0.7, ease: 'power3.out' }),
    };
  }, []);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || !list.current || !movers.current) return;
    const box = list.current.getBoundingClientRect();
    const x = event.clientX - box.left;
    movers.current.x(x);
    movers.current.y(event.clientY - box.top);
    movers.current.r(gsap.utils.clamp(-7, 7, (x - last.current) * 0.3));
    last.current = x;
  };

  return (
    <section className="bl" aria-labelledby="bl-title">
      {bare ? <h2 id="bl-title" className="sr-only">All articles</h2> : (
        <header className="bl-head">
          <div>
            <p className="tag" data-reveal="left">From my blog</p>
            <Title id="bl-title" text="Latest Insights *& Articles.*" />
          </div>
          <Link href="/blogs" className="text-link" data-reveal="right">View All Posts <ArrowRight size={15} /></Link>
        </header>
      )}

      <div
        ref={list}
        className="bl-list"
        onPointerMove={follow}
        onPointerEnter={(event) => { if (list.current) last.current = event.clientX - list.current.getBoundingClientRect().left; }}
        onPointerLeave={() => setHover(null)}
      >
        {POSTS.map((post, index) => {
          const inner = (
            <>
              <span className="bl-thumb"><BlogCover index={index % 4} /></span>
              <span className="bl-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="bl-main">
                <span className="bl-cat">{post.category}</span>
                <strong>{post.title}</strong>
              </span>
              <span className="bl-meta"><span>{post.date}</span><span>{post.readTime}</span></span>
              <span className="bl-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </>
          );
          const className = `bl-row ${hover !== null && hover !== index ? 'is-dim' : ''}`;
          return (
            <Link key={post.id} href={`/blogs/${post.slug}`} className={className} data-reveal="left" onPointerEnter={() => setHover(index)}>
              {inner}
            </Link>
          );
        })}

        <div ref={float} className={`bl-float ${hover !== null ? 'is-on' : ''}`} aria-hidden="true">
          {POSTS.map((post, index) => (
            <div key={post.id} className={`bl-float-card ${hover === index ? 'is-shown' : ''}`}>
              <BlogCover index={index % 4} />
              <p>{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
