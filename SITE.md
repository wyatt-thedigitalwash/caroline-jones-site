# Caroline Jones -- Site Memory

## Project Overview
- Artist: Caroline Jones
- Site: carolinejones.com
- Type: Single-page site with anchor nav
- Framework: Next.js, TypeScript, Tailwind, App Router, src/ directory
- Deployed to: Vercel

---

## Brand Colors
- Background (Cream): #DDE2CD
- Primary text / foreground (Brown): #5D3635
- Use cream as the default page background. Use brown for all text, borders, and UI elements unless a section inverts (brown background, cream text).

---

## Typography
- Headlines / subheads: Professor (Adobe Fonts, loaded via Typekit)
- Body copy: Benguiat Pro ITC (Adobe Fonts, loaded via Typekit)
- Loaded via Adobe Typekit stylesheet: https://use.typekit.net/acl6kai.css
- Headline font: use for all h1, h2, h3 and section titles
- Body font: use for all paragraph copy, labels, nav links, form fields

---

## Logo
- Cursive script wordmark, two versions:
  - Dark on light: public/logos/CarolineJones_LogoBlack.png
  - Light on dark: public/logos/CarolineJones_LogoWhite.png
- Use LogoWhite on cream backgrounds, LogoBlack on brown backgrounds (inverted from what you might expect -- the "Black" logo is dark brown, reads on cream)
- Never add a background behind the logo
- Minimum width: 375px equivalent in display, scale proportionally
- Do not stretch or alter aspect ratio

---

## Visual Direction
- Reference points: early-70s country album artwork, Gram Parsons era; vintage editorial photography from Rolling Stone circa 1972; the warmth and earthiness of a Dolly Parton or Emmylou Harris gatefold
- Warm, sun-drenched, slightly faded -- not slick or modern
- Fringe, sky, open air -- the album art sets the visual tone
- Typography should feel hand-crafted and editorial, not techy or geometric
- No gradients, no drop shadows, no pill buttons, no icon grids
- Buttons: simple text with a thin border in brown, or plain text links with an underline treatment
- Spacing: generous, unhurried -- this site should breathe

---

## Page Structure (Single Page, Anchor Nav)
Sections in order:
1. Hero -- "Your Wife Is Dead" key art, "Out Now | Listen Now," Listen Now CTA
2. Music -- album listing with covers and Listen Now links
3. Videos -- 4 YouTube embeds
4. Shop -- merch visual and external link
5. About -- bio and artist photo
6. Footer -- logo, socials, and the Laylo subscribe form (carries the #subscribe anchor)

Nav items: Music | Videos | Shop | About | Subscribe
(No Tour section -- no current dates)

---

## Key Links
- Good Omen (album): https://carolinejones.ffm.to/goodomenalbum
- You're It For Me Honey (album): https://carolinejones.ffm.to/youreitformehoney
- Merch shop: https://www.richardsandsouthern.com/collections/caroline-jones
- Facebook: https://www.facebook.com/carolinejonesmusic
- Instagram: https://www.instagram.com/carolinejones
- TikTok: https://www.tiktok.com/@carolinejonesmusic
- YouTube: https://www.youtube.com/channel/UCB8e-AfK22U3VvLlwBqqXKA
- X: https://x.com/carolinejones

---

## Music Videos (YouTube)
- https://youtu.be/RqUYw2_Hjco
- https://youtu.be/gb3bbkFsYSI
- https://youtu.be/IyPD6AnWlRg
- https://youtu.be/pkCzUqWKK5o

---

## Albums
1. Good Omen -- cover: public/covers/CarolineJones_GoodOmen_CoverA... (find exact filename in public/covers/)
2. You're It For Me Honey -- cover: public/covers/CarolineJones_YoureItForMeHoney... (find exact filename in public/covers/)

---

## Bio (Edited, Final)
Lauded by Rolling Stone as "an ambitious, entrepreneurial guitar heroine primed to bring back the pop-country glory of the Nineties," Caroline Jones is a singer-songwriter and multi-instrumentalist whose musicianship and commanding stage presence has led her to becoming a full-time band member of Zac Brown Band and to building out an impressive solo career. Her album Good Omen, her first release with Nashville Harbor Records & Entertainment, marks the most personal and emotionally resonant chapter of her career to-date. Co-produced alongside Julian Raymond and Ric Wake, the album reflects a profound shift in perspective, embracing vulnerability, growth, and creative clarity, drawing directly from Jones' evolution as a songwriter and her experience on the road. Caroline's earlier releases include Homesite (2023), featuring guest appearances from Zac Brown Band and Vince Gill, and Antipodes (2021), which debuted at No. 4 on the iTunes Country Chart and spawned her first Top 30 Country radio hit, "Come In (But Don't Make Yourself Comfortable)." Alongside her solo work, Jones has collaborated with and toured alongside artists including Jimmy Buffett, Kenny Chesney, the Eagles, Carrie Underwood, Faith Hill, Tim McGraw, and Trisha Yearwood, among others, building a career defined by growth, craft, and artistic conviction.

---

## Subscribe Form Fields
- Email (required, full width)
- Phone (required for United States / Canada, inert elsewhere)
- Country (dropdown, United States first and default)

Three fields only. Verified against the live Laylo API: `subscribeToUser` accepts
exactly four arguments and nothing else --

| Argument | Type | Notes |
|---|---|---|
| `email` | String | the durable identifier |
| `phoneNumber` | String | E.164, drives the SMS opt-in text |
| `userId` | ID | which Laylo account to subscribe to; inferred from the API key |
| `productId` | ID | optional, ties a signup to a specific drop/release |

There is NO Laylo field for first/last name, zip, country, birthday, tags or
custom data, so any such input would be discarded on every submission. Name and
Zip Code were removed for exactly that reason. Country is kept because it is
functional rather than stored: it decides whether the fan is SMS-eligible and
therefore whether the phone is required and forwarded at all.

If geographic data on fans is ever wanted, the fix is adding a real store (an
ESP), not re-adding fields that go nowhere.

---

## Assets In Public Directory
- public/logos/ -- CarolineJones_LogoBlack.png, CarolineJones_LogoWhite.png
- public/covers/ -- Good Omen cover, You're It For Me Honey cover
- public/banners/ -- CarolineJones_GoodOmenOutNow (two variants)
- public/merch/ -- GoodOmens_MerchVisual.webp
- public/backgrounds/ -- (contents unknown, check directory)

---

## Placeholder Log
- Font swap complete: Professor and Benguiat Pro ITC loaded via Adobe Typekit.
- Subscribe form: fully wired to Laylo (email + phone). Requires LAYLO_API_KEY in env.
  Trimmed to 3 fields after confirming Laylo's accepted arguments (see above).
  Lives in src/components/SubscribeForm.tsx, rendered by the Footer. Logic in
  src/lib/laylo.ts + src/lib/subscribe-validation.ts, route at /api/subscribe.
  Ported from the canonical UNIVERSAL-SUBSCRIBE-PROMPT buildout (Hunter Flynn),
  adapted because Laylo is the ONLY store here and therefore decides the
  user-facing response instead of being best-effort.
- The unused src/components/sections/Subscribe.tsx placeholder was deleted; it
  faked a success state and was never rendered.

---

## Anti-Patterns (Do Not Use)
- No gradients
- No drop shadows
- No pill-shaped buttons
- No icon grids or feature card layouts
- No blue, teal, or generic "professional" colors outside the approved palette
- No stock photography
- No centered hero with feature grid below
- No bold section headers like "Our Music" or "About Us"
