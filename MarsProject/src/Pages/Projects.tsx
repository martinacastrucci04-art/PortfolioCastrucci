// Cover images, the page frame and the link helper
import EasyPixCover from '../assets/EASYPIXpic.png';
import PlantBuddyCover from '../assets/PenPoster.png';
import SwordMaidenCover from '../assets/SwordMaidenPic.png';
import PageLayout from '../Components/PageLayout';
import { withBase } from '../paths';

// Shape of one project tile
type Project = {
  number: string;
  title: string;
  href: string;
  cover: string;
};

// The three finished projects, the order here is the order on the page
const projects: Project[] = [
  {
    number: '01',
    title: 'Commercial',
    href: '/projects/Videography',
    cover: EasyPixCover,
  },
  {
    number: '02',
    title: 'Plant Buddy',
    href: '/projects/plant-buddy',
    cover: PlantBuddyCover,
  },
  {
    number: '03',
    title: 'Swordmaiden',
    href: '/projects/swordmaiden',
    cover: SwordMaidenCover,
  },
];

// Projects page: one tile for each project
function Projects() {
  return (
    <PageLayout>
      <section className="projects-page">
        <div className="projects-heading">
          <span className="projects-eyebrow">SELECT A CATEGORY</span>

          <h1>Projects</h1>

          <p>
            Explore my work across videography, interaction design and
            character design.
          </p>
        </div>

        {/* One tile for each project in the list above */}
        <div className="projects-categories">
          {projects.map((project) => (
            <a
              key={project.number}
              href={withBase(project.href)}
              className="project-category project-category--cover"
            >
              {/* The cover has no alt text because the title next to it already says what it is */}
              <img
                className="project-category-cover"
                src={project.cover}
                alt=""
              />

              <span className="project-category-number">{project.number}</span>

              <div className="project-category-content">
                <h2>{project.title}</h2>
              </div>

              <span className="project-category-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

export default Projects;
