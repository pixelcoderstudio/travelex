import { ExternalLink } from "lucide-react";
import { PageIntro } from "../components/ui";
import { photographyCredits } from "../data/images";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Legal({ credits = false }: { credits?: boolean }) {
  usePageMeta(
    credits ? "Photography & Credits" : "Privacy, Terms & Demo Disclosure",
  );
  return (
    <>
      <PageIntro
        eyebrow="A little transparency"
        title={
          credits ? "A world beautifully seen." : "The thoughtful details."
        }
        description={
          credits
            ? "The photographers, open-source tools, and creative resources behind the Traveluxe demonstration."
            : "Clear information about this frontend template, your local browser data, and the limits of the demonstration."
        }
      />
      <section className="section">
        <div className="container legal-content">
          {credits ? (
            <>
              <h2>Photography credits</h2>
              <p>
                Traveluxe uses photographs sourced from Pexels and Unsplash.
                Images illustrate destinations and fictional properties; they do
                not represent partnerships, actual hotel inventory, team
                members, or customer endorsements.
              </p>
              <ul className="credits-list">
                {photographyCredits.map((c) => (
                  <li key={c[0]}>
                    <div>
                      <h3>{c[0]}</h3>
                      <p>{c[1]}</p>
                    </div>
                    <a href={c[2]} target="_blank" rel="noreferrer">
                      View photographer
                      <ExternalLink size={15} />
                    </a>
                  </li>
                ))}
              </ul>
              <h2>Additional destination & portrait photography</h2>
              <p>
                Additional preview photographs are bundled locally in
                public/images/. The complete original source URL manifest is in
                public/images/sources.json. Edit image references in
                src/data/images.ts, src/data/destinations.ts, and
                src/data/team.ts.
              </p>
              <p>
                <a
                  href="https://www.pexels.com/license/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Pexels License
                  <ExternalLink size={14} />
                </a>{" "}
                /{" "}
                <a
                  href="https://unsplash.com/license"
                  target="_blank"
                  rel="noreferrer"
                >
                  Unsplash License
                  <ExternalLink size={14} />
                </a>
              </p>
              <p>
                Photography licenses are independent of the template license.
                Before redistributing a commercial template, review each
                source's current terms, including restrictions on redistributing
                unmodified photography as a standalone product. Replace preview
                images if your marketplace or use case requires additional
                permissions. Images and fonts are bundled locally. Following
                external credit or social links visits third-party websites.
              </p>
              <h2>Cinematic footage & the Traveluxe Atlas</h2>
              <p>
                The silent background film is by Silent Sightseer on Pexels. The
                local optimized clip and its source information are in
                public/video/. Playback is optional, muted, and pausable, with a
                still-image fallback. The world atlas uses public-domain Natural
                Earth land geometry and approximate destination-center
                coordinates. It makes no map API requests and is not a
                navigation service or an actual hotel-location map.
              </p>
              <p>
                <a
                  href="https://www.naturalearthdata.com/about/terms-of-use/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Natural Earth public-domain terms
                  <ExternalLink size={14} />
                </a>
              </p>
              <h2>Open-source tools</h2>
              <p>
                Built with React, Vite, Tailwind CSS, React Router, Motion,
                Lucide, and Recharts. Inter and Playfair Display are distributed
                under the SIL Open Font License through Google Fonts. Their
                respective licenses remain applicable.
              </p>
              <h2>Design & development</h2>
              <p>Traveluxe. Designed by PixelCoderStudio at Megamart.</p>
            </>
          ) : (
            <>
              <div className="legal-placeholder">
                Editable template terms. Replace these placeholders and obtain
                appropriate legal review before launching a real travel
                business.
              </div>
              <h2>1. This is a demonstration</h2>
              <p>
                Traveluxe is a frontend-only travel website template by
                PixelCoderStudio. It has no backend, database, payment
                processor, live availability, or authentication service. Prices,
                properties, offers, tour itineraries, ratings, reviews, author
                identities, team profiles, office details, and booking
                interactions are sample content.
              </p>
              <h2>2. No reservations or payments</h2>
              <p>
                Room selections, search results, inquiries, registration, and
                login screens are interface demonstrations. They do not reserve
                rooms, purchase transport, confirm travel, create real accounts,
                transmit inquiries, send email, or process payments. Do not
                enter real passwords, payment details, passport numbers, or
                sensitive personal information.
              </p>
              <h2>3. Local browser storage</h2>
              <p>
                The site uses localStorage on your device for your wishlist,
                itinerary drafts, saved journeys, theme, sample budget, demo
                display name, recently viewed destinations, and preferences.
                These are not sent to a Traveluxe server, synced across devices,
                or secured as an account. Clearing this site's data in your
                browser deletes them. Download important plans from the trip
                planner before clearing data. Form email addresses and passwords
                are not stored.
              </p>
              <h2>4. Third-party resources</h2>
              <p>
                Preview photography and open-license fonts are served locally
                with this template, not requested from third-party hosts during
                normal browsing. External social and photography credit links
                lead to third-party websites with their own privacy policies. No
                analytics or advertising tracking is installed by this template.
                If the owner replaces local assets with external URLs, those
                providers may receive ordinary network information.
              </p>
              <h2>5. Travel information</h2>
              <p>
                Editorial content and cost calculations are illustrative, not
                official immigration, safety, medical, legal, or financial
                advice. Check relevant government, embassy, health, insurance,
                and provider sources for current information before undertaking
                real travel.
              </p>
              <h2>6. Editable license placeholder</h2>
              <p>
                [LICENSOR NAME] grants [LICENSEE NAME] a [SINGLE-END-PRODUCT /
                EXTENDED] license to customize this template for [PERMITTED
                USE]. Redistribution, resale, sublicensing, end-product limits,
                support scope, updates, warranty, and liability are governed by
                the final marketplace or seller agreement. Replace all bracketed
                terms. This placeholder is not a completed commercial license.
              </p>
              <h2>7. Contact & governing law</h2>
              <p>
                Owner: [YOUR LEGAL BUSINESS NAME]. Contact: [YOUR BUSINESS
                EMAIL]. Address: [YOUR BUSINESS ADDRESS]. Governing law and
                dispute process: [YOUR JURISDICTION AND TERMS]. Last updated:
                [DATE].
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
