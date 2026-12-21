import Photo from './Photo.jsx';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 id="hero-title">A more thoughtful approach to your smile.</h1>
        <p className="hero__lead">
          Personalized dental care with clear guidance at every step. Explore the treatments, then send a
          preferred time. The clinic replies on WhatsApp to confirm.
        </p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#appointment">
            Request an appointment
          </a>
          <a className="btn btn--ghost" href="#services">
            Explore services
          </a>
        </div>
      </div>
      <figure className="hero__figure">
        <Photo name="hero" eager />
      </figure>
    </section>
  );
}
