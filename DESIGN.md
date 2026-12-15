# Pasok design system

The approved screens live in the design canvas **Pasok — app screens**
(https://claude.ai/artifact/Rre5DmMAFrCpnKg6vYrqAy): 12 desktop frames and 12
phone frames. When this file and the canvas disagree, the canvas wins; fix this
file.

Direction: the category standard played straight. A clean job board in the
league of Wellfound, Linear and the Stripe Dashboard. Calm white cards on a
cool gray ground, one brand blue, and color that means something: every hue
outside the grays is either the brand or an application status.

## Color

Tokens are in `tailwind.config.ts`.

| Token | Hex | Role |
|---|---|---|
| `canvas` | `#F5F6F8` | Page ground behind cards |
| `white` | `#FFFFFF` | Cards, header, inputs, sheets |
| `ink` | `#101828` | Headings, primary text |
| `ink-2` | `#344054` | Labels, neutral pill text, secondary buttons |
| `ink-muted` | `#475467` | Supporting text, meta lines |
| `ink-subtle` | `#667085` | Counts, hints, placeholders |
| `ink-faint` | `#98A2B3` | "Closed" dot, disabled glyphs |
| `line` | `#E4E7EC` | Card borders, dividers |
| `line-strong` | `#D0D5DD` | Input and secondary-button borders |
| `line-soft` | `#F2F4F7` | Row dividers inside cards, neutral pills |
| `brand` | `#1D5FD1` | Primary buttons, active nav, links, focus ring |
| `brand-dark` | `#1849A9` | Primary hover, text on `brand-tint` |
| `brand-tint` | `#EAF1FD` | Active nav background, selected options |
| `brand-ring` | `#CFE0FB` | Text selection, focus halo |
| `danger` | `#B42318` | Error text, Reject, Withdraw |

### Status pills

The pipeline is the product's core object. Each status keeps one color pair on
every screen. Applied is blue because it is the starting state.

| Status | Background | Text | Dot |
|---|---|---|---|
| Applied | `#EAF1FD` | `#1849A9` | `#1D5FD1` |
| Interview | `#FEF0C7` | `#93370D` | `#F79009` |
| Hired | `#DCFAE6` | `#085D3A` | `#17B26A` |
| Not selected (`rejected`) | `#FEE4E2` | `#912018` | `#F04438` |
| Hiring (job) | `#DCFAE6` | `#085D3A` | `#17B26A` |
| Closed (job) | `#F2F4F7` | `#475467` | `#98A2B3` |

The user-facing word for `rejected` is **Not selected**. Never show the raw
enum.

## Type

One family: **Geist** (self-hosted via the `geist` package), weights 400, 500,
600 and 700.

| Use | Size / weight | Notes |
|---|---|---|
| Page title | 28px / 700 (`text-title-lg`) | Tracking -0.02em; 22–24px on phones |
| Detail title | 30px / 700 | Job detail only |
| Section heading | 17px / 600 | Card headings |
| Row title | 16–17px / 600 | Job and application rows |
| Body | 15px / 400, line-height 1.6 | Descriptions |
| Meta | 13–14px / 400, `ink-muted` | "Company · City · 2d ago" |
| Pill | 12px / 500–600 | Fully rounded |

Phone inputs are 16px so iOS does not zoom on focus.

## Shape and depth

- Cards: white, 1px `line` border, 12px radius. No shadow at rest; a hovered
  job row gets `shadow-card` and a `brand-edge` border.
- Controls: 8px radius. Inputs are 44px tall on desktop and 46px on phones;
  primary actions are 44–48px.
- Company tiles: 40–48px squares, 9–11px radius, white initials on a color
  picked from the company name (see `lib/companyTile.ts`). They are not logos;
  the app stores none.
- Sheets and pop-overs use `shadow-pop`. Pinned phone action bars use
  `shadow-sheet`.

## Layout

- Desktop: a 64px white header, content up to 1200px wide with 40px side
  padding. List pages pair a main column with a 360px side panel.
- Phone (under 768px): a 56px header with logo and avatar, and a bottom tab bar
  (72px, three tabs). Jobseekers get Find jobs / Saved / Applications.
  Recruiters get Dashboard / Post a job (a blue tile) / My posts. Side panels
  stack under the content. Dialogs become bottom sheets. Detail and form pages
  pin their main action above the tab bar.
- The recruiter's applicant board is four columns on desktop and one column at
  a time, picked with status tabs, on phones.

## Components

- **Buttons:** primary (brand fill), secondary (white, `line-strong` border),
  ghost, and danger text (white with `danger` text for Reject and Withdraw).
  Controls name their action: "Send application", "Move to Interview",
  "Stop hiring".
- **Inputs:** white, `line-strong` border, brand focus ring. An error turns the
  border `danger-edge`, adds a `danger-tint` halo, and puts the message in
  13px `danger` text under the field.
- **Tabs and filters:** pill tabs with counts ("Hiring 4"); the selected tab is
  `ink` filled.
- **Empty states:** one sentence on what goes here and one action to fill it,
  inside a dashed `line-strong` box.

## Copy

- English UI. Filipino only in the name and in one moment: a hire reads
  "You're hired. Pasok ka!"
- Meta lines join facts with " · ".
- Errors name the problem and the fix: "Add https:// at the start so the
  recruiter can open it."

## Honest data

Every number and field on screen must come from the database. No salaries,
logos, interview dates or save dates. A job's applicant count is the length of
its `jobApplications`. Dates come from `createdAt`.
