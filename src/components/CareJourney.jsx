import { journey } from '../data/siteContent.js';

export default function CareJourney() {
  return (
    <section className="section" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <div className="section-head">
          <h2 id="journey-title">Your patient care journey</h2>
          <p>Three simple steps, from first question to a visit that suits you.</p>
        </div>
        <ol className="journey">
          {journey.map((step, index) => (
            <li key={step.title} className="journey__step">
              <span className="journey__number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
