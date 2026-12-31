# Ninaad & Anuja: wedding invitation

A single-page invitation website built with Next.js. It needs no database, no paid services and no environment variables.

Everything guests read, and every optional feature, is controlled by one file: **`src/config/wedding.ts`**.

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The page updates as you edit.

The doors open only once per browser tab. To see them again, open the site in a new tab.

Before publishing, check that everything is in order:

```bash
npm run lint
npm run typecheck
npm run build
```

## 2. Edit the invitation

Open `src/config/wedding.ts`. Change the text between the quotation marks and save.

If you change a date or time, change it everywhere it appears in that file:

- `date`: the words shown on the page, and `muhuratIso` for the countdown (keep the `+05:30`, which means Indian time)
- `events`: the words shown on each card, and `startUtc` / `endUtc` for calendar entries. These are in UTC, which is Indian time minus 5 hours 30 minutes. For example, 7:00 PM IST is `133000Z`
- `copy.hero.dateLine`, `copy.scratch.revealedMessage` and `meta`

## 3. Add the optional extras

Each extra stays hidden until you fill it in.

### WhatsApp RSVP form

Set the number with the country code, digits only, with no `+` or spaces:

```ts
contact: { whatsappNumber: "91XXXXXXXXXX" },
```

### Music

1. Put an MP3 in `public/audio/`, for example `nadaswaram.mp3`. Keep it small (under about 3 MB), and use music you have permission to use.
2. Set its path:

```ts
musicSrc: "/audio/nadaswaram.mp3",
```

It starts when a guest taps **Open Invitation**, and a play/pause button appears in the corner.

### Photos

1. Put the photos in `public/images/`.
2. List each one with its real width and height in pixels:

```ts
couplePhotos: [
  { src: "/images/one.jpg", alt: "Ninaad and Anuja by the sea", width: 1600, height: 1067 },
],
```

### Exact map links

In Google Maps, find the place, choose **Share**, then **Copy link**:

```ts
maps: {
  weddingUrl: "https://maps.app.goo.gl/...",
  haldiUrl: "https://maps.app.goo.gl/...",
},
```

Without `weddingUrl`, Directions opens the temple in Google Maps. Without `haldiUrl`, the Haldi card shows no Directions button.

### Family list and scratch card

Under `features`, set `familyList: true` to show "With Blessings From". Set `scratchCard: false` to show the muhurat without the gold foil.

## 4. Put it on GitHub

Create an empty **private** repository on [GitHub](https://github.com/new), then run these in this folder:

```bash
git init
git add .
git commit -m "Update invitation"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
git push -u origin main
```

If git says there is "nothing to commit", that is fine: carry on with the next line.

Keep `package-lock.json` in the repository, so Vercel installs the same versions.

## 5. Publish it on Vercel

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Choose **Add New**, then **Project**, and import the repository.
3. Leave every setting as it is and choose **Deploy**.

After that, every push to `main` updates the site.

## 6. Add your own domain

1. In the Vercel project, open **Settings**, then **Domains**, and add your domain.
2. Copy the DNS records Vercel shows into your domain provider's settings.
3. In **Settings**, then **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with the full address, for example `https://example.com`.
4. Redeploy, so link previews use the new address.

## Good to know

- **Privacy:** the page contains a home address, so it asks search engines not to list it. Anyone with the link can still open it.
- **WhatsApp previews:** WhatsApp remembers old previews. If you change the names or date after sharing, add something like `?v=2` to the link to get a fresh one.
- **Calendar files:** these are at `/calendar/haldi.ics`, `/calendar/wedding.ics` and `/calendar/reception.ics`.
