# Trackier website recreation

A recreation of [trackier.com](https://trackier.com) built with **Next.js 16 (App Router) and Tailwind CSS v4**, using only publicly available information and assets. Beyond the copied pages, it adds a working demo dashboard and a set of improvements the original site doesn't have.

**Live:** https://trackier-clone.vercel.app

## Demo login (for reviewers)

| Username | Password |
|---|---|
| `admin-test` | `Admin123@#` |

Go to **/login** and click **Use demo account**: it fills in both fields for you. You can also sign up with any email.

## What's inside

**Marketing site (recreated from trackier.com)**
- Home, Pricing, About Us, Contact Us, Request Demo, Free Trial, Performance Marketing Software.
- 5 platform feature pages (`/platform/[slug]`) and 6 industry solution pages (`/solutions/[slug]`).
- Blog listing and posts (`/blogs/[slug]`), Careers, Newsroom.
- Header with hover dropdowns, a mobile menu and a footer matching the live site.
- Lead, newsletter and career forms, validated on the server with Server Actions.
- Items that would link to Trackier's own tools are greyed out and not clickable. Every clickable link leads to a working page.

**Dashboard (`/dashboard`)**
- Overview with KPI tiles, a performance chart (with a table view), hourly data, and top campaigns and affiliates.
- Campaigns, Affiliates, Reports and Payments pages, all with dummy data.
- Tables with search, status filters and sorting.

**Login without a database**
- Passwords are hashed with **scrypt** and a random salt. Accounts and the 7-day session live in **HMAC-signed, httpOnly cookies**.
- Password rules: at least 6 characters, 1 capital letter, 1 special character.
- `proxy.ts` sends visitors without a session from `/dashboard` to `/login`.
- The demo account is hardcoded. Only its salt and hash are on the server; the login page shows the password because it's meant to be shared. This shortcut is for the assignment only: a real product would keep accounts in a database.

## Enhancements beyond the original site

| Feature | Details |
|---|---|
| **Top loading bar** | Thin mint-to-blue bar during page changes, written without a library. It only appears if loading takes more than about 120ms, so instant pages don't flicker. |
| **Fade-in on scroll** | One site-wide component; grid cards appear one after another. Only content below the fold is hidden, and only once JavaScript runs, so search engines and no-JS visitors see everything. Turned off for users with "reduce motion" set. |
| **Site search: Ctrl + K** (or `/`) | Searches all pages, platform features, solutions and blog posts, with keyboard navigation. Built on the native `<dialog>` element for focus handling and Esc to close. |
| **Blog reading progress + sharing** | A progress bar fills as you read. Buttons for Copy link, LinkedIn, X, and the phone's own share menu where available. |
| **Count-up numbers** | The About page stats and the review scores count up when they scroll into view. Screen readers hear only the final number. |
| **Back-to-top button** | Appears after you scroll down a screen and a half. |
| **Export CSV** on dashboard tables | Exports the rows currently shown (after search and filters). The file opens correctly in Excel, and cells are protected against spreadsheet formula injection. |
| **Dashboard loading skeleton** | Shimmering placeholders in the same layout as the real page. |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

In production, set `AUTH_SECRET` to a long random string. It signs the cookies; there's a development fallback.

## Project layout

```
src/app/(site)/      marketing pages (shared header + footer)
src/app/(auth)/      login, signup
src/app/dashboard/   dashboard pages
src/components/      UI; enhance/ holds the extra features listed above
src/data/            page content, blog posts, dummy dashboard data, search index
src/lib/token.ts     signed cookie helpers
src/proxy.ts         route guard
```
