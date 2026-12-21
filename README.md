# AUREL Dental Studio

A one-page website for a dental clinic: services, the doctors, patient testimonials and an appointment form. Built as a personal front-end demo, not client work.

**Live demo:** [aurel-dental-studio-bice.vercel.app](https://aurel-dental-studio-bice.vercel.app/)

## What's in it

- Hero with the clinic's promise and a direct "book" call to action
- Services grid, three doctor profiles with photos and specialties
- Testimonials section
- Appointment form with name, phone, service and preferred date — it validates the input and then opens WhatsApp with a prefilled message, so no backend is involved
- Fully responsive layout, with a slide-in mobile menu

## Stack

React + Vite, plain CSS. No backend, no database: the appointment form hands off to WhatsApp.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Structure

- `src/components` — header, hero, services, doctors, testimonials, appointment form, footer
- `src/styles` — layout and section styling
- `public/images` — doctor and section photos

Note: the five service images referenced under `/images/` are not included in this repo, so those tiles fall back to remote photos at runtime.

## Credit

Designed and developed by Mo'men Ibrahim Abdullah.
