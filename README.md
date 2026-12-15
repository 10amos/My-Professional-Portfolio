# Amos Sunday — portfolio

A Next.js App Router portfolio with a Node.js server-side contact action, local MDX case studies, project and expertise filters, theme persistence, SEO metadata, and a tracked résumé download endpoint.

## Getting started

1. Install Node.js 20.9 or later and run `npm install`.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the canonical deployment URL.
3. Run `npm run dev` and open `http://localhost:3000`.

Run `npm run typecheck` and `npm run build` to validate the application.

## Configure before launch

- Set `SENDGRID_API_KEY`, `CONTACT_FROM_EMAIL` (a verified SendGrid sender), and `CONTACT_TO_EMAIL` for contact delivery. The form reports an error instead of pretending to send if these are missing. Configure and verify the sending domain in SendGrid.
- Optionally set `NEXT_PUBLIC_CALENDAR_URL` to an absolute HTTPS booking URL.
- Add the actual résumé as `public/resume.pdf` before building. The download button appears when the file is present; `/resume` serves it as an attachment and logs a timestamped download event on the server. These logs are not an analytics dashboard.
- Review project descriptions, experience, skills, availability, and all claims against the actual portfolio. Replace or expand the local MDX files in `src/content` and project metadata in `src/lib/projects.ts`. No unprovided career dates, certification ownership, project metrics, repositories, or links have been invented.
- The architecture diagram is explicitly conceptual, not a claim about a project's specific implementation. Add verified project-specific diagrams and screenshots when available.

Deploy to a Node-compatible Next.js host such as Vercel. Configure the environment variables in the hosting dashboard and rebuild after adding the résumé or changing public environment variables. Production email delivery requires a real SendGrid account. The contact form includes a honeypot and validation but a public deployment should also use appropriate rate limiting or bot protection at the hosting edge.

Lighthouse and Core Web Vitals targets depend on the deployed environment and have not been asserted by this project; measure them against the production deployment on representative devices and networks.
