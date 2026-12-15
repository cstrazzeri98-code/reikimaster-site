# reikimaster.ca — static site for Cloudflare Pages

This is the full reikimaster.ca website (Sharon Campbell, Reiki Master) as plain
HTML, CSS, JavaScript and images, with no WordPress, PHP or database. Cloudflare
Pages hosts it for free.

It was made from the live WordPress site on 2026-12-14. Every page, image, font
and style is the same as before. Only the parts that needed WordPress plugins were
replaced (see "What changed").

## Folder layout

```
public/                  ← everything Cloudflare serves (the "build output directory")
  index.html             ← home page; every other page is <page-name>/index.html
  wp-content/, wp-includes/   ← images, fonts, styles and scripts (old paths kept,
                                so existing Google image results and links still work)
  assets/site/
    booking-links.js     ← which Calendly link each "Book Now" button opens  ✏️
    site.js              ← contact/newsletter form, booking buttons, site search  ✏️ (form key)
    site.css             ← styles for the parts above
  search/                ← site search page (uses search-index.json)
  404.html               ← "page not found" page
  _redirects             ← sends old WordPress addresses (/cart/, /checkout/, feeds…) to the right page
  _headers               ← caching and security headers
  sitemap.xml, robots.txt
```

## Put it on Cloudflare (one-time)

1. Log in at https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**, and pick this GitHub repository.
2. Build settings:
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: **`public`**
3. **Save and Deploy**. Within about a minute the site is live at `https://<project>.pages.dev`.
   Check it there before you move the domain.
4. Connect the domain: project → **Custom domains** → **Set up a custom domain** →
   `reikimaster.ca`, then again for `www.reikimaster.ca`.
   - If the domain's DNS is not on Cloudflare yet, Cloudflare asks you to add the site
     and change the nameservers at the domain registrar.
   - ⚠️ **Email:** before you change nameservers, make sure the DNS records Cloudflare
     imports include the domain's **MX** and **TXT (SPF/DKIM)** records, so
     sharon@reikimaster.ca keeps working. Compare them with the current DNS before you
     switch.

From then on, every change pushed to the `main` branch goes live automatically.

## Finish setup (two things only Sharon can do)

### 1. Contact form key (Web3Forms, free)
The Contact page form and the newsletter box on blog posts send email through
https://web3forms.com.

1. Go to https://web3forms.com, enter **sharon@reikimaster.ca**, and get the access key
   from the email.
2. In `public/assets/site/site.js`, set `WEB3FORMS_ACCESS_KEY` to that key.

✅ Done 2026-12-15: the key from Sharon's Web3Forms "Contact me" form is in place.

### 2. Calendly events for each service
"Book Now" on each `/book-service/...` page opens Calendly in a pop-up. Reiki
Healing and Distance Reiki (single sessions and 4/8/12 bundles) already have
Calendly events and open them directly. The other services (Chakra Balancing,
Mental Emotional Clearing, Equine Reiki, Integrated Sessions, Reiki Packages 1–4)
open Sharon's main Calendly page until they get their own event.

To add one: in Calendly, create the event type, turn on **Collect payments**
(Stripe or PayPal) and set the price, then copy the event link into
`public/assets/site/booking-links.js` next to the page's name.

## What changed from the WordPress site

| WordPress feature | Now |
|---|---|
| WooCommerce Bookings (date picker + deposit/full payment) on 28 service pages | "Book Now" opens Calendly (time + payment) |
| Cart, Checkout, My Account | Removed. Old addresses redirect to Reiki Packages / Contact |
| Shop "Sort by" dropdown | Removed (needs a server). Products are listed in the same order |
| Elementor contact & newsletter forms (+ reCAPTCHA) | Same forms, sent through Web3Forms, with a hidden spam trap |
| WordPress search (`/?s=`) | `/search/?s=` searches every page in the browser |
| Yoast sitemaps | One `sitemap.xml` (old sitemap addresses redirect to it) |
| WordPress internals (wp-json, xmlrpc, feeds, admin) | Removed |

Kept as before: Google Ads tag (AW-766392117), Calendly discovery-call links, the
gift-certificate email link, and all text, images and links.

Policy pages: the old Termly cookie banner and policy embeds stopped working (Termly
returns "410 Gone" for this site), so they were removed on 2026-12-15. The Privacy
Policy, Terms, Cookie Policy and Do Not Sell pages (`/privacy-policy/`, `/terms/`,
`/cookie-policy/`, `/do-not-sell/`) are now plain HTML inside each page's
`<div class="static-policy">`. Update them there if a service is added or removed
(for example a new analytics tool).

## Editing content

Each page is a normal HTML file, e.g. `public/about/index.html`. Open it in any
editor (or on GitHub with the ✏️ button), change the text, and commit. Cloudflare
publishes it within about a minute. After you add or change pages, update
`sitemap.xml`. To include a new page in site search, add an entry to
`search-index.json`.

## Things carried over from the live site worth a look

- The **About** page's top bar shows an old address (*3 Helendale Ave, Toronto, ON,
  M4R 0A4*); every other page shows *30 Tretti Way, North York*.
- The footer still says "Web Design by Pixibiz".
- Some service pages look like old versions (`/book-service/one-hour-reiki-session-old/`,
  `/book-service/reiki-package-1/` to `-4/`). They are kept because they were public on
  WordPress; delete their folders if they are no longer wanted.
