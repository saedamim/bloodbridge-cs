# BloodBridge

**BloodBridge** is a blood donation web app. People who need blood post a request, donors in the same area see it and offer to help, and admins and volunteers keep everything running. Visitors can also search for donors by blood group and location, and anyone can give a small fund to keep the platform going.

- **Live site:** `TODO: add the deployed client URL`
- **Live API:** `TODO: add the deployed server URL`
- **Client repo (this one):** https://github.com/saedamim/bloodbridge-cs
- **Server repo:** https://github.com/saedamim/bloodbridge-server

## Features

**Public**
- Home page with a banner ("Join as a donor" / "Search Donors"), a blood compatibility checker, how-it-works steps, safety tips, contact section and footer
- Register (name, email, avatar upload, blood group, district, upazila, password) and login
- `/donation-requests`: every pending request as a card, with pagination
- `/search`: find donors by blood group, district and upazila. Nothing shows until you press Search. "Download PDF" saves every result (not only the page on screen)

**Donor**
- Dashboard with a welcome message and the three most recent requests
- Create, edit, delete and filter your own requests, with pagination
- Donate to a request through a confirmation modal (pending becomes inprogress), then mark it done or canceled
- Editable profile (email is locked)
- Give a fund through Stripe and see every fund in a table

**Volunteer**
- Everything a donor can do, plus all requests with status filter and status updates
- Dashboard cards: total donors, total funding, total requests
- A chart of donation requests per day, week or month (hover for exact numbers, or switch to a table view)

**Admin**
- Everything a volunteer can do, plus edit and delete any request
- All Users: filter by status, block and unblock, make volunteer, make admin

**AI assistant**
- A floating chatbot on every page answers questions about blood donation and about using BloodBridge. It always shows a "consult a healthcare professional" notice. It runs on the server with the Claude API, so no key reaches the browser

**Behind the scenes**
- Role-based access on both the pages and the API; blocked users cannot create or accept requests
- Private pages are checked on the server, so reloading a dashboard page keeps you signed in
- Responsive layout, a sidebar dashboard, accessible forms, motion that respects "reduce motion"

## Tech stack and npm packages

| Package | Why |
| --- | --- |
| `next`, `react`, `react-dom` | App Router frontend |
| `better-auth`, `@better-auth/mongo-adapter` | Email and password auth, MongoDB storage, JWT for the API |
| `mongodb` | Database driver used by BetterAuth |
| `tailwindcss`, `@tailwindcss/turbopack`, `tw-animate-css` | Styling |
| `shadcn`, `@base-ui/react`, `class-variance-authority`, `cn` | UI components (button, dialog, dropdown menu) |
| `lucide-react` | Icons |
| `motion` | Scroll animations |
| `jspdf`, `jspdf-autotable` | Download donor search results as a PDF |

Avatar upload goes through imgBB. Payments use Stripe Checkout (handled by the server).

## Environment variables

Copy `.env.example` to `.env`. Do not commit `.env`.

| Variable | Meaning |
| --- | --- |
| `BETTER_AUTH_SECRET` | Long random string used to sign sessions and tokens |
| `BETTER_AUTH_URL` | The URL this app runs on (`http://localhost:3000` locally) |
| `MONGODB_URI` | MongoDB Atlas connection string (same database as the server) |
| `IMGBB_API_KEY` | imgBB key for avatar uploads. Used only on the server side of Next.js |
| `NEXT_PUBLIC_API_URL` | URL of the Express server (`http://localhost:5050` locally) |

## Run locally

```bash
npm install
cp .env.example .env   # fill in the values
npm run dev            # http://localhost:3000
npm run lint
npm run build
```

Start the [server](https://github.com/saedamim/bloodbridge-server) too, otherwise requests, search, funding and the dashboard data will not load.

## Create the admin account

Register normally, then in the server repo run `npm run make-admin -- your@email.com`.

## Deploy on Vercel

1. Deploy the server first and note its URL.
2. Import this repo in Vercel and add the environment variables above. Set `BETTER_AUTH_URL` to the final client URL and `NEXT_PUBLIC_API_URL` to the server URL.
3. In the server project set `CLIENT_URL` to the client URL, then redeploy the server.
4. In MongoDB Atlas, allow Vercel to connect (Network Access).
5. Check: register, log in, open a dashboard page and reload it. You should stay signed in.

## Project layout

```
app/            routes: (public) site, dashboard, api/auth, api/upload-avatar
components/     home, layout, auth, dashboard, requests, users, search, funding, ui
lib/            auth client, API helper, locations, formatting, types
hooks/          useApi data hook
auth.ts         BetterAuth configuration
```
