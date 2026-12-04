// Images for this page
import PenSketch from '../assets/PlantBuddy-Pen3-web.jpg';
import PenDock from '../assets/PlantBuddy-Pen-web.jpg';
import PenDevice from '../assets/PlantBuddy-Pen1-web.jpg';
import Brainstorm from '../assets/PlantBuddy-Brainstorm-web.jpg';
import Sketches from '../assets/PlantBuddy-Examples-web.jpg';
import AppScreens from '../assets/PlantBuddy-AppPics-web.jpg';
import PageLayout from '../Components/PageLayout';
// Shared parts used by all the project pages
import {
  DetailList,
  ProcessList,
  ProjectFigure,
  ProjectHeading,
  ProjectIntro,
  ProjectNav,
  ProjectSection,
} from '../Components/ProjectDetail';
// Styles shared by the project pages
import { projectDetailStyles as styles } from './projectDetailStyles';

// All the text and images of this page, to change the page edit here
const project = {
  title: 'Plant Buddy',
  eyebrow: 'INTERACTION DESIGN / PRODUCT & APP',
  quote: 'How might we help plant owners understand what their plants need?',
  description: [
    'Plant Buddy is a plant-health monitoring concept that combines a small, pencil-shaped device placed in the soil with a companion mobile app. It is designed for beginner plant owners who love plants but are not always sure how to look after them.',
    'The device reads soil moisture, temperature and light, while the app turns those readings into a clear status, explains what is wrong and suggests what to do next. We presented the idea through a cardboard prototype of the device and its charging dock, together with hand-drawn app wireframes.',
  ],
  // Main facts shown in the strip under the images
  meta: [
    { label: 'Type', value: 'Product & App' },
    { label: 'Year', value: '2026' },
    { label: 'Team', value: '3 designers' },
    { label: 'Prototype', value: 'Low-fidelity' },
    { label: 'Tools', value: 'Sketching & Cardboard' },
  ],
  // Credits shown next to the description
  details: [
    { label: 'Team', value: 'Rohith, Martina, Atharva' },
    { label: 'Course', value: 'CS6431' },
    { label: 'University', value: 'University of Limerick' },
  ],

  // The three images at the top, ratio is width divided by height so the images come out the same height
  hero: [
    { src: PenSketch, caption: 'Concept sketch', ratio: 721 / 1229 },
    { src: PenDock, caption: 'Prototype in its dock', ratio: 1390 / 1511 },
    { src: PenDevice, caption: 'Cardboard device', ratio: 1335 / 1241 },
  ],

  // The steps of the work, in order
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

  // Images for the ideas and sketches section
  exploration: [
    { src: Brainstorm, caption: 'Brainstorming the plant project' },
    { src: Sketches, caption: 'Smart pot, soil probe and leaf clip' },
  ],

  // Image for the companion app section
  app: {
    src: AppScreens,
    caption: 'Wireframes: onboarding, connection, analysis, health report and care actions',
  },

  // Link to the next project
  next: { label: 'Next project', title: 'Swordmaiden', href: '/projects/swordmaiden' },
};

// Plant Buddy page: images, facts, description, process, sketches and app
function PlantBuddy() {
  return (
    <PageLayout styles={styles}>
      <section className="videography-page">
        <ProjectHeading eyebrow={project.eyebrow} title={project.title} />

        {/* Images at the top, each column is as wide as the ratio of its image */}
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

        {/* Strip with the main facts */}
        <DetailList items={project.meta} className="videography-meta" />

        {/* Quote, description and credits */}
        <ProjectIntro
          quote={project.quote}
          description={project.description}
          details={project.details}
        />

        {/* Process steps */}
        <ProjectSection
          label="PROCESS / 01"
          title="From a problem to a prototype"
        >
          <ProcessList steps={project.process} />
        </ProjectSection>

        {/* Ideas and sketches, these images load only when the visitor scrolls near them */}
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

        {/* Wireframes of the companion app */}
        <ProjectSection label="APP / 03" title="The companion app">
          <ProjectFigure
            src={project.app.src}
            alt={project.app.caption}
            caption={project.app.caption}
            lazy
          />
        </ProjectSection>

        {/* Back and next links */}
        <ProjectNav next={project.next} />
      </section>
    </PageLayout>
  );
}

export default PlantBuddy;
