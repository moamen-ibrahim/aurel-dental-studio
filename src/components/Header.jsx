import { useEffect, useRef, useState } from 'react';
import { clinicConfig } from '../config/clinic.js';
import { navigation } from '../data/siteContent.js';
import { greetingMessage } from '../utils/whatsapp.js';
import WhatsAppLink from './WhatsAppLink.jsx';
import { CloseIcon, MenuIcon, WhatsAppIcon } from './Icons.jsx';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => window.innerWidth >= 960 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header__bar">
        <a className="wordmark" href="#top" onClick={close} aria-label={`${clinicConfig.brandName}, back to top`}>
          <span className="wordmark__name">{clinicConfig.shortName}</span>
          <span className="wordmark__sub">Dental Studio</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <div id="site-menu" className="header__panel" data-open={open}>
          <nav aria-label="Primary">
            <ul className="nav">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={close}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header__actions">
            <WhatsAppLink className="btn btn--ghost btn--compact" message={greetingMessage()} onClick={close}>
              <WhatsAppIcon size={18} />
              WhatsApp
            </WhatsAppLink>
            <a className="btn btn--primary btn--compact" href="#appointment" onClick={close}>
              Request appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
