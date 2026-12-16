# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two roles, chosen once after sign-up on the role-selection screen:

- **Jobseekers** browse open jobs, save the ones they like, apply, and track where each application stands.
- **Recruiters** post jobs, review who applied, move applicants through the hiring pipeline, close a post when hiring stops, and watch their totals.

The product is a portfolio piece built to feel real. Design and sample content assume Filipino jobseekers and small-to-mid-size Philippine companies, so locations such as Makati, BGC, Cebu City and Davao read naturally.

## Product Purpose

A two-sided job board where a jobseeker and a recruiter meet over one job post and one application. Success for a jobseeker is moving from Applied to Interview to Hired; success for a recruiter is filling a post from a clear, short pipeline. As a portfolio piece, success also means a visitor believes it is a shipped product.

## Positioning

The name **Pasok** is Filipino for "come in / go to work", and *"Pasok ka!"* means "you're in". Both sides of the app work toward that moment: the jobseeker getting in, the recruiter letting the right person in. The application pipeline (Applied → Interview → Hired, or Rejected) is the product's core object, not a side feature.

## Operating Context

- Jobseeker flow: Find Jobs (search by text) → Job detail → Apply dialog (introduction, contact number, email, resume link) → My Applications (filter by status) → cancel an application while it is open. Saved jobs live on their own page.
- Recruiter flow: Analytics is the home screen → Create Job (job title from a list, company name, employment type, workplace type, location, rich-text description via TinyMCE) → My Posts (filter All / Hiring / Not Hiring) → Job detail with applicant list → For Interview / Hire / Reject per applicant; "Stop Hiring" closes a post.
- Auth: email + password or Google sign-in, then a one-time role choice.

## Capabilities and Constraints

- Stack stays: Next.js 13 App Router, Tailwind 3, shadcn/ui on Radix, react-query, NextAuth, Prisma/Postgres, TinyMCE for job descriptions.
- Redesign scope: layouts and flows may change freely (split list/detail, pipeline board, mobile navigation), but only with existing data and API routes. No new data fields or backend work.
- Data on hand per job post: job title, company name, location, workplace type, employment type, hiring status, created date, rich-text content, saved-by users, applications, poster's name and avatar.
- Data per application: status (applied, interview, hired, rejected), introduction, contact number, email, resume link, created date, applicant's name and avatar.
- Recruiter analytics are four counts only: total posts, hiring, not hiring, total applications.
- Absent and not to be invented: salaries, company logos or profiles, resume files, messaging, interview scheduling, notifications.

## Brand Commitments

- Name: **Pasok** (renamed from Jobseek in the 2026-12 redesign). Language is English UI with Filipino only in the name and, sparingly, its tagline.
- Visual direction (chosen 2026-12-15): the category standard played straight, a clean job board with white cards, soft borders and one brand blue, not a themed or local-motif look. The user saw and passed on transit-line, kraft-envelope, jeepney-signage and blended directions.
- Quality bar: Wellfound (job list and job detail), Linear (navigation, pills, empty states), Stripe Dashboard (recruiter analytics and tables). Match their level of finish, not their look.

## Evidence on Hand

- No real users, testimonials, customers or metrics. Sample jobs and applicants in mockups are synthetic and must stay plausible (real PH cities, real job titles) without implying real companies.

## Product Principles

1. The pipeline is the product: every screen should show where an application or post stands.
2. Both roles get a first-class experience; the recruiter side is not an admin afterthought.
3. Honest data: show only what the database holds; never decorate with numbers the app can't produce.
4. Feel shipped: empty, loading and error states are designed, not defaulted.
