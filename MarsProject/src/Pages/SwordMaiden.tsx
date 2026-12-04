// Turnaround image for this page
import Turnaround from '../assets/SwordmaidenTurnaround-web.jpg';
import PageLayout from '../Components/PageLayout';
// Shared parts used by all the project pages
import {
  DetailList,
  ProcessList,
  ProjectHeading,
  ProjectIntro,
  ProjectNav,
  ProjectSection,
} from '../Components/ProjectDetail';
// Styles shared by the project pages
import { projectDetailStyles as styles } from './projectDetailStyles';

// All the text and the image of this page, to change the page edit here
const project = {
  title: 'Swordmaiden',
  eyebrow: '3D MODELLING / CHARACTER',
  description: [
    'A stylised fantasy character sculpted in ZBrush: a young swordmaiden halfway between a village girl and a fighter, with soft fabrics and a few pieces of polished armour.',
    'I took the character from blockout to final sculpt, focusing on readable shapes, believable cloth folds and a face that feels calm but determined.',
  ],
  // Main facts shown in the strip under the image
  meta: [
    { label: 'Type', value: '3D Character' },
    { label: 'Year', value: '2024' },
    { label: 'Software', value: 'ZBrush' },
    { label: 'My role', value: 'Sculpting' },
    { label: 'Style', value: 'Stylised fantasy' },
  ],
  // Credits shown next to the description
  details: [
    { label: 'Artist', value: 'Martina Castrucci' },
    { label: 'School', value: 'Istituto Pantheon' },
    { label: 'Views', value: 'Front, ¾, back' },
  ],

  // Main image of the page
  image: {
    src: Turnaround,
    alt: 'Swordmaiden turnaround: front, three-quarter and back views',
  },

  // The steps of the work, in order
  process: [
    {
      step: 'References',
      text: 'Collecting fantasy costumes, medieval clothing and armour references to define the character.',
    },
    {
      step: 'Blockout',
      text: 'Building the base body and the main volumes to get proportions and silhouette right.',
    },
    {
      step: 'Sculpting',
      text: 'Refining the face, hair and clothing, from the cloth folds to the corset lacing.',
    },
    {
      step: 'Presentation',
      text: 'Posing the final renders in a turnaround to show the model from every side.',
    },
  ],

  // Link to the next project
  next: { label: 'Next project', title: 'Commercial', href: '/projects/Videography' },
};

// Swordmaiden page: image, facts, description and process
function SwordMaiden() {
  return (
    <PageLayout styles={styles}>
      <section className="videography-page">
        <ProjectHeading eyebrow={project.eyebrow} title={project.title} />

        {/* Main image, front, three-quarter and back views */}
        <div className="videography-hero-image">
          <img src={project.image.src} alt={project.image.alt} />
        </div>

        {/* Strip with the main facts */}
        <DetailList items={project.meta} className="videography-meta" />

        {/* Description and credits */}
        <ProjectIntro
          description={project.description}
          details={project.details}
        />

        {/* Process steps */}
        <ProjectSection label="PROCESS / 01" title="From blockout to sculpt">
          <ProcessList steps={project.process} />
        </ProjectSection>

        {/* Back and next links */}
        <ProjectNav next={project.next} />
      </section>
    </PageLayout>
  );
}

export default SwordMaiden;
