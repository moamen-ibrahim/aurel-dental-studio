// Central clinic configuration.
// To adapt this site for another clinic, edit this file (and src/data/photos.js for images).
// Anything left empty is simply not rendered, so no placeholder details appear on the page.

export const clinicConfig = {
  brandName: 'AUREL DENTAL STUDIO',
  shortName: 'AUREL',

  // WhatsApp: international format, DIGITS ONLY, no "+", spaces or dashes, no leading 0.
  // Egyptian mobile 01018849526 -> country code 20 + 1018849526 = 201018849526.
  // Every WhatsApp button, the floating button and the appointment form use this one value.
  whatsappNumber: '201018849526',

  // Optional extra contact details. Shown in Contact and Footer only when filled in.
  phone: '',
  email: '',
  address: '',
  mapUrl: '', // full https:// URL; a directions link appears only when this is set
  hours: [], // [{ days: 'Monday to Friday', time: '10:00 to 18:00' }]
  social: [], // [{ label: 'Instagram', url: 'https://...' }]

  // Team. Replace the sample colleagues with the real team.
  // `role` and `bio` are optional: leave them empty when reliable details are not available.
  // `photo` is a key from src/data/photos.js.
  team: [
    {
      id: 'sample-general',
      name: 'Dr. Amira Ibrahim',
      role: 'General and preventive dentistry',
      bio: 'Takes time over examinations and explains each finding before any plan is suggested.',
      photo: 'teamTreatmentRoom',
    },
    {
      id: 'sample-restorative',
      name: 'Dr. Ahmed Ibrahim',
      role: 'Restorative and cosmetic dentistry',
      bio: 'Plans repairs and smile changes step by step, with options discussed in plain language.',
      photo: 'teamModels',
    },
    {
      // Photograph is dental instruments only. Do not replace it with a portrait.
      id: 'neama-nader',
      name: 'Dr. Neama Nader',
      role: '',
      bio: '',
      photo: 'doctorNaema',
    },
  ],

  developer: {
    credit: 'Designed & Developed by',
    name: "Mo'men Ibrahim. Abdullah",
    title: 'Front-End Developer',
    url: '', // optional; the name becomes a link only when set
  },
};
