// Photo registry: one entry per photograph used on the site.
// Every image is a real photograph from Unsplash (free under the Unsplash License).
// Sources and license checks are documented in docs/IMAGE_SOURCES.md.
//
// Loading order in the browser (see components/Photo.jsx):
//   1. /images/<file>   – local copy (run `npm run images` to download all of them)
//   2. remote Unsplash URL built from `unsplashId` – documented fallback
//   3. a calm sage block, so a broken image can never appear

export const photos = {
  hero: {
    file: 'hero-clinic.webp',
    unsplashId: 'photo-1643660526741-094639fbe53a',
    width: 1800,
    position: '50% 50%',
    alt: 'Dental treatment chair in a bright clinic room with a painting on the wall',
    creator: 'Ozkan Guner',
    creatorUrl: 'https://unsplash.com/@dentistozkanguner',
    sourceUrl: 'https://unsplash.com/photos/a-dentist-chair-in-a-room-with-a-painting-on-the-wall-aFqSRokmw2E',
  },
  philosophy: {
    file: 'clinic-philosophy.webp',
    unsplashId: 'photo-1684607633251-8a4a8d94ddd2',
    width: 1400,
    position: '50% 40%',
    alt: 'A patient having a dental check-up during a consultation',
    creator: 'Shedrack Salami',
    creatorUrl: 'https://unsplash.com/@xtrovarts',
    sourceUrl: 'https://unsplash.com/photos/a-man-getting-his-teeth-checked-by-a-dentist-7lBJaJpS3z4',
  },
  general: {
    file: 'service-general-dentistry.webp',
    unsplashId: 'photo-1681939282781-341ac4f61996',
    width: 1200,
    position: '50% 45%',
    alt: 'A patient having her teeth checked by a dentist',
    creator: 'SoyBreno',
    creatorUrl: 'https://unsplash.com/@soybrenofotografia',
    sourceUrl: 'https://unsplash.com/photos/a-woman-getting-her-teeth-checked-by-a-dentist-z8BIWPwV3zo',
  },
  restorative: {
    file: 'service-restorative-care.webp',
    unsplashId: 'photo-1593022356769-11f762e25ed9',
    width: 1200,
    position: '50% 50%',
    alt: 'Dental implant model with teeth',
    creator: 'Jonathan Borba',
    creatorUrl: 'https://unsplash.com/@jonathanborba',
    sourceUrl: 'https://unsplash.com/photos/dental-implant-model-with-teeth-W9YEY6G8LVM',
  },
  teamTreatmentRoom: {
    file: 'team-treatment-room.webp',
    unsplashId: 'photo-1643660527071-52e37cf7c7ea',
    width: 900,
    position: '50% 50%',
    alt: 'Dental treatment room with a blue chair and dental equipment',
    creator: 'Ozkan Guner',
    creatorUrl: 'https://unsplash.com/@dentistozkanguner',
    sourceUrl: 'https://unsplash.com/photos/a-dental-room-with-a-blue-chair-and-dental-equipment-AQG6C_xYEpA',
  },
  teamModels: {
    file: 'team-dental-models.webp',
    unsplashId: 'photo-1562330743-fbc6ef07ca78',
    width: 900,
    position: '50% 50%',
    alt: 'Dental prosthesis models resting on a white rack',
    creator: 'Quang Tri NGUYEN',
    creatorUrl: 'https://unsplash.com/@quangtri',
    sourceUrl: 'https://unsplash.com/photos/dentures-on-white-scale-rack-VxVO1zrY5F8',
  },
  doctorNaema: {
    // Equipment photograph only: no person and no face, by design.
    file: 'team-naema-nader-instruments.webp',
    unsplashId: 'photo-1643660527090-bea721ad71f8',
    width: 900,
    position: '50% 50%',
    alt: 'A pair of dental instruments resting on a clean surface',
    creator: 'Ozkan Guner',
    creatorUrl: 'https://unsplash.com/@dentistozkanguner',
    sourceUrl: 'https://unsplash.com/photos/a-pair-of-dental-instruments-sitting-on-top-of-a-bed-R8MoN4FV5q0',
  },
};

export const remoteUrl = (photo, width = photo.width) =>
  `https://images.unsplash.com/${photo.unsplashId}?auto=format&fit=crop&fm=webp&q=78&w=${width}`;
