export const navigation = [
  { label: 'Services', href: '#services' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Team', href: '#team' },
  { label: 'Care journey', href: '#journey' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const highlights = [
  {
    title: 'Clear treatment guidance',
    text: 'Every option is explained in plain language, with time for your questions before you decide anything.',
  },
  {
    title: 'Care that fits the patient',
    text: 'Visits are planned around your concerns, comfort and schedule rather than a fixed routine.',
  },
  {
    title: 'An easy first message',
    text: 'Write to the clinic on WhatsApp or send a preferred appointment time. The team replies to confirm.',
  },
];

// `photo` is a key from src/data/photos.js. Services without a photo are shown as typographic entries.
export const services = [
  {
    id: 'general',
    title: 'General Dentistry',
    summary:
      'Examinations, professional cleaning and preventive advice that help small concerns stay small.',
    photo: 'general',
  },
  {
    id: 'restorative',
    title: 'Restorative Dentistry',
    summary:
      'Treatment to repair or replace damaged teeth, planned around how you eat, speak and smile.',
    photo: 'restorative',
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    summary: 'Changes to the colour, shape or alignment of your teeth, discussed in detail before anything begins.',
  },
  {
    id: 'whitening',
    title: 'Professional Teeth Whitening',
    summary: 'A supervised route to a brighter shade, with honest guidance on what to expect.',
  },
  {
    id: 'orthodontic',
    title: 'Orthodontic Care',
    summary: 'Assessment and treatment options for crowded, spaced or misaligned teeth.',
  },
  {
    id: 'gum',
    title: 'Gum Care',
    summary: 'Checks and cleaning that support healthy gums, with practical advice for daily care at home.',
  },
];

export const philosophy = {
  title: 'Dentistry should be explained, not rushed.',
  paragraphs: [
    'We believe good care starts with listening. Before suggesting anything, we want to understand what brought you in, what worries you and what you would like to change.',
    'Then we explain what we see, what the options are and what each one involves, so that the decision stays yours.',
  ],
  principles: [
    { title: 'Listen first', text: 'Your concerns shape the visit.' },
    { title: 'Explain clearly', text: 'Findings and options in everyday language.' },
    { title: 'Plan together', text: 'Treatment decided with you, not for you.' },
  ],
};

export const journey = [
  {
    title: 'Explore Your Care',
    text: 'Browse the treatments, read the answers to common questions and note anything you would like to ask.',
  },
  {
    title: 'Meet Your Specialist',
    text: 'Tell us whom you would like to see, or leave it open. The clinic will suggest who suits your needs.',
  },
  {
    title: 'Plan Your Visit',
    text: 'Send a preferred date and time through WhatsApp. The clinic replies to confirm or to offer another slot.',
  },
];

export const faqs = [
  {
    q: 'How do I request an appointment?',
    a: 'Complete the three short steps in the appointment section. Your request opens in WhatsApp as a ready-written message. Press Send there, and the clinic will reply.',
  },
  {
    q: 'Is my appointment confirmed once I submit the form?',
    a: 'No. The form sends a preferred date and time only. Your appointment is confirmed when the clinic replies to your WhatsApp message.',
  },
  {
    q: 'Which treatments can I ask about?',
    a: 'The services section lists general, restorative and cosmetic dentistry, whitening, orthodontic care and gum care. If you are not sure which fits, mention your concern in the note.',
  },
  {
    q: 'Can I choose which dentist I see?',
    a: 'You can name a preferred practitioner or choose no preference. The clinic confirms who is available when it replies.',
  },
  {
    q: 'Can I contact the clinic without the form?',
    a: 'Yes. Every WhatsApp button on this site opens a conversation with the clinic, so you can simply ask a question.',
  },
  {
    q: 'Does this website store my details?',
    a: 'No. The form does not save anything. It prepares a message that you can read, change and send yourself in WhatsApp.',
  },
  {
    q: 'What if WhatsApp does not open?',
    a: 'Your browser may have blocked the new tab. The form then shows a direct link and a copy button, so your request is never lost.',
  },
];
