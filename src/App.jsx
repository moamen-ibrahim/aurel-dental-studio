import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Highlights from './components/Highlights.jsx';
import Services from './components/Services.jsx';
import Philosophy from './components/Philosophy.jsx';
import Team from './components/Team.jsx';
import CareJourney from './components/CareJourney.jsx';
import Appointment from './components/Appointment.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  // Service / practitioner chosen from elsewhere on the page. `nonce` lets the form react to repeat clicks.
  const [preset, setPreset] = useState({ nonce: 0, service: '', practitioner: '' });

  const selectService = useCallback(
    (service) => setPreset((p) => ({ nonce: p.nonce + 1, service, practitioner: '' })),
    [],
  );
  const selectPractitioner = useCallback(
    (practitioner) => setPreset((p) => ({ nonce: p.nonce + 1, service: '', practitioner })),
    [],
  );

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Highlights />
        <Services onSelectService={selectService} />
        <Philosophy />
        <Team onSelectPractitioner={selectPractitioner} />
        <CareJourney />
        <Appointment preset={preset} />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
