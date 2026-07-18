# David Obalana Fagade — Portfolio

A static portfolio site for an offensive security engineer / systems security specialist, built with vanilla HTML, CSS, and JavaScript. Features a dark terminal/hex-editor aesthetic with teal accents, a fixed background image, smooth scroll animations, and a responsive mobile-first design.

```
portfolio/
├── index.html              # page structure and content
├── style.css               # design system, layout, typography, animations
├── main.js                 # mobile nav, terminal typing effect, scroll reveal
├── README.md               # this file
└── assets/
    ├── profile-photo.jpg   # round headshot — About section
    ├── profile-avatar.jpg  # square avatar — Contact section
    └── bg-intro-tall.jpg   # fixed background image (entire site)
```

**No build step, no dependencies.** Open `index.html` in any modern browser and it just works.

---

## Features

### Sections (top to bottom)

1. **Hero** — Terminal window with typing effect, tagline, CTA buttons, and LinkedIn/GitHub links
2. **About** — Round profile photo, intro copy, and background
3. **Expertise** — Cards highlighting core competencies (Offensive Security, Systems Security, Secure Software Engineering, Infrastructure & Cloud)
4. **Projects** — Project showcase cards
5. **Stack** — Technical skills grouped by category and certifications
6. **Contact** — Avatar, bio, social links, and contact form with honeypot spam protection

### Design System

- **Palette**: Deep slate/near-black (`--bg-base: #0A0D12`) with cyber teal accent (`--accent: #4DD8C4`)
  - All colors defined as CSS custom properties at the top of `style.css`
- **Typography**: 
  - Space Grotesk (headings)
  - Inter (body text)
  - JetBrains Mono (terminal, labels, monospace elements)
- **Background**: Single fixed image (`bg-intro-tall.jpg`) dimmed with a CSS gradient, stays in place as user scrolls
- **Motion**: Scroll-triggered fade-in animations via `IntersectionObserver` (.reveal class), respects `prefers-reduced-motion`
- **Grid**: Subtle overlay grid texture for visual polish

### JavaScript (`main.js`)

- **Mobile nav toggle** — Hamburger menu for responsive design
- **Terminal typing effect** — Animated command + output in hero section
- **Scroll reveal** — Fade-in elements as they enter the viewport
- **Contact form** — Client-side form submission with honeypot field (ready to connect to a backend API)
- **Accessibility** — Keyboard navigation, ARIA labels, focus management

---

## Getting Started

1. **View locally** — Double-click `index.html` or serve with any HTTP server
2. **Customize** — Edit content in `index.html`, adjust styles in `style.css`
3. **Add your images** — Replace the images in `assets/` with your own
4. **Update social links** — Edit LinkedIn/GitHub URLs in the hero section
5. **Deploy** — Upload all files to any static hosting (GitHub Pages, Netlify, Vercel, etc.)

### Contact Form Setup (Optional)

The contact form currently logs submissions but doesn't send anywhere. To fully enable it:

1. Set up a backend API (Node/Express, Supabase, Formspree, etc.)
2. Update `CONTACT_API_URL` in `main.js` to point to your endpoint
3. Backend should accept POST requests with `{ name, email, message }` and return success/error responses

For now, the form gracefully handles the missing endpoint and shows a friendly message.

---

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires:
- CSS Grid & Flexbox
- CSS Custom Properties
- `IntersectionObserver` API
- Fetch API (for contact form)

---

## Local development

**Frontend** — no build step:
```
python3 -m http.server 8000
```
then visit `http://localhost:8000`. (Opening `index.html` directly via
`file://` also mostly works, but a local server avoids edge cases with
relative asset paths.)

**Backend**:
```
cd server
npm install
cp .env.example .env      # fill in your own values
npm run migrate           # creates the contact_submissions table
npm run dev
```
API runs at `http://localhost:3000`. Point the frontend at it locally by
temporarily setting `CONTACT_API_URL` in `main.js` to
`http://localhost:3000/api/contact`.

---

## Deployment

The frontend and backend need different hosting and deploy independently.

**Frontend → GitHub Pages** (or any static host):
1. Push this repo to GitHub.
2. Repo → **Settings → Pages** → Source: **Deploy from a branch** → `main`,
   `/ (root)` → Save.
3. Live at `https://<your-username>.github.io/<repo-name>/` shortly after.

**Backend → Render or Railway** (needs a real Node process + Postgres —
GitHub Pages can't run this):
1. Push `server/` to its own GitHub repo.
2. Create a Postgres database on your host, set `DATABASE_URL`.
3. Set `ALLOWED_ORIGINS` to your GitHub Pages URL.
4. Set `ADMIN_API_KEY` to a long random string.
5. Deploy, then run `npm run migrate` once against the hosted database.
6. Back in the frontend, set `main.js`'s `CONTACT_API_URL` to your deployed
   `/api/contact` URL, and redeploy the frontend.

Full step-by-step and all env vars: `server/README.md`.

*(Vercel is also viable — it can host the static frontend directly, and its
Express support is now zero-config enough to host the API too if you want
everything on one platform. That path needs a bit of restructuring
(static assets move into `server/public/`, Postgres needs a
serverless-friendly provider like Neon) that hasn't been built here yet —
ask if you want to go that route.)*

---

## Environment variables (backend)

See `server/.env.example` for the full annotated list (including two ready
setups for email — Gmail App Password and Resend). Summary:

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | yes | Postgres connection string |
| `PORT` | no | defaults to 3000 |
| `ALLOWED_ORIGINS` | yes | comma-separated CORS allowlist |
| `ADMIN_API_KEY` | yes | required header value to list submissions |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` / `SMTP_USER` / `SMTP_PASS` | no | enables email — omit to skip sending entirely |
| `FROM_EMAIL` / `FROM_NAME` | no | sender identity on outgoing email |
| `ADMIN_NOTIFICATION_EMAIL` | no | where new-message notifications go |

---

## Placeholders still to fill in

Everything below is a stand-in value — the site works as-is, but these
should be replaced before treating it as live/final:

**`index.html`**
- `<head>`: four `YOUR-USERNAME.github.io/YOUR-REPO` references in the
  Open Graph/Twitter meta tags (link previews on WhatsApp/Facebook/
  LinkedIn/Twitter need the real, absolute deployed URL here)
- Contact section: `your.email@example.com`, plus
  `linkedin.com/in/YOUR-HANDLE` and `github.com/YOUR-HANDLE`
  *(note: the Hero section's social links are already filled in with the
  real handles — only Contact's were left as placeholders)*
- Three project repo links: `github.com/YOUR-HANDLE/secure-portfolio-platform`,
  `.../offensive-security-lab`, `.../security-research-notes`

**`main.js`**
- `CONTACT_API_URL` — currently `https://your-api-domain.com/api/contact`,
  needs your deployed backend's real URL

**`server/.env`** (create from `.env.example`, never commit this file)
- All variables in the table above

---

## Known quirks

- `background-attachment: fixed` has historically been a rough edge on some
  mobile browsers (janky repaint during scroll on older iOS Safari
  especially). Modern mobile browsers handle it fine in testing here, but
  if you notice scroll jank on a specific device, that's the first thing to
  look at — the fallback is switching that one property to `scroll` for
  small viewports via a media query.
