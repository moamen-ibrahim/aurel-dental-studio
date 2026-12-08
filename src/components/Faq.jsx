import { useState } from 'react';
import { faqs } from '../data/siteContent.js';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section section--wash" id="faq" aria-labelledby="faq-title">
      <div className="container faq">
        <div className="section-head faq__head">
          <h2 id="faq-title">Questions, answered.</h2>
          <p>Anything else? Send a message on WhatsApp and the clinic will help.</p>
        </div>
        <div className="faq__list">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.q} className="faq__item">
                <h3>
                  <button
                    type="button"
                    className="faq__button"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className="faq__panel"
                  hidden={!open}
                >
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
