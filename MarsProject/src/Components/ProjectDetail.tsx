import type { ReactNode } from 'react';

import { withBase } from '../paths';

export type Detail = { label: string; value: string };
export type ProcessStep = { step: string; text: string };
export type NextProject = { label: string; title: string; href: string };

const formatStepNumber = (index: number) => String(index + 1).padStart(2, '0');

export function ProjectHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="videography-heading">
      <span className="videography-label">{eyebrow}</span>
      <h1>{title}</h1>
    </div>
  );
}

export function DetailList({
  items,
  className,
}: {
  items: Detail[];
  className: string;
}) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectIntro({
  quote,
  description,
  details,
}: {
  quote?: string;
  description: string[];
  details: Detail[];
}) {
  return (
    <div className="videography-intro">
      {quote && <p className="videography-quote">{quote}</p>}

      <div className="videography-about">
        <span className="videography-label">ABOUT THE PROJECT</span>

        {description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <DetailList items={details} className="videography-credits" />
      </div>
    </div>
  );
}

export function ProjectSection({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="videography-section">
      <div className="videography-section-head">
        <div>
          <span className="videography-label">{label}</span>
          <h2>{title}</h2>
        </div>
      </div>

      {children}
    </section>
  );
}

export function ProcessList({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="videography-process">
      {steps.map((item, index) => (
        <li key={item.step}>
          <span className="videography-process-number">
            {formatStepNumber(index)}
          </span>
          <h3>{item.step}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function ProjectFigure({
  src,
  alt,
  caption,
  lazy = false,
}: {
  src: string;
  alt: string;
  caption: string;
  lazy?: boolean;
}) {
  return (
    <figure className="project-figure">
      <div className="project-figure-frame">
        <img src={src} alt={alt} loading={lazy ? 'lazy' : undefined} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ProjectNav({ next }: { next: NextProject }) {
  return (
    <nav className="videography-nav">
      <a href={withBase('/projects')}>
        <span className="videography-nav-label">← Back</span>
        <span className="videography-nav-title">Projects</span>
      </a>

      <a href={withBase(next.href)}>
        <span className="videography-nav-label">{next.label} →</span>
        <span className="videography-nav-title">{next.title}</span>
      </a>
    </nav>
  );
}
