# Traveluxe

**Discover More. Travel Beyond.**

A premium, responsive travel agency and vacation-planning frontend template by **PixelCoderStudio at Megamart**. Built with React 19, Vite, TypeScript, Tailwind CSS v4, React Router DOM, Motion, Lucide React, React Context, and Recharts.

## Important Demo Disclosure

This product is a frontend interface template, not a travel booking service. There is **no backend, database, real authentication, email delivery, paid API, payment processor, live hotel availability, ticketing, or actual reservation functionality**. All prices, ratings, reviews, offers, people, hotel names, schedules, and booking interactions are illustrative. Inquiry forms validate in the browser and show a confirmation without sending or storing personal information. Do not use real passwords, payment information, or passport details.

## Quick Start

Requirements: Node.js 20.19+ or 22.12+, npm, and a current browser. Node.js 22 LTS is recommended.

1. Extract the template and open its root directory in a terminal.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite, normally `http://localhost:5173`.

No environment variables, API keys, accounts, database migrations, or services are required.

## Production

Run `npm run build` to produce `dist/`. Run `npm run preview` to preview the production build. Deploy the contents of `dist/`, not the source directory. The supplied Vite setup includes a single-file plugin, so application JavaScript and CSS are inlined in `dist/index.html`; public photography, fonts, icons, and redirect files remain separate assets. Do not open `index.html` directly from the filesystem: use Vite, its preview command, or static hosting.

Run `npx tsc --noEmit` for a complete TypeScript check. `npm run build` is the required Vite production check and does not itself perform type-checking.

## Pages And Routes

The 18 requested page groups are implemented as complete route templates. Dynamic routes use the local content IDs. Extra blog, flight-result, privacy, and credits routes are also included.

| Page Group                             | Route                                  |
| -------------------------------------- | -------------------------------------- |
| 01. Homepage                           | `/`                                    |
| 02. Destination directory              | `/destinations`                        |
| 03. Destination detail                 | `/destinations/:id`                    |
| 04. Tour marketplace                   | `/tours`                               |
| 05. Tour detail                        | `/tours/:id`                           |
| 06. Hotel directory                    | `/hotels`                              |
| 07. Hotel detail & room-selection demo | `/hotels/:id`                          |
| 08. Travel experiences                 | `/experiences`                         |
| 09. Interactive trip planner           | `/planner`                             |
| 10. Travel budget calculator           | `/budget`                              |
| 11. Wishlist                           | `/wishlist`                            |
| 12. Travel guides                      | `/guides`                              |
| 13. Guide detail                       | `/guides/:id`                          |
| 14. About                              | `/about`                               |
| 15. Team & profile dialogs             | `/team`                                |
| 16. Contact & booking inquiry          | `/contact`                             |
| 17. Testimonials & searchable FAQs     | `/testimonials`, `/faq`                |
| 18. Login, registration, profile & 404 | `/account`, `/login`, `/register`, `*` |
| Extra: Journal & article detail        | `/blog`, `/blog/:id`                   |
| Extra: Flight search results demo      | `/flights`                             |
| Extra: Legal & photography credits     | `/legal`, `/credits`                   |

Example dynamic pages: `/destinations/bali`, `/tours/bali-island-of-the-gods`, `/hotels/the-ubud-sanctuary`, and `/guides/the-art-of-slowing-down-in-bali`.

## Project Structure

- `src/App.tsx`: application entry component, route definitions, lazy route imports, and motion policy.
- `src/main.tsx`: React root and global styles.
- `src/index.css`: Tailwind import, design tokens, typography, responsive layouts, themes, and reduced-motion overrides.
- `src/components/`: reusable cards, UI primitives, search, galleries, accordions, filters, forms, and newsletter demo.
- `src/layouts/Layout.tsx`: responsive navbar, mobile navigation, footer, skip link, and toast region.
- `src/pages/`: complete directory, detail, editorial, planning, account, and utility page templates.
- `src/context/TravelContext.tsx`: shared wishlist, saved trips, recent destinations, theme, demo profile, preferences, and notifications.
- `src/data/`: typed, editable local collections and site configuration.
- `src/hooks/`: browser storage and page metadata helpers.
- `src/calculators/travelBudget.ts`: budget defaults, formula, and chart colors.
- `public/images/`: locally hosted hero and selected destination photography.
- `public/icons/`: editable SVG favicon.
- `tests/`: Playwright route, functional, mobile, persistence, and accessibility checks.
- `LICENSE-TEMPLATE.md`: editable license placeholder, not legal advice.

