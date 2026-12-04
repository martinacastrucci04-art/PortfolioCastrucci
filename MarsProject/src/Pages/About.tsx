// My headshot, the page frame and the link helper
import Headshot1 from '../assets/Headshot1.jpeg';
import PageLayout from '../Components/PageLayout';
import { withBase } from '../paths';

// Skills shown at the bottom of the page
const skills = [
  'Graphic Design',
  'Character Design',
  'Illustration',
  'Interactive Experiences',
];

// About page: picture and text on top, skills below
function About() {
  return (
    <PageLayout>
      <section className="about-page">
        <div className="about-page-content">
          {/* Picture with a small label */}
          <div className="about-page-image">
            <div className="about-page-image-frame">
              <img src={Headshot1} alt="Martina Castrucci" />
            </div>

            <span className="about-page-image-label">DIGITAL DESIGN</span>
          </div>

          {/* Text on the right */}
          <div className="about-page-text">
            <span className="about-page-eyebrow">PROFILE / 01</span>

            <h1>
              About
              <br />
              Me
            </h1>

            {/* Short decorative line */}
            <div className="about-page-line"></div>

            <p className="about-page-intro">
              I'm Martina, a Digital Graphic Design student and Interaction
              &amp; Experience Designer interested in visual storytelling,
              videogames and character design.
            </p>

            <p>
              My work combines graphic design, illustration and interactive
              experiences to create visuals with a strong identity and purpose.
            </p>

            <p>
              I'm particularly interested in character design, concept art,
              illustration and videogame design.
            </p>

            {/* Downloads my CV, the file is in the public folder */}
            <a
              href={withBase('/CV%20Martina%20Castrucci.pdf')}
              download="Martina-Castrucci-CV.pdf"
              className="hero-button about-page-cv"
            >
              Download CV
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* Skills list */}
        <div className="about-page-skills">
          <span className="about-page-eyebrow">WHAT I DO / 02</span>

          <div className="about-page-skills-list">
            {/* One tag for each skill */}
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export default About;
