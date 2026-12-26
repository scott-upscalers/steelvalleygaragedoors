# Steel Valley Garage Door Service LLC

Source: client onboarding document, tab "Website 2", plus the client's artwork and current website.

## Business
- **Name:** Steel Valley Garage Door Service LLC
- **Address:** 1630 Everett Ave., Youngstown, Ohio 44514
- **Phone:** 330-459-6522 (alternative 234-367-9355)
- **Email:** Steelvalleygds@yahoo.com
- **Hours:** 24/7 Emergency Services. Regular working days Monday to Saturday. Sunday: By Special Appointment.
- **Experience:** 30 years
- **Customers:** residential and commercial
- **Service areas:** Akron, Canton, Cleveland, Youngstown, Ohio (60 miles around Akron)
- **Domain:** steelvalleygaragedoors.com
- **Google Business Profile:** see `googleBusinessUrl` in `src/content/business.ts`
- **USP:** "We treat every customer like family and friends. We believe in providing fair, upfront, and honest pricing with reliable garage door services."

## Services
- **Google profile services, shown in this order on `/services`:** the 16 entries of `CORE_SERVICES` in `src/content/services.ts`.
- **Services Offered (client's own list):** Garage Door Sales & Installation; Opener Repair & Replacement; Broken Spring Replacement; Broken Cable Replacement; Remote Controls & Accessories; Damaged Garage Door Repair; Track Replacement & Adjustments; Hinges, Panels, and Other Garage Door Parts Replacement. Those not covered by the 16 are in `MORE_SERVICES`.

## Owner instructions (verbatim)
- "(Rollie) will be our Mascot use him thoroughly in the Website"
- "Add Animations"
- "Make the website Attractive"
- "Add Local Business Schema"
- "Use GMB Link wherever the Business Name is Mentioned"
- "Mention these Services Mentioned (ABOVE) in this order in one of the sections in Services"

## Template, logo and colors
- **Template:** https://upscalers.us/ (design, layout and animations)
- **Logo:** the steel "Steel Valley Garage Doors" name plate from the client's artwork (`_originals/3534.png`), cut out as `public/images/brand/logo.webp`. It matches the "LOGO IDEA" picture in the client document.
- **Pink-ribbon logo:** `_originals/2706.png`, shown once, on the About page.
- **Colors:** red, steel and black from the logo, defined in `src/styles/tokens.css`.

## Confirmed
On 26 December 2026 Faizan confirmed that everything in the "Website 2" document is correct: name, address and ZIP, hours, areas, services, residential and commercial work.

## Before launch
1. The estimate form uses FormSubmit. Its first submission sends an activation email to the client's inbox, which must be confirmed before requests arrive.
2. The artwork also says "Google Approved" and "Monthly Payment Plans Available Upon Approved Credit". Neither is in the document, so neither is on the site.
3. The service text, privacy policy and terms were written for this site; the client should read them.

## Images
All 16 images from Abraham's five emails of 23 December 2026 are in `_originals/` (not in git). The web versions are filed by service in `public/images/` and described in `src/content/photos.ts`.

| Original | Shows | Used for |
| --- | --- | --- |
| 3534 | Rollie and the name plate | Logo, mascot, icons, share picture |
| 2706 | Pink-ribbon logo | About page |
| 3306 | Walnut carriage doors | Custom installation |
| 3670, 3284, 2849 | White carriage and raised-panel doors | Residential installation |
| 2854, 2190 | Black door, and the white one it replaced | Installation, panel repair |
| 1975, 1635, 1327 | Brown, long-panel and detached-garage doors | Door supplier |
| 1328, 3307, 2850 | Springs, tracks, rollers, opener rails | Springs, cables, rollers, tracks, openers, maintenance |
| 1545, 1542 | Genie and LiftMaster logos | Opener pages |

From the client's current website: the four reviews (`src/content/reviews.ts`; stars assume the profile's 5.0 rating) and the truck photo.
