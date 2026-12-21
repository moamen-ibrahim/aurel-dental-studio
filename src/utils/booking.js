// Validation and message building for the appointment request.
// There is no backend: the request is only turned into a WhatsApp message.

export const NO_PREFERENCE = 'No preference';
export const NOTE_MAX = 300;

const pad = (n) => String(n).padStart(2, '0');

export function todayISO(now = new Date()) {
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function maxDateISO(now = new Date()) {
  const d = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate());
  return todayISO(d);
}

const nowHHMM = (now) => `${pad(now.getHours())}:${pad(now.getMinutes())}`;

export function validateField(name, values, now = new Date()) {
  const value = (values[name] ?? '').trim();
  switch (name) {
    case 'name':
      if (!value) return 'Enter your full name.';
      if (value.length < 2) return 'Your name looks too short. Enter your full name.';
      if (value.length > 80) return 'Use 80 characters or fewer for your name.';
      return '';
    case 'phone': {
      if (!value) return 'Enter a phone number the clinic can reach you on.';
      const digits = value.replace(/\D/g, '');
      if (!/^[+\d\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
        return 'Enter a valid phone number, for example 01018849526 or +20 101 884 9526.';
      }
      return '';
    }
    case 'service':
      return value ? '' : 'Choose the service you would like to discuss.';
    case 'date': {
      if (!value) return 'Choose a preferred date.';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(`${value}T00:00:00`))) {
        return 'Enter the date as day, month and year.';
      }
      if (value < todayISO(now)) return 'That date has passed. Choose today or a later date.';
      if (value > maxDateISO(now)) return 'Choose a date within the next 12 months.';
      return '';
    }
    case 'time': {
      if (!value) return 'Choose a preferred time.';
      if (!/^\d{2}:\d{2}$/.test(value)) return 'Enter the time as hours and minutes.';
      if (values.date === todayISO(now) && value <= nowHHMM(now)) {
        return 'That time has passed today. Choose a later time or another date.';
      }
      return '';
    }
    case 'note':
      return value.length > NOTE_MAX ? `Keep the note under ${NOTE_MAX} characters.` : '';
    default:
      return '';
  }
}

export function validateFields(names, values, now = new Date()) {
  const errors = {};
  for (const name of names) {
    const message = validateField(name, values, now);
    if (message) errors[name] = message;
  }
  return errors;
}

export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function formatTime(hhmm) {
  if (!hhmm) return '';
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${pad(m)} ${suffix}`;
}

export function buildAppointmentMessage(values, brandName) {
  const note = (values.note ?? '').trim();
  const lines = [
    `Hello ${brandName},`,
    '',
    'I would like to request an appointment.',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Service: ${values.service}`,
    `Preferred practitioner: ${values.practitioner || NO_PREFERENCE}`,
    `Preferred date: ${formatDate(values.date)}`,
    `Preferred time: ${formatTime(values.time)}`,
  ];
  if (note) lines.push(`Additional note: ${note}`);
  lines.push('', 'Please let me know whether this appointment can be confirmed.');
  return lines.join('\n');
}
