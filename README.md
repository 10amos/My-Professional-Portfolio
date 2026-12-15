# Amos Sunday — portfolio

A Next.js App Router portfolio with dedicated about, work, projects, experience, capabilities, and contact pages, local MDX case studies, searchable project filters, SEO metadata, and a tracked résumé download endpoint.

## Getting started

1. Install Node.js 20.9 or later and run `npm install`.
2. Copy `.env.example` to `.env.local`; optionally set `NEXT_PUBLIC_SITE_URL` to override the canonical site URL.
3. Run `npm run dev` and open `http://localhost:3000`.

Run `npm run typecheck` and `npm run build` to validate the application.

## Configure before launch

- Review the email address, phone numbers, and LinkedIn link in `src/app/contact/page.tsx`, and the recipient in `src/components/inquiry-form.tsx`, before launch. The inquiry form opens a prefilled draft in the visitor's email application; it does not send mail itself.
- Add the actual résumé as `public/resume.pdf` before building. `/resume` serves it as an attachment and logs a timestamped download event on the server. These logs are not an analytics dashboard.
- Review project descriptions, experience, skills, availability, and all claims against the actual portfolio. Replace or expand the local MDX files in `src/content` and project metadata in `src/lib/projects.ts`.
- The architecture diagram is explicitly conceptual, not a claim about a project's specific implementation. Add verified project-specific diagrams and screenshots when available.

Deploy to Render by creating a Blueprint from this repository; `render.yaml` configures a Node web service. Render's assigned URL is used automatically, and `NEXT_PUBLIC_SITE_URL` can override it for a custom domain. Rebuild after adding the résumé or changing public environment variables. The email and phone links open the visitor's email client or phone app.

Lighthouse and Core Web Vitals targets depend on the deployed environment and have not been asserted by this project; measure them against the production deployment on representative devices and networks.
