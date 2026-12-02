import PageLayout from '../Components/PageLayout';
import { withBase } from '../paths';

const items = [
  { number: '01', type: 'OBJECT DESIGN', title: 'Project One' },
  { number: '02', type: 'ENVIRONMENT', title: 'Project Two' },
  { number: '03', type: 'CHARACTER / 3D', title: 'Project Three' },
  { number: '04', type: 'SCENE DESIGN', title: 'Project Four' },
];

function Modelling() {
  return (
    <PageLayout>
      <section className="modelling-page">
        <div className="modelling-header">
          <span className="modelling-eyebrow">3D / PROJECTS</span>

          <div className="modelling-title-row">
            <h1>Modelling</h1>

            <p>
              A collection of 3D work exploring objects, environments, form and
              digital spaces.
            </p>
          </div>
        </div>

        <div className="modelling-list">
          {items.map((item) => (
            <a
              key={item.number}
              href={withBase(`/projects/modelling/project-${item.number}`)}
              className="modelling-item"
            >
              <span className="modelling-number">{item.number}</span>

              <div className="modelling-item-name">
                <span>{item.type}</span>
                <h2>{item.title}</h2>
              </div>

              <div className="modelling-preview">
                <span>{item.number}</span>
              </div>

              <span className="modelling-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}

export default Modelling;
