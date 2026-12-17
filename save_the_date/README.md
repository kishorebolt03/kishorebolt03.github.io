# Save the Date — Wedding Invitation Website

An interactive, mobile-first wedding website for Abhinavkishore GV &
Niharika SK, themed on their "Passport / Boarding Pass" invitation
(`FinalDraft-ReceptionInvite.pdf`). No build step — host anywhere,
including GitHub Pages.

## What's on the page

- **Opening screen** — monogram, banana-leaf and lamp decorations, a
  tap-to-open envelope (real `<button>`, works with mouse/touch/keyboard)
  and an optional soft chime.
- **Invitation card** — Ganesha, Tamil blessing, names, the couple's
  illustration in an arched frame, and both events (wedding + reception).
- **Message** — the couple's note from the invitation.
- **Countdown** — to the wedding ceremony, plus **Add to Calendar**
  (Google Calendar per event, or one `.ics` containing both).
- **Boarding Passes** — Wedding (25 Feb, Guruvayur) and Reception
  (26 Feb, Coimbatore) styled like the PDF, with the original location QR
  codes and an "Open in Maps" button.
- **Passport to Marriage** — bride / groom profiles (education, work,
  parents), fun fact, favourite destination, the Coimbatore stamp and the
  machine-readable strip.
- **Families** — the invitation line in English and Tamil.
- **Footer** — "Next stop: Happily, Ever After", "With love, Both
  Families" and a **Share** button (native share sheet on phones,
  WhatsApp link elsewhere).
- Dark mode + "Grand" palette toggles (top-right), scroll reveal,
  reduced-motion support, skip link and 44px tap targets.

## Structure

```
save_the_date/
├── index.html        # markup + SEO/social meta tags
├── styles.css        # all styling (themes, passes, passport, responsive)
├── script.js         # CONFIG object + all interactivity
└── assets/
    ├── couple.webp          # hero illustration (cut-out, from the PDF)
    ├── ganesha.webp, krishna.webp, garland.webp, leaves.webp,
    │   kerala-couple.webp, walking-couple.webp   # decorative art from the PDF
    ├── monogram.png         # A&N monogram (tinted per theme via CSS mask)
    ├── stamp.png            # Coimbatore passport stamp
    ├── qr-wedding.png, qr-reception.png   # location QR codes from the PDF
    ├── og-image.png         # 1200x630 social share preview
    └── *.svg                # older placeholders / previous og image (unused)
```

> **File names matter.** The hero photo previously didn't show because the
> file was committed as `" placeholder-couple.png"` (with a leading space),
> while the code asked for `placeholder-couple.png`. Avoid spaces in asset
> names.

## Editing your content

Names, dates, venues, the message, map links and the photo live in the
`CONFIG` object at the top of **`script.js`**:

```js
weddingDateISO:   "2027-02-25T10:30:00+05:30",  // ceremony start (countdown target)
receptionDateISO: "2027-02-26T18:30:00+05:30",
ceremonyVenue / ceremonyCity / ceremonyCountry / ceremonyMapUrl
receptionVenue / receptionCity / receptionCountry / receptionMapUrl
ceremonyDurationHours, receptionDurationHours   // calendar event length
```

Displayed times and dates (card, boarding passes, calendar) are derived
from the two ISO values, in India time, so they can't drift apart. Keep
the `+05:30` offset.

Things that are **plain HTML** (edit in `index.html`): bride/groom
profiles, fun fact, favourite destination, Tamil text, boarding-pass
flight/class/seat, and the `<head>` SEO tags (`<title>`, description,
`og:*`, `twitter:*`, `canonical`) — social apps don't run JavaScript.

## Colors & type

Colors are CSS custom properties at the top of `styles.css`. `--pass-head`
is the passport/boarding-pass maroon. Fonts: Playfair Display (names),
Cormorant Garamond (body), Jost (labels), Pinyon Script and Caveat
(handwriting), Noto Serif Tamil (Tamil text).

## Preview locally

```bash
cd save_the_date
python3 -m http.server 8000
```

Open `http://localhost:8000` (the monogram uses a CSS mask, which needs
`http://`, not `file://`).

## Host on GitHub Pages

This folder is inside the `kishorebolt03.github.io` user-site repo:

```bash
git add save_the_date
git commit -m "Update save the date site"
git push origin master
```

Live at `https://kishorebolt03.github.io/save_the_date/`.
