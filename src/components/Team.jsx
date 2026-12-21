import { clinicConfig } from '../config/clinic.js';
import Photo from './Photo.jsx';

export default function Team({ onSelectPractitioner }) {
  return (
    <section className="section section--wash" id="team" aria-labelledby="team-title">
      <div className="container">
        <div className="section-head">
          <h2 id="team-title">Meet the team</h2>
          <p>Tell us whom you would like to see, or leave it open and the clinic will suggest someone.</p>
        </div>
        <ul className="team">
          {clinicConfig.team.map((member) => (
            <li key={member.id} className="team__member">
              <div className="media media--portrait">
                <Photo name={member.photo} />
              </div>
              <div className="team__body">
                <h3>{member.name}</h3>
                {member.role && <p className="team__role">{member.role}</p>}
                <p>{member.bio || 'Appointments are requested through WhatsApp and confirmed by the clinic.'}</p>
                <a className="text-link" href="#appointment" onClick={() => onSelectPractitioner(member.name)}>
                  Request a visit<span className="sr-only"> with {member.name}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
