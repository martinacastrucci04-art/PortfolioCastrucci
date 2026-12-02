import Turnaround from '../assets/SwordmaidenTurnaround-web.jpg';
import PageLayout from '../Components/PageLayout';
import {
  DetailList,
  ProcessList,
  ProjectHeading,
  ProjectIntro,
  ProjectNav,
  ProjectSection,
} from '../Components/ProjectDetail';
import { projectDetailStyles as styles } from './projectDetailStyles';

const project = {
  title: 'Swordmaiden',
  eyebrow: '3D MODELLING / CHARACTER',
  description: [
    'A stylised fantasy character sculpted in ZBrush: a young swordmaiden halfway between a village girl and a fighter, with soft fabrics and a few pieces of polished armour.',
    'I took the character from blockout to final sculpt, focusing on readable shapes, believable cloth folds and a face that feels calm but determined.',
  ],
  meta: [
    { label: 'Type', value: '3D Character' },
    { label: 'Year', value: '2024' },
    { label: 'Software', value: 'ZBrush' },
    { label: 'My role', value: 'Sculpting' },
    { label: 'Style', value: 'Stylised fantasy' },
  ],
  details: [
    { label: 'Artist', value: 'Martina Castrucci' },
    { label: 'School', value: 'Istituto Pantheon' },
    { label: 'Views', value: 'Front, ¾, back' },
  ],

  image: {
    src: Turnaround,
    alt: 'Swordmaiden turnaround: front, three-quarter and back views',
  },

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

  next: { label: 'Next project', title: 'Commercial', href: '/projects/Videography' },
};

function SwordMaiden() {
  return (
    <PageLayout styles={styles}>
      <section className="videography-page">
        <ProjectHeading eyebrow={project.eyebrow} title={project.title} />

        <div className="videography-hero-image">
          <img src={project.image.src} alt={project.image.alt} />
        </div>

        <DetailList items={project.meta} className="videography-meta" />

        <ProjectIntro
          description={project.description}
          details={project.details}
        />

        <ProjectSection label="PROCESS / 01" title="From blockout to sculpt">
          <ProcessList steps={project.process} />
        </ProjectSection>

        <ProjectNav next={project.next} />
      </section>
    </PageLayout>
  );
}

export default SwordMaiden;
