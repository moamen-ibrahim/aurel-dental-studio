import { useEffect, useId, useRef, useState } from 'react';
import { clinicConfig } from '../config/clinic.js';
import { services } from '../data/siteContent.js';
import {
  NOTE_MAX,
  NO_PREFERENCE,
  buildAppointmentMessage,
  formatDate,
  formatTime,
  maxDateISO,
  todayISO,
  validateFields,
} from '../utils/booking.js';
import { isWhatsAppConfigured, whatsappUrl } from '../utils/whatsapp.js';
import { WhatsAppIcon } from './Icons.jsx';

const EMPTY = { name: '', phone: '', service: '', practitioner: NO_PREFERENCE, date: '', time: '', note: '' };
const STEPS = ['Your details', 'Your visit', 'Review'];
const STEP_FIELDS = [['name', 'phone'], ['service', 'date', 'time', 'note']];

function Field({ id, label, error, hint, optional, children }) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="field__optional"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function Appointment({ preset }) {
  const uid = useId();
  const formRef = useRef(null);
  const headingRef = useRef(null);
  const mounted = useRef(false);

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState(0);
  const [handoff, setHandoff] = useState(null); // null | 'opened' | 'blocked' | 'unavailable'
  const [copied, setCopied] = useState('');

  const practitioners = [NO_PREFERENCE, ...clinicConfig.team.map((m) => m.name)];
  const message = step === 2 || handoff ? buildAppointmentMessage(values, clinicConfig.brandName) : '';
  const url = message ? whatsappUrl(message) : null;

  // Apply a service / practitioner picked from the Services or Team sections.
  useEffect(() => {
    if (!preset.nonce) return;
    setValues((v) => ({
      ...v,
      ...(preset.service ? { service: preset.service } : {}),
      ...(preset.practitioner ? { practitioner: preset.practitioner } : {}),
    }));
    setErrors({});
    setHandoff(null);
    setStep((s) => (s === 2 ? 1 : s));
  }, [preset.nonce]); // eslint-disable-line react-hooks/exhaustive-deps

  // Move focus to the step heading after the visitor changes step.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const fieldId = (name) => `${uid}-${name}`;
  const fieldProps = (name, extraDescribed = '') => {
    const described = [errors[name] ? `${fieldId(name)}-error` : '', extraDescribed].filter(Boolean).join(' ');
    return {
      id: fieldId(name),
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': errors[name] ? 'true' : undefined,
      'aria-describedby': described || undefined,
    };
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const { [name]: _removed, ...rest } = e;
      return rest;
    });
    setHandoff(null);
  }

  function focusFirstInvalid(found, names) {
    const first = names.find((n) => found[n]);
    if (first) requestAnimationFrame(() => formRef.current?.elements[first]?.focus());
  }

  function next() {
    const names = STEP_FIELDS[step];
    const found = validateFields(names, values);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstInvalid(found, names);
      return;
    }
    setStep((s) => s + 1);
  }

  function openWhatsApp() {
    const all = STEP_FIELDS.flat();
    const found = validateFields(all, values);
    if (Object.keys(found).length) {
      setErrors(found);
      const badStep = STEP_FIELDS.findIndex((names) => names.some((n) => found[n]));
      setStep(badStep);
      return;
    }
    const finalUrl = whatsappUrl(buildAppointmentMessage(values, clinicConfig.brandName));
    if (!finalUrl) {
      setHandoff('unavailable');
      return;
    }
    // No "noopener" feature here: it would make window.open return null and hide a popup block.
    const win = window.open(finalUrl, '_blank');
    if (win) {
      try {
        win.opener = null;
      } catch {
        /* cross-origin windows may refuse this; the new tab is still isolated enough for wa.me */
      }
      setHandoff('opened');
    } else {
      setHandoff('blocked');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (step < 2) next();
    else openWhatsApp();
  }

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('Request copied. Paste it into a WhatsApp chat with the clinic.');
    } catch {
      setCopied('Copy was not allowed. Select the text above and copy it manually.');
    }
  }

  function startOver() {
    setValues(EMPTY);
    setErrors({});
    setHandoff(null);
    setCopied('');
    setStep(0);
  }

  const showFallback = handoff === 'blocked' || handoff === 'unavailable';
  const errorList = Object.entries(errors);

  return (
    <section className="section section--wash" id="appointment" aria-labelledby="appointment-title">
      <div className="container appointment">
        <div className="appointment__intro">
          <h2 id="appointment-title">Request your appointment.</h2>
          <p>
            Tell us when you would like to visit. We turn your answers into a WhatsApp message that you can read,
            change and send.
          </p>
          <ul className="appointment__notes">
            <li>This is a request for a preferred time. It is not a confirmed booking.</li>
            <li>The clinic confirms by replying on WhatsApp.</li>
            <li>Nothing is stored on this website.</li>
          </ul>
        </div>

        <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
          <ol className="steps" aria-label="Appointment request steps">
            {STEPS.map((label, i) => (
              <li
                key={label}
                className="steps__item"
                data-state={i === step ? 'current' : i < step ? 'done' : 'todo'}
                aria-current={i === step ? 'step' : undefined}
              >
                <span className="steps__dot" aria-hidden="true">
                  {i + 1}
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ol>

          <h3 className="form__heading" tabIndex={-1} ref={headingRef}>
            {step === 0 && 'Who should the clinic reply to?'}
            {step === 1 && 'When would you like to visit?'}
            {step === 2 && 'Check your request'}
          </h3>

          {errorList.length > 0 && (
            <div className="form__summary" role="alert">
              <p>Please fix {errorList.length === 1 ? 'this field' : `these ${errorList.length} fields`} to continue.</p>
            </div>
          )}

          {step === 0 && (
            <div className="form__grid">
              <Field id={fieldId('name')} label="Full name" error={errors.name}>
                <input {...fieldProps('name')} type="text" autoComplete="name" required aria-required="true" />
              </Field>
              <Field
                id={fieldId('phone')}
                label="Phone number"
                error={errors.phone}
                hint="The number the clinic can reach you on."
              >
                <input
                  {...fieldProps('phone', `${fieldId('phone')}-hint`)}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  aria-required="true"
                />
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="form__grid">
              <Field id={fieldId('service')} label="Service" error={errors.service}>
                <select {...fieldProps('service')} required aria-required="true">
                  <option value="">Choose a service</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id={fieldId('practitioner')} label="Preferred practitioner">
                <select {...fieldProps('practitioner')}>
                  {practitioners.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id={fieldId('date')} label="Preferred date" error={errors.date}>
                <input
                  {...fieldProps('date')}
                  type="date"
                  min={todayISO()}
                  max={maxDateISO()}
                  required
                  aria-required="true"
                />
              </Field>
              <Field id={fieldId('time')} label="Preferred time" error={errors.time}>
                <input {...fieldProps('time')} type="time" required aria-required="true" />
              </Field>
              <div className="form__wide">
                <Field
                  id={fieldId('note')}
                  label="Short note"
                  optional
                  error={errors.note}
                  hint={`Anything the clinic should know. ${values.note.length}/${NOTE_MAX}`}
                >
                  <textarea
                    {...fieldProps('note', `${fieldId('note')}-hint`)}
                    rows={3}
                    maxLength={NOTE_MAX + 50}
                  />
                </Field>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="review">
              <dl className="review__list">
                <div><dt>Name</dt><dd>{values.name.trim()}</dd></div>
                <div><dt>Phone</dt><dd>{values.phone.trim()}</dd></div>
                <div><dt>Service</dt><dd>{values.service}</dd></div>
                <div><dt>Practitioner</dt><dd>{values.practitioner}</dd></div>
                <div><dt>Preferred date</dt><dd>{formatDate(values.date)}</dd></div>
                <div><dt>Preferred time</dt><dd>{formatTime(values.time)}</dd></div>
                {values.note.trim() && (
                  <div className="review__wide"><dt>Note</dt><dd>{values.note.trim()}</dd></div>
                )}
              </dl>
              <div>
                <p className="review__label" id={`${uid}-preview-label`}>
                  Message that will open in WhatsApp
                </p>
                <pre className="review__message" aria-labelledby={`${uid}-preview-label`} data-testid="message-preview">
                  {message}
                </pre>
              </div>
              {!isWhatsAppConfigured && (
                <p className="form__notice">
                  WhatsApp is not set up for this site yet, so you can copy the request instead.
                </p>
              )}
            </div>
          )}

          <div className="form__actions">
            {step > 0 && (
              <button type="button" className="btn btn--ghost" onClick={() => setStep((s) => s - 1)}>
                {step === 2 ? 'Edit details' : 'Back'}
              </button>
            )}
            {step < 2 ? (
              <button type="submit" className="btn btn--primary">
                Continue
              </button>
            ) : (
              <button type="submit" className="btn btn--primary">
                <WhatsAppIcon size={18} />
                {isWhatsAppConfigured ? 'Open WhatsApp with this request' : 'Show request to copy'}
              </button>
            )}
          </div>

          <div aria-live="polite" className="form__status-region">
            {handoff === 'opened' && (
              <div className="form__status">
                <p>
                  <strong>WhatsApp should now be open in a new tab with your request ready.</strong> Press Send there
                  to deliver it. Your appointment is not confirmed until the clinic replies.
                </p>
                <button type="button" className="text-link" onClick={startOver}>
                  Start a new request
                </button>
              </div>
            )}

            {showFallback && (
              <div className="form__status form__status--warn">
                <p>
                  <strong>
                    {handoff === 'blocked'
                      ? 'Your browser blocked the WhatsApp tab.'
                      : 'WhatsApp is not available on this site yet.'}
                  </strong>{' '}
                  Your request has not been sent. {url ? 'Use the link below, or copy the request.' : 'Copy the request below.'}
                </p>
                <textarea
                  className="form__copybox"
                  readOnly
                  rows={9}
                  value={message}
                  aria-label="Your appointment request"
                  onFocus={(e) => e.target.select()}
                />
                <div className="form__actions form__actions--inline">
                  {url && (
                    <a className="btn btn--primary btn--compact" href={url} target="_blank" rel="noopener noreferrer">
                      Open WhatsApp
                    </a>
                  )}
                  <button type="button" className="btn btn--ghost btn--compact" onClick={copyRequest}>
                    Copy request
                  </button>
                </div>
                {copied && <p className="form__copied">{copied}</p>}
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
