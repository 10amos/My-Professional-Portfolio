# Amos Sunday — portfolio

A Next.js App Router portfolio with dedicated about, work, projects, experience, capabilities, and contact pages, local MDX case studies, searchable project filters, SEO metadata, and a tracked résumé download endpoint.

## Getting started

1. Install Node.js 20.9 or later and run `npm install`.
2. Copy `.env.example` to `.env.local`; set the Gmail variables as described below, and optionally set `NEXT_PUBLIC_SITE_URL` to override the canonical site URL.
3. Run `npm run dev` and open `http://localhost:3000`.

Run `npm run typecheck` and `npm run build` to validate the application. After building, `npm run test:contact` checks contact endpoint validation and missing-configuration behavior without sending email.

## Configure before launch

- Review the email address, phone numbers, and LinkedIn link in `src/app/contact/page.tsx`, and the recipient in `src/app/api/contact/route.ts`, before launch.
- To enable the contact form, create a Google Cloud project, enable the Gmail API, and configure its OAuth consent screen. Create a web application OAuth client with `https://developers.google.com/oauthplayground` as an authorized redirect URI. In [Google's OAuth Playground](https://developers.google.com/oauthplayground/), select **Use your own OAuth credentials**, enter that client's ID and secret, authorize the sending Gmail account for `https://www.googleapis.com/auth/gmail.send`, and exchange the authorization code for a refresh token.
- Set `GMAIL_USER` to the authorized Gmail address and set `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, and `GMAIL_REFRESH_TOKEN` in `.env.local` or Render's environment settings. Keep these credentials private and never commit them. Add the sending account as a test user while the OAuth app is in testing; Google may expire refresh tokens for external apps in testing after seven days. The form sends to the contact address and sets the visitor's address as Reply-To. Without these variables the form reports that sending is unavailable; the direct email link remains available.
- The contact endpoint is public. Configure rate limiting or bot protection at the hosting edge before exposing it to significant traffic; Gmail also imposes sending limits.
- Add the actual résumé as `public/resume.pdf` before building. `/resume` serves it as an attachment and logs a timestamped download event on the server. These logs are not an analytics dashboard.
- Review project descriptions, experience, skills, availability, and all claims against the actual portfolio. Replace or expand the local MDX files in `src/content` and project metadata in `src/lib/projects.ts`.
- The architecture diagram is explicitly conceptual, not a claim about a project's specific implementation. Add verified project-specific diagrams and screenshots when available.

Deploy to Render by creating a Blueprint from this repository; `render.yaml` configures a Node web service. Render's assigned URL is used automatically, and `NEXT_PUBLIC_SITE_URL` can override it for a custom domain. Rebuild after adding the résumé or changing public environment variables. The email and phone links open the visitor's email client or phone app.

Lighthouse and Core Web Vitals targets depend on the deployed environment and have not been asserted by this project; measure them against the production deployment on representative devices and networks.
