import { highlights } from '../data/siteContent.js';

export default function Highlights() {
  return (
    <section className="section section--tight" aria-labelledby="highlights-title">
      <div className="container">
        <h2 id="highlights-title" className="sr-only">
          What to expect
        </h2>
        <ul className="highlights">
          {highlights.map((item) => (
            <li key={item.title} className="highlights__item">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