## Brand And Navigation

Edit `src/data/config.ts` for the brand name, tagline, currency, contact placeholders, studio credit, and primary navigation. The shared logo is a text wordmark and Lucide compass in `src/components/ui.tsx`; replace it with your own SVG or image if preferred. The prominent home wordmark and marketing copy are in `src/pages/Home.tsx`. Update remaining editorial brand mentions, metadata in `index.html`, and the favicon when rebranding. Footer groups and social URLs are in `src/layouts/Layout.tsx`.

## Editorial Visual System

The cinematic homepage uses locally bundled Andaman coastline photography, a transparent-to-solid sticky header, an expanding destination gallery, an interactive six-style travel collection, and a manually controlled traveler-story carousel. Collection copy, imagery, and destination filters are editable in `src/data/collections.ts`. Featured tour photography is configured in `src/data/tours.ts`.

`src/styles/enhancements.css` layers the editorial refinements over `src/index.css`, including responsive typography, cinematic image treatments, shared card and form details, the photographic closing CTA, and the progress-ring back-to-top control. Both stylesheets are imported in `src/main.tsx`. The new interactions support keyboard navigation and reduced-motion preferences. All added stock photographs have local copies and original URLs in `public/images/sources.json`.

## Personal Board, Moodboard, And Planning Polish

+The homepage includes a **Traveluxe Travel Board** that combines the latest locally saved itinerary, wishlist thumbnails, recently viewed destinations, and demo preferences. It is read from existing `localStorage` state and changes no data by itself.
+
+An editorial **Travel Moodboard** sits after the interactive collections. Its imagery, captions, and links are editable in `src/components/TravelMoodboard.tsx`.
+
+The trip planner now displays an animated **journey momentum** ring showing how many days contain at least one activity. The budget calculator includes **Curious & light**, **Beautifully balanced**, and **Deeply indulgent** sample presets while preserving full manual editing and reset behavior. Preset calculations remain illustrative USD planning only.
+
+`src/components/RouteProgress.tsx` adds a subtle global scroll-progress line. All new polish styles live in `src/styles/polish.css`, loaded last in `src/main.tsx`, with responsive and reduced-motion fallbacks.
+
+## Discovery And Motion

The destination directory has Grid and Atlas views. `/destinations?view=atlas` opens the interactive map directly. Search, country, region, and travel-style filters update both views. Region filtering zooms the locally drawn map; the reset control returns to a world view. Map pins support keyboard selection, and small screens also provide a destination selector. Add approximate longitude/latitude pairs in `src/data/atlasCoordinates.ts` when adding destinations. `src/data/atlasLand.ts` contains the generated public-domain Natural Earth land outline; provenance is included in `public/atlas/README.md`. No map service, API key, paid tile provider, or geolocation request is involved.

Tour and hotel directories offer persistent Grid/List view preferences. The Quick Look control on their photography opens a keyboard-accessible side drawer with sample prices, local details, wishlist controls, and a link to the full detail page. Drawer content is never a booking confirmation. The tour and room detail inquiry forms now share dates and traveler quantities with their respective selection panels.

`src/styles/discovery.css` provides the atlas, list layouts, quick-look drawers, marketplace photography, and refined booking panels. It is loaded after the other design stylesheets. Display-mode preferences are kept in the `traveluxe-destination-view`, `traveluxe-tour-view`, and `traveluxe-hotel-view` localStorage keys.

The homepage also includes a locally hosted, silent 12-second coastal film. It starts on larger screens only when reduced-motion and data-saving preferences allow it. Visitors can pause or opt into playback using the film control, and it pauses when the document is hidden. Mobile and reduced-motion visitors initially see the existing scenic photograph. Replace `public/video/andaman-film.mp4` and its poster to customize the scene. Source and license information are in `public/video/README.md`. No third-party video player or remote media request is used.

## Destination Editing

Edit the `entries` array in `src/data/destinations.ts`. Each destination row specifies its name, country, region, travel category, image URL, short description, illustrative starting budget, recommended season, three attractions, currency, and language. The mapper creates the URL ID from the name and supplies local sample activities, tips, galleries, and tour counts.

