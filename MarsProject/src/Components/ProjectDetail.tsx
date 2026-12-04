import type { ReactNode } from 'react';

import { withBase } from '../paths';

// Types for the data that each project page gives to these components
export type Detail = { label: string; value: string };
export type ProcessStep = { step: string; text: string };
export type NextProject = { label: string; title: string; href: string };

// Turns 0, 1, 2 into 01, 02, 03 for the process steps
const formatStepNumber = (index: number) => String(index + 1).padStart(2, '0');

// Small label and big title at the top of a project page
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

// List of labels and values, used for the facts strip and the credits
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

// Quote, description and credits of the project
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
      {/* The quote is optional */}
      {quote && <p className="videography-quote">{quote}</p>}

      <div className="videography-about">
        <span className="videography-label">ABOUT THE PROJECT</span>

        {/* One paragraph for each item of the description */}
        {description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {/* Credits */}
        <DetailList items={details} className="videography-credits" />
      </div>
    </div>
  );
}

// Section with a label, a title and any content inside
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

// Numbered steps that show how the project was made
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

// Image with a caption, lazy loading is for images further down the page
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

// Links at the bottom: back to Projects and on to the next project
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
