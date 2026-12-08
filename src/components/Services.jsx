import { services } from '../data/siteContent.js';
import Photo from './Photo.jsx';

function RequestLink({ service, onSelect }) {
  return (
    <a className="text-link" href="#appointment" onClick={() => onSelect(service.title)}>
      Request a visit<span className="sr-only"> for {service.title}</span>
    </a>
  );
}

export default function Services({ onSelectService }) {
  const featured = services.filter((s) => s.photo);
  const others = services.filter((s) => !s.photo);

  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <h2 id="services-title">Treatments, explained before they begin.</h2>
          <p>Choose a service to start a request. We will talk through the details when the clinic replies.</p>
        </div>

        {featured.map((service, index) => (
          <article key={service.id} className={`feature${index % 2 ? ' feature--reverse' : ''}`}>
            <div className="media media--portrait feature__media">
              <Photo name={service.photo} />
            </div>
            <div className="feature__body">
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <RequestLink service={service} onSelect={onSelectService} />
            </div>
          </article>
        ))}

        <ul className="service-list">
          {others.map((service) => (
            <li key={service.id} className="service-list__item">
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <RequestLink service={service} onSelect={onSelectService} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