To add a destination, copy a row and customize it. Keep generated IDs unique. Link tours and hotels using that destination ID. You can replace the mapper with fully authored objects matching the exported `Destination` type for more specific content. The collection includes all 24 requested destinations. Sample tour counts are illustrative marketing data, not counts of available inventory.

## Tour Editing

Edit `packages` in `src/data/tours.ts`. A row contains `[name, destinationId, samplePrice, durationDays, categoryIndex]`. Category indexes refer to `tourCategories` in the same file. The predefined collection has 36 packages across all 10 requested categories.

The mapper supplies local itineraries, highlights, gallery images, included/excluded services, group size, tour type, activity difficulty, and demonstration review data. For bespoke journeys, replace these generated sections with individually authored values matching the exported `Tour` type. Changing a package name changes its slug; update inbound links if needed. Directory filters and sorting use the local data immediately.

## Hotel Editing

Edit `src/data/hotels.ts`. The 24 sample hotels are associated with destination array positions. Customize names, property types, nightly prices, star categories, guest capacities, amenities, galleries, and room configurations. The exported `Hotel` type documents the expected structure. Each hotel includes three sample rooms. You may author independent complete objects instead of the sample mapper for production-grade content.

Room selection recalculates an illustrative stay total. Check-in and check-out dates must be at least one night apart to preview a stay. No inventory or reservation is created. Keep the fictional-property and sample-price notices visible unless you are implementing a separately reviewed, real booking platform.

The hotel directory also supports a side-by-side comparison of up to three sample stays. Select the comparison checkbox on each hotel and open **Compare Chosen Stays** to compare location, property style, sample nightly rates, stars, ratings, capacity, room types, and amenities. Selections are temporary React state and are not reservations.

## Experiences, Guides, Team, Reviews, And FAQs

Edit `src/data/experiences.ts`, `guides.ts`, `team.ts`, `testimonials.ts`, and `faqs.ts`. All directory and detail interfaces use these local collections. The guide collection has 18 articles, experiences have 20 entries across 10 categories, and the team has 10 fictional profiles. Team social links are generic platform placeholders; replace them with authorized profiles. Reviews and portraits must never be presented as verified customers or actual employees without appropriate permission.

## Trip Planner

The planner allows multiple destinations, travel dates, automatic day generation from dates, daily destination assignment, activities, custom activities, times, activity notes, day notes, activity reordering, day removal, local saving, saved-trip reopening/deletion, and text-file downloads. Use the up/down buttons to reorder activities with a mouse, touch, or keyboard. The demonstration supports up to 30 itinerary days.

Draft changes are stored locally. **Save My Journey** adds or updates the named trip in the saved collection. A fresh journey starts a new draft and ID. Downloaded plans are personal notes, not travel documents or confirmations. `/planner?destination=bali`, `/planner?destination=bali&activity=below-the-blue`, and `/planner?trip=LOCAL_TRIP_ID` support contextual entry from other pages.

## Travel Calculator Configuration

Edit `defaultBudget`, `budgetColors`, and `calculateBudget()` in `src/calculators/travelBudget.ts`.

- Nights = `max(days - 1, 0)`.
- Accommodation = shared nightly budget multiplied by nights.
- Food = daily per-person food budget multiplied by days and travelers.
- Transport = daily per-person local transport budget multiplied by days and travelers.
- Activities = daily per-person activities budget multiplied by days and travelers.
- Additional expenses = one trip-wide amount.
- Overall total = sum of all five categories.
- Per person = total divided by travelers.
- Per day = total divided by days, for the whole group.

Defaults are two travelers, seven days, six nights, $150/night accommodation, $45/day/person food, $25/day/person transport, $40/day/person activities, and $200 one-off expenses, giving **$2,640 total / $1,320 per person**. Flights, insurance, taxes, and exchange rates are not automatically calculated; include your own estimates in additional expenses. The chart is interactive and has an accessible tabular equivalent.

## Browser Storage And Privacy

Storage keys are prefixed `traveluxe-`. They include `theme`, `wishlist`, `recent`, `trips`, `planner-draft`, `budget`, `preferences`, and `profile`. No passwords, inquiry email addresses, or contact messages are saved. Closing the demo profile removes its display name, not the wishlist or itineraries. Clear site data in browser settings to remove all local state. No data sync, analytics, tracking, payment, authentication, or server storage is implemented. Avoid entering sensitive information in itinerary notes because localStorage is not an encrypted vault.

