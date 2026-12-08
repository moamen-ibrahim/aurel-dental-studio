import { clinicConfig } from '../config/clinic.js';
import { navigation } from '../data/siteContent.js';
import { displayNumber, greetingMessage, isWhatsAppConfigured } from '../utils/whatsapp.js';
import WhatsAppLink from './WhatsAppLink.jsx';
import { WhatsAppIcon } from './Icons.jsx';

export default function Footer() {
  const { brandName, shortName, phone, email, developer } = clinicConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="wordmark wordmark--light">
            <span className="wordmark__name">{shortName}</span>
            <span className="wordmark__sub">Dental Studio</span>
          </p>
          <p>Considered dental care, explained clearly.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer__title">Explore</h2>
          <ul>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__title">Contact</h2>
          <ul>
            {isWhatsAppConfigured && (
              <li>
                <WhatsAppLink className="footer__whatsapp" message={greetingMessage()}>
                  <WhatsAppIcon size={18} />
                  WhatsApp {displayNumber()}
                </WhatsAppLink>
              </li>
            )}
            {phone && (
              <li>
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
            <li>
              <a href="#appointment">Request an appointment</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {year} {brandName}. All rights reserved.
        </p>
        <div className="footer__credit">
          <p className="footer__role">{developer.title}</p>
          <p>
            {developer.credit}{' '}
            {developer.url ? (
              <a href={developer.url} target="_blank" rel="noopener noreferrer">
                {developer.name}
              </a>
            ) : (
              <strong>{developer.name}</strong>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
