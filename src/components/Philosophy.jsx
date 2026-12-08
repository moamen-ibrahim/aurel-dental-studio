import { philosophy } from '../data/siteContent.js';
import Photo from './Photo.jsx';

export default function Philosophy() {
  return (
    <section className="section section--dark" id="philosophy" aria-labelledby="philosophy-title">
      <div className="container philosophy">
        <div className="media media--landscape philosophy__media">
          <Photo name="philosophy" />
        </div>
        <div className="philosophy__body">
          <h2 id="philosophy-title">{philosophy.title}</h2>
          {philosophy.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <ul className="principles">
            {philosophy.principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