Preview photographs and variable fonts are bundled locally. Normal browsing and all app features require no external API or third-party resource requests. The original photograph URLs are retained in public/images/sources.json. External social and photography-credit links open their respective providers when followed.

## Theme And Typography

Change `:root` variables and `@theme` values in `src/index.css` for ocean blue, navy, turquoise, coral, ivory, surfaces, text, borders, and aqua backgrounds. Dark-mode overrides use `:root[data-theme='dark']`. The theme toggle persists locally. Inter is used for interface text, Playfair Display for editorial headings. Variable fonts are self-hosted in public/fonts/ with their SIL Open Font License notices. Preserve those notices when redistributing fonts. Styles include mobile, tablet, laptop, desktop, and large-desktop breakpoints.

## Motion And Accessibility

Motion handles the hero image reveal, staged content entrance, scroll reveals, route transitions, modal/lightbox transitions, list insertion/reordering, and buttons. `MotionConfig reducedMotion="user"`, reduced-motion chart settings, and CSS overrides respect operating-system preferences. Interactive fields have labels, modals trap focus and support Escape, galleries support arrow keys, tabs expose selected state, and a skip link and visible focus states support keyboard navigation. Validate accessibility again after editing colors or content.

## Testing

1. Run `npx playwright install chromium` once.
2. On Linux, run `npx playwright install-deps chromium` if browser system libraries are missing.
3. Run `npx playwright test --reporter=line`.
4. Inspect optional screenshots in `artifacts/` and failure traces in `test-results/`.

The suite starts Vite automatically if necessary. It covers all route types, desktop/mobile overflow, wishlist persistence, filters and sorting, itinerary editing and persistence, calculator arithmetic, lightbox/accordion controls, sample room selection, form submission without a POST, guide pagination, FAQ search, theme persistence, and automated accessibility checks. Automated checks supplement, not replace, manual assistive-technology and cross-browser review.

## Vercel Deployment

1. Push the project to your Git repository.
2. Import the repository into Vercel and select the Vite framework preset.
3. Use `npm install` as install command, `npm run build` as build command, and `dist` as output directory.
4. Keep the included `vercel.json` rewrite so React Router URLs load directly.
5. Deploy without environment variables, then verify a direct visit to a dynamic route such as `/destinations/bali`.

## Netlify Deployment

1. Connect the repository or upload the built `dist/` directory.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Keep `public/_redirects`; Vite copies it into `dist/` for SPA route fallback.
4. Deploy without environment variables and verify direct deep links.

Other static hosts need an equivalent catch-all rewrite to `index.html`, while serving `/images/`, `/icons/`, and application assets normally. If deploying under a subdirectory, configure the Vite base path and React Router basename to match your hosting requirements.

## Photography And Third-Party Licenses

All preview photos are downloaded to `public/images/`. Original Pexels and Unsplash source URLs are listed in `public/images/sources.json`. Image references are editable in `src/data/images.ts`, `destinations.ts`, and `team.ts`. To introduce a new stock ID through a helper, also download its file to the corresponding local path, or use a direct URL. The `/credits` page lists featured photographers and provider license links. Stock images are illustrative, not images of the fictional hotels, employees, customers, or service partners described.

Pexels: https://www.pexels.com/license/

Unsplash: https://unsplash.com/license

Inter and Playfair Display use the SIL Open Font License. React, Vite, React Router, Motion, and Recharts retain their open-source licenses; Lucide uses ISC. Before commercial redistribution, check current stock-provider terms, marketplace image rules, and any property/model-release requirements for your particular use. Photography is not included as an exclusive asset license or standalone stock-image product. Replace images as needed for your sales channel.

## Commercial Preparation

Replace placeholder contact information, demo legal text, social links, provider imagery as needed, and `LICENSE-TEMPLATE.md` with your finalized terms. Define your own single-product/extended license, redistribution rules, support, updates, warranty, jurisdiction, and refund conditions. Obtain appropriate legal and photography-license review before sale. Do not represent this template as a real travel agency, live booking service, or verified-review platform without separately implementing and reviewing those services.

**Traveluxe. Designed by PixelCoderStudio at Megamart.**
"# travelex" 
