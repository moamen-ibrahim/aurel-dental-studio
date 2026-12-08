# Image sources

All photographs come from **Unsplash** and are marked "Free to use under the
[Unsplash License](https://unsplash.com/license)" on their photo pages. That page text was read on
**24 October 2026** for each photograph listed below. The license permits free commercial and
non-commercial use without asking permission; attribution is not required but is appreciated.
Read the license yourself before reusing the site for a paying client.

These are stock photographs. They are not exclusive to this website and they do not show the
clinic's real team, premises or patients.

## Important: how the images are delivered in this package

- The images are **not bundled** as files. The environment this project was built in could not
  reach `images.unsplash.com`, so nothing could be downloaded. `public/images/` is empty.
- Until you download them, the site loads each photograph **directly from Unsplash** (the
  documented remote fallback in `src/components/Photo.jsx`). If that also fails, a plain sage block
  is shown instead of a broken image.
- To store the photographs locally (recommended before launch), run on a machine with internet access:

  ```bash
  npm run images
  ```

  This saves optimised WebP files (hero 1800 px wide, others 900 to 1400 px, quality 78) into
  `public/images/` using the filenames below. The site then uses the local files automatically.
- Photographs were chosen from the title, caption and tags on each Unsplash page. The pixels could
  not be inspected in the build environment, so **look at every photograph in the browser before
  publishing**, in particular the one used for Dr. Naema Nader (see below).

## Photographs

| Local filename | Used for | Original page | Photographer | Platform | License |
| --- | --- | --- | --- | --- | --- |
| `hero-clinic.webp` | Hero | https://unsplash.com/photos/a-dentist-chair-in-a-room-with-a-painting-on-the-wall-aFqSRokmw2E | Ozkan Guner (@dentistozkanguner) | Unsplash | Unsplash License |
| `clinic-philosophy.webp` | Clinic philosophy | https://unsplash.com/photos/a-man-getting-his-teeth-checked-by-a-dentist-7lBJaJpS3z4 | Shedrack Salami (@xtrovarts) | Unsplash | Unsplash License |
| `service-general-dentistry.webp` | General Dentistry | https://unsplash.com/photos/a-woman-getting-her-teeth-checked-by-a-dentist-z8BIWPwV3zo | SoyBreno (@soybrenofotografia) | Unsplash | Unsplash License |
| `service-restorative-care.webp` | Restorative Dentistry | https://unsplash.com/photos/dental-implant-model-with-teeth-W9YEY6G8LVM | Jonathan Borba (@jonathanborba) | Unsplash | Unsplash License |
| `team-treatment-room.webp` | Team: Dr. Amira Hassan (sample) | https://unsplash.com/photos/a-dental-room-with-a-blue-chair-and-dental-equipment-AQG6C_xYEpA | Ozkan Guner (@dentistozkanguner) | Unsplash | Unsplash License |
| `team-dental-models.webp` | Team: Dr. Karim Mostafa (sample) | https://unsplash.com/photos/dentures-on-white-scale-rack-VxVO1zrY5F8 | Quang Tri NGUYEN (@quangtri) | Unsplash | Unsplash License |
| `team-naema-nader-instruments.webp` | Team: Dr. Naema Nader | https://unsplash.com/photos/a-pair-of-dental-instruments-sitting-on-top-of-a-bed-R8MoN4FV5q0 | Ozkan Guner (@dentistozkanguner) | Unsplash | Unsplash License |

Seven different photographs are used, each once.

## Dr. Naema Nader's photograph

The profile uses a photograph of **dental instruments** (Unsplash caption: "a pair of dental
instruments sitting on top of a bed"; tags: dental, dentist, implant, dental surgery). The page
describes equipment, not a person. No portrait is used and nothing is blurred or masked. Because the
pixels could not be viewed during the build, confirm once in the browser that no face appears. If
you prefer another image, change the `doctorNaema` entry in `src/data/photos.js`.

The two sample colleagues also use environment and equipment photographs rather than portraits, so
that no stock-photo subject is presented as a named dentist.

## Replacing a photograph

1. Pick a photograph and confirm its license on the source page.
2. Edit its entry in `src/data/photos.js` (`unsplashId`, `alt`, `creator`, `sourceUrl`), or put
   your own file in `public/images/` with the same filename.
3. Update the table above.
