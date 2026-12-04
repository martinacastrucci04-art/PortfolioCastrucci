// My picture, the page frame and the link helper
import martinaPicture from '../assets/MartinaPicture.png';
import PageLayout from '../Components/PageLayout';
import { withBase } from '../paths';

// Shape of one contact entry
type ContactLink = {
  number: string;
  label: string;
  value: string;
  href: string;
  // Opens in a new tab when true
  external?: boolean;
};

// My contact entries, add or remove one here to change the list
const contactLinks: ContactLink[] = [
  {
    number: '01',
    label: 'Email',
    value: 'martina.castrucci04@gmail.com',
    href: 'mailto:martina.castrucci04@gmail.com',
  },
  {
    number: '02',
    label: 'LinkedIn',
    value: 'Martina Castrucci',
    href: 'https://www.linkedin.com/in/martina-castrucci-48967a439/',
    external: true,
  },
];

// Home page: hero at the top and the contact section below
function Home() {
  return (
    <PageLayout>
      {/* Hero with my name, role and picture */}
      <section id="hero" className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Martina
              <br />
              Castrucci
            </h1>

            <p className="hero-role">Interaction &amp; Experience Designer</p>

            <p className="hero-description">
              Graphic designer and creative focused on visual design, character
              design, illustration and interactive experiences.
            </p>

            {/* Button to the Projects page */}
            <a href={withBase('/projects')} className="hero-button">
              Explore my work
              <span>→</span>
            </a>
          </div>

          {/* Picture on the right */}
          <div className="hero-image">
            <div className="hero-image-frame">
              <img src={martinaPicture} alt="Martina Castrucci" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact section, the Contact link in the menu scrolls here */}
      <section id="contact" className="contact-section">
        <div className="contact-heading">
          <span className="contact-eyebrow">GET IN TOUCH</span>

          <h2>
            Let's
            <br />
            Connect
          </h2>

          <p>
            Interested in working together, discussing a project or simply
            getting in touch? You can find me here.
          </p>
        </div>

        {/* One link for each entry in contactLinks, links to other sites open in a new tab */}
        <div className="contact-links">
          {contactLinks.map((link) => (
            <a
              key={link.number}
              href={link.href}
              {...(link.external && { target: '_blank', rel: 'noreferrer' })}
              className="contact-link"
            >
              <span className="contact-number">{link.number}</span>

              <span className="contact-link-content">
                <span className="contact-label">{link.label}</span>

                <span className="contact-value">{link.value}</span>
              </span>

              <span className="contact-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

export default Home;
