# yuppii

Repo of the Yuppii Luna Park website.
You can take a look at the website [here](https://yuppii.gr).

**Core project tools:**

- [Next.js](https://nextjs.org/) as the meta-framework of choice
- [Tailwind CSS](https://tailwindcss.com/) for all styling purposes
- [next-intl](https://next-intl-docs.vercel.app/) as the internationalization solution
- [Radix UI](https://www.radix-ui.com/primitives) for its accessible, unstyled primitives
- [shadcn/ui](https://ui.shadcn.com/) as a reference on the implementation of components
- [Leaflet](https://leafletjs.com/) JavaScript library for mobile-friendly interactive maps
- [React Leaflet](https://react-leaflet.js.org/) components for Leaflet maps
- [Lucide](https://lucide.dev/) a rich React icons library
- [Valibot](https://valibot.dev/) schema & data validation library
- [Resend](https://resend.com/home) API for sending transactional emails
- [RHT](https://react-hot-toast.com/) beatiful toast notifications library

## Contact form

The contact form needs these environment variables (in `.env.local` for development, in Vercel for production):

| Variable             | Example                               | Notes                                  |
| -------------------- | ------------------------------------- | -------------------------------------- |
| `RESEND_API_KEY`     | `re_…`                                | Resend API key                         |
| `CONTACT_EMAIL_FROM` | `Yuppii Luna Park <info@example.com>` | Must be on a domain verified in Resend |
| `CONTACT_EMAIL_TO`   | `owner@example.com`                   | Recipient(s), comma-separated          |
| `CONTACT_EMAIL_CC`   | `dev@example.com`                     | Optional, comma-separated              |

Replies go straight to the visitor (the email's reply-to is their address). The subject is tagged `(Preview)` on Vercel preview deployments and `(Dev mode)` locally.

Sending, bot checks, the content filter and rate limiting (3 per IP per 10 minutes, 10 per day) come from [`@chrismitsdev/contact-mail`](https://github.com/chrismitsdev/contact-mail). Rate limiting uses `CONTACT_REDIS_KV_REST_API_URL` and `_TOKEN` (the shared Upstash database, Production and Preview only); without them, locally, it's off.
