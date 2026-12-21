import { useEffect, useState } from 'react';
import { clinicConfig } from '../config/clinic.js';
import { greetingMessage } from '../utils/whatsapp.js';
import WhatsAppLink from './WhatsAppLink.jsx';
import { WhatsAppIcon } from './Icons.jsx';

// Floating contact button. It tucks away while the appointment form is on screen so that it can
// never sit on top of the form controls (the form itself ends in a WhatsApp handoff).
export default function WhatsAppButton() {
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    const target = document.getElementById('appointment');
    if (!target || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setTucked(entry.isIntersecting), {
      rootMargin: '-30% 0px -30% 0px',
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <WhatsAppLink
      className="wa-fab"
      message={greetingMessage()}
      data-tucked={tucked}
      aria-label={`Chat with ${clinicConfig.brandName} on WhatsApp (opens in a new tab)`}
      tabIndex={tucked ? -1 : undefined}
      aria-hidden={tucked ? true : undefined}
    >
      <WhatsAppIcon size={28} />
    </WhatsAppLink>
  );
}
