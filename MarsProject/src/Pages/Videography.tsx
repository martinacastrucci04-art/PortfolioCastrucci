import EasyPixPoster from '../assets/EASYPIXpic.png';
import PageLayout from '../Components/PageLayout';
import {
  DetailList,
  ProcessList,
  ProjectHeading,
  ProjectIntro,
  ProjectNav,
  ProjectSection,
} from '../Components/ProjectDetail';
import { withBase } from '../paths';
import { projectDetailStyles as styles } from './projectDetailStyles';

const project = {
  title: 'Film Camera Ad',
  quote: 'Capturing the feeling of looking back at memories.',
  description: [
    'A commercial for a film camera, built around a nostalgic mood: the warmth of memories, the imperfection of analog images and the feeling of looking back.',
    'It was a team project. I helped develop the original idea and I was fully responsible for the editing.',
  ],
  meta: [
    { label: 'Type', value: 'Commercial' },
    { label: 'Mood', value: 'Nostalgic' },
    { label: 'My role', value: 'Concept & Editing' },
    { label: 'Tools', value: 'CapCut' },
    { label: 'Length', value: '2:00' },
  ],
  details: [
    { label: 'Director', value: "Eva O'Connor" },
    { label: 'Filmmaker', value: 'Abigail Elliott' },
    { label: 'Actress', value: 'Lea Moeller' },
    { label: 'Storyboard', value: 'Sayonil Daspoddar' },
  ],
  video: withBase('/videos/EasyPixAdv.mp4'),
  embed: '',
  poster: EasyPixPoster,
  process: [
    {
      step: 'Brainstorming',
      text: 'A couple of hours of discussion before settling on the film camera concept.',
    },
    {
      step: 'Filming',
      text: 'The first and last scenes in Lea’s room, the rest a few days later.',
    },
    {
      step: 'Editing',
      text: 'Raw footage in hand the next day, edited in CapCut.',
    },
    {
      step: 'Final report',
      text: 'Script and storyboard collected to document the project.',
    },
  ],

  next: {
    label: 'Next project',
    title: 'Plant Buddy',
    href: '/projects/plant-buddy',
  },
};

function Player() {
  if (project.embed) {
    return (
      <iframe
        src={project.embed}
        title={project.title}
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }

  if (project.video) {
    return (
      <video
        controls
        playsInline
        preload="metadata"
        poster={project.poster || undefined}
        src={project.video}
      >
        Your browser does not support the video tag.
      </video>
    );
  }

  return (
    <div className="videography-empty">
      <span className="videography-empty-play">▶</span>
      <span className="videography-empty-text">Video coming soon</span>
    </div>
  );
}

function Videography() {
  return (
    <PageLayout styles={styles}>
      <section className="videography-page">
        <ProjectHeading
          eyebrow="VIDEOGRAPHY / COMMERCIAL"
          title={project.title}
        />

        <div className="videography-player">
          <Player />
        </div>

        <DetailList items={project.meta} className="videography-meta" />

        <ProjectIntro
          quote={project.quote}
          description={project.description}
          details={project.details}
        />

        <ProjectSection label="PROCESS / 01" title="How it came together">
          <ProcessList steps={project.process} />
        </ProjectSection>

        <ProjectNav next={project.next} />
      </section>
    </PageLayout>
  );
}

export default Videography;
