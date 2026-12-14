import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Title } from '@/components/motion';

const order = (value: number) => ({ '--order': value }) as CSSProperties;

type Props = {
  crumb: string;
  tag: string;
  /** Wrap the highlighted phrase in asterisks: "Ways to *Work Together.*" */
  title: string;
  titleId?: string;
  sub?: ReactNode;
  children?: ReactNode;
};

/** The opening band of every inner page: a turning orbit behind a title that writes itself. */
export function PageHero({ crumb, tag, title, titleId = 'pg-title', sub, children }: Props) {
  return (
    <section className="pg-hero" aria-labelledby={titleId} data-depth-root data-loop>
      <span className="pg-sky" data-depth style={{ '--depth': -16 } as CSSProperties} aria-hidden="true"><i className="pg-glow" /></span>
      <span className="pg-sky" data-depth style={{ '--depth': 22 } as CSSProperties} aria-hidden="true">
        <i className="pg-ring"><b /><b /></i>
        <i className="pg-ring is-wide"><b /><b /><b /></i>
      </span>
      <div className="pg-in" data-exit>
        <nav className="pg-crumb" aria-label="Breadcrumb" data-reveal="rise" data-when="load">
          <Link href="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{crumb}</span>
        </nav>
        <p className="tag" data-reveal="left" data-when="load" style={order(1)}>{tag}</p>
        <Title as="h1" id={titleId} text={title} load />
        {sub && <p className="pg-sub" data-reveal="rise" data-when="load" style={order(5)}>{sub}</p>}
        {children && <div className="pg-actions" data-reveal="rise" data-when="load" style={order(6)}>{children}</div>}
      </div>
    </section>
  );
}
