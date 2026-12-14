import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, Cloud, CodeXml, Database, Server } from 'lucide-react';
import { SERVICES } from '@/lib/services';
import { Title } from '@/components/motion';
import { iconFor } from './iconFor';
import { ServiceVisual } from './ServiceVisual';

const ICONS = [CodeXml, Cloud, Server, Database, Bot];

/** Full-width service panels that stack on top of each other as the page scrolls. */
export function ServicesStack() {
  return (
    <section className="sv" aria-labelledby="sv-title">
      <div className="sv-head">
        <p className="tag" data-reveal="left">Capabilities</p>
        <Title id="sv-title" text="What I *Build.*" />
        <p data-reveal="rise">Five ways I help teams ship, from the first commit to a monitored production deploy.</p>
      </div>
      <ol className="sv-stack">
        {SERVICES.map((service, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <li key={service.id} style={{ '--i': index } as CSSProperties}>
              <article className="sv-panel lit" data-reveal={index % 2 ? 'left' : 'right'} data-loop>
                <div className="sv-copy">
                  <div className="sv-top">
                    <span className="sv-icon"><Icon size={26} aria-hidden="true" /></span>
                    <span className="sv-num">{String(index + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="sv-tags" aria-label={`${service.title} tools`} data-cascade>
                    {service.tags.map((tag) => {
                      const icon = iconFor(tag);
                      return (
                        <li key={tag}>
                          {icon && <svg width="15" height="15" viewBox="0 0 24 24" fill={icon.color} aria-hidden="true"><path d={icon.path} /></svg>}
                          {tag}
                        </li>
                      );
                    })}
                  </ul>
                  <Link href="/contact" className="text-link" aria-label={`Start a ${service.title} project`}>Start a project <ArrowRight size={15} aria-hidden="true" /></Link>
                </div>
                <ServiceVisual index={index} />
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
