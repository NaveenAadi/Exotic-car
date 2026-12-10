# ExoticCars

A React and Express car rental website.

The fleet catalog in `src/data/cars.json` is shared by the landing page,
booking form, and cars API. It groups Pakistan-relevant sedans, 4x4s, luxury
SUVs, executive models, and exotic models. The fleet is illustrative; exact vehicle
availability and rates must be confirmed with the owner. Photos are stored in
`public/images/cars`, and each card links to its photo source and license. Photos
may be cropped/resized or show a different year or trim.

## Development

Run both the React app and backend:

```bash
npm run dev
```

- React: http://localhost:3000
- API: http://localhost:5000

## Production

```bash
npm run start:prod
```

The production server serves both the React build and API from http://localhost:5000.

## API

- `GET /api/health`
- `GET /api/cars`
- `POST /api/register`
- `POST /api/contact`

Registrations, bookings, and contact submissions are stored in
`server/data/submissions.json`. Contact and booking submissions provide a
pre-filled WhatsApp message to the owner if automatic notifications are not
configured.

## Booking WhatsApp notifications

Booking requests are saved on the backend. Without WhatsApp Cloud API credentials,
the confirmation page provides a pre-filled WhatsApp message to the owner that
the customer can send manually.

To send alerts automatically, copy `.env.example` to `.env` and set
`WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`, and `WHATSAPP_API_VERSION`
from your Meta WhatsApp Cloud API app. Keep the access token private. Meta may
require an approved message template or recipient opt-in depending on the account
and conversation status.
