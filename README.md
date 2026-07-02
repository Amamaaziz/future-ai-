# Future AI Skills — Admin Panel (React + TypeScript)

A CRUD admin panel for the Future AI Skills website, built with React 18,
TypeScript, and Vite. No UI framework dependency — styling is plain CSS
using the design tokens below.

## Design tokens

```
primary:      #1C1917
secondary:    #78716C
accent:       #F59E0B
bg:           #FAFAF9
text:         #1C1917
primaryTint:  #F2EFEC
cardBorder:   #E4DFD8
surface:      #F3EEE7
```

These live as CSS custom properties in `src/index.css` (`--color-*`).

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. Log in with **username `director`**,
any password (this is a mock login — see "Connecting a real backend"
below).

## What it manages

Every table from your SQL schema has a screen, generated from
`src/config/entities.ts`:

- Announcements (notification bar)
- Courses — including outline (`course_modules`) and FAQs, edited as
  simple line-based text areas (`Title | Description | Duration`)
- Success Stories
- Team Members
- Branches (e.g. Vision Giants) — *suggested addition, see below*
- Blog Categories
- Blog Posts
- Contact Submissions (read-only inbox, mark read/unread)
- Media Library

The Overview screen shows live counts and the most recent contact
submissions.

## Two tables suggested in addition to your schema

Your schema didn't include a way to store per-course FAQs or a second
branch/institute record, both of which you asked for on the site. This
project assumes:

```sql
CREATE TABLE course_faqs (
    id            SERIAL PRIMARY KEY,
    course_id     INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    question      VARCHAR(255) NOT NULL,
    answer        TEXT NOT NULL,
    display_order INTEGER DEFAULT 0
);

CREATE TABLE branches (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(150) NOT NULL,
    description   TEXT,
    website_url   VARCHAR(255),
    logo          VARCHAR(255),
    display_order INTEGER DEFAULT 0
);
```

In this mock frontend, `faqs` and `modules` live as arrays nested on
the `Course` object for simplicity — when you wire up a real API,
return them as their own arrays (`GET /api/courses/:id/faqs`, etc.) and
adjust `src/data/seed.ts` / the `Course` type in `src/types.ts` if you'd
rather fetch them separately.

## Connecting a real backend

Everything currently lives in React state, seeded from
`src/data/seed.ts`. Two files are the entire integration surface:

1. **`src/context/DataContext.tsx`** — `addRecord`, `updateRecord`,
   `deleteRecord` each have the exact `fetch()` call commented directly
   above their mock body. Replace the mock logic with that call and
   load initial state from `GET /api/<table>` in a `useEffect` instead
   of `seedDB`.
2. **`src/context/AuthContext.tsx`** — `login()` has a commented
   `POST /api/admin/login` call. Replace the mock check with it, and
   store the returned session token the way your backend expects
   (e.g. an httpOnly cookie set by the server — avoid `localStorage`
   for auth tokens).

No other file needs to change — every screen calls these same
functions regardless of where the data comes from.

## Project structure

```
src/
  types.ts              Types mirroring the SQL schema
  data/seed.ts           Mock starting data
  context/
    DataContext.tsx       Generic CRUD state + functions
    AuthContext.tsx        Mock session
    ToastContext.tsx        Toast notifications
  config/entities.ts     One config block per table — table columns,
                          form fields, labels. Edit this to change
                          what the admin manages.
  components/
    Sidebar.tsx, Topbar.tsx, Modal.tsx,
    DataTable.tsx, EntityForm.tsx, EntitySection.tsx
  pages/
    LoginPage.tsx, Overview.tsx
  App.tsx, main.tsx, index.css
```
