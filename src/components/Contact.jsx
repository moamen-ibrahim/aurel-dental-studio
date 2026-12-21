import { clinicConfig } from '../config/clinic.js';
import { displayNumber, greetingMessage, isWhatsAppConfigured } from '../utils/whatsapp.js';
import WhatsAppLink from './WhatsAppLink.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export default function Contact() {
  const { phone, email, address, mapUrl, hours, social } = clinicConfig;
  const hasHours = Array.isArray(hours) && hours.length > 0;
  const hasSocial = Array.isArray(social) && social.length > 0;

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact">
        <div className="contact__intro">
          <h2 id="contact-title">Talk to the clinic.</h2>
          <p>
            The quickest way to reach us is WhatsApp. Ask a question, or send a preferred time and we will reply
            to confirm.
          </p>
        </div>
        <div className="contact__panel">
          <dl className="contact__list">
            {isWhatsAppConfigured && (
              <div>
                <dt>WhatsApp</dt>
                <dd>{displayNumber()}</dd>
              </div>
            )}
            {phone && (
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
                </dd>
              </div>
            )}
            {email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
            )}
            {address && (
              <div>
                <dt>Address</dt>
                <dd>
                  {address}
                  {mapUrl && (
                    <>
                      <br />
                      <a href={mapUrl} target="_blank" rel="noopener noreferrer">
                        Get directions
                      </a>
                    </>
                  )}
                </dd>
              </div>
            )}
            {hasHours && (
              <div>
                <dt>Opening hours</dt>
                <dd>
                  {hours.map((h) => (
                    <span key={h.days} className="contact__hours">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {hasSocial && (
              <div>
                <dt>Follow</dt>
                <dd>
                  {social.map((s) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="contact__social">
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <WhatsAppLink className="btn btn--primary" message={greetingMessage()}>
            <WhatsAppIcon size={20} />
            Message us on WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
