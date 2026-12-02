import PenSketch from '../assets/PlantBuddy-Pen3-web.jpg';
import PenDock from '../assets/PlantBuddy-Pen-web.jpg';
import PenDevice from '../assets/PlantBuddy-Pen1-web.jpg';
import Brainstorm from '../assets/PlantBuddy-Brainstorm-web.jpg';
import Sketches from '../assets/PlantBuddy-Examples-web.jpg';
import AppScreens from '../assets/PlantBuddy-AppPics-web.jpg';
import PageLayout from '../Components/PageLayout';
import {
  DetailList,
  ProcessList,
  ProjectFigure,
  ProjectHeading,
  ProjectIntro,
  ProjectNav,
  ProjectSection,
} from '../Components/ProjectDetail';
import { projectDetailStyles as styles } from './projectDetailStyles';

const project = {
  title: 'Plant Buddy',
  eyebrow: 'INTERACTION DESIGN / PRODUCT & APP',
  quote: 'How might we help plant owners understand what their plants need?',
  description: [
    'Plant Buddy is a plant-health monitoring concept that combines a small, pencil-shaped device placed in the soil with a companion mobile app. It is designed for beginner plant owners who love plants but are not always sure how to look after them.',
    'The device reads soil moisture, temperature and light, while the app turns those readings into a clear status, explains what is wrong and suggests what to do next. We presented the idea through a cardboard prototype of the device and its charging dock, together with hand-drawn app wireframes.',
  ],
  meta: [
    { label: 'Type', value: 'Product & App' },
    { label: 'Year', value: '2026' },
    { label: 'Team', value: '3 designers' },
    { label: 'Prototype', value: 'Low-fidelity' },
    { label: 'Tools', value: 'Sketching & Cardboard' },
  ],
  details: [
    { label: 'Team', value: 'Rohith, Martina, Atharva' },
    { label: 'Course', value: 'CS6431' },
    { label: 'University', value: 'University of Limerick' },
  ],

  hero: [
    { src: PenSketch, caption: 'Concept sketch', ratio: 721 / 1229 },
    { src: PenDock, caption: 'Prototype in its dock', ratio: 1390 / 1511 },
    { src: PenDevice, caption: 'Cardboard device', ratio: 1335 / 1241 },
  ],

  process: [
    {
      step: 'Brainstorming',
      text: 'Individual ideas, a class mind map and a group session, until a teammate’s struggle with plants gave us our problem.',
    },
    {
      step: 'Sketching',
      text: 'A smart pot, a leaf clip and a soil probe, before settling on a compact, pencil-shaped device.',
    },
    {
      step: 'Prototyping',
      text: 'A cardboard mock-up of the device and its charging dock, to test shape, size and placement.',
    },
    {
      step: 'App design',
      text: 'Hand-drawn wireframes for the full journey: connecting, analysing, the health report and care actions.',
    },
  ],

  exploration: [
    { src: Brainstorm, caption: 'Brainstorming the plant project' },
    { src: Sketches, caption: 'Smart pot, soil probe and leaf clip' },
  ],

  app: {
    src: AppScreens,
    caption: 'Wireframes: onboarding, connection, analysis, health report and care actions',
  },

  next: { label: 'Next project', title: 'Swordmaiden', href: '/projects/swordmaiden' },
};

function PlantBuddy() {
  return (
    <PageLayout styles={styles}>
      <section className="videography-page">
        <ProjectHeading eyebrow={project.eyebrow} title={project.title} />

        <div
          className="project-hero-gallery"
          style={{
            gridTemplateColumns: project.hero
              .map((image) => `${image.ratio}fr`)
              .join(' '),
          }}
        >
          {project.hero.map((image) => (
            <ProjectFigure
              key={image.caption}
              src={image.src}
              alt={image.caption}
              caption={image.caption}
            />
          ))}
        </div>

        <DetailList items={project.meta} className="videography-meta" />

        <ProjectIntro
          quote={project.quote}
          description={project.description}
          details={project.details}
        />

        <ProjectSection
          label="PROCESS / 01"
          title="From a problem to a prototype"
        >
          <ProcessList steps={project.process} />
        </ProjectSection>

        <ProjectSection label="EXPLORATION / 02" title="Ideas and sketches">
          <div className="project-gallery">
            {project.exploration.map((image) => (
              <ProjectFigure
                key={image.caption}
                src={image.src}
                alt={image.caption}
                caption={image.caption}
                lazy
              />
            ))}
          </div>
        </ProjectSection>

        <ProjectSection label="APP / 03" title="The companion app">
          <ProjectFigure
            src={project.app.src}
            alt={project.app.caption}
            caption={project.app.caption}
            lazy
          />
        </ProjectSection>

        <ProjectNav next={project.next} />
      </section>
    </PageLayout>
  );
}

export default PlantBuddy;
