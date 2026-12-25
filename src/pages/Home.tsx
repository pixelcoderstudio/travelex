import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowRight, Compass, Map, TentTree } from "lucide-react";
import { destinations } from "../data/destinations";
import { tours } from "../data/tours";
import { hotels } from "../data/hotels";
import { experiences, type Experience } from "../data/experiences";
import { guides } from "../data/guides";
import { images } from "../data/images";
import { siteConfig } from "../data/config";
import {
  BlogCard,
  ExperienceCard,
  HotelCard,
  TourCard,
} from "../components/Cards";
import { LinkButton, Reveal, SectionHeading, TextLink } from "../components/ui";
import { Newsletter } from "../components/Forms";
import TravelSearch from "../components/TravelSearch";
import { ExperienceDialog } from "./Experiences";
import { usePageMeta } from "../hooks/usePageMeta";
import DestinationShowcase from "../components/DestinationShowcase";
import TravelCollections from "../components/TravelCollections";
import TravelerStories from "../components/TravelerStories";
import TravelBoard from "../components/TravelBoard";
import TravelMoodboard from "../components/TravelMoodboard";
import { useCinematicFilm } from "../components/CinematicFilm";

const journeyData = [
  { year: "2020", journeys: 180 },
  { year: "2021", journeys: 320 },
  { year: "2022", journeys: 650 },
  { year: "2023", journeys: 980 },
  { year: "2024", journeys: 1420 },
  { year: "2025", journeys: 1980 },
  { year: "2026", journeys: 2600 },
];

export function FinalCTA() {
  return (
    <section className="final-cta">
      <img
        className="final-cta-image"
        src={images.santoriniSunset}
        alt="Golden evening light over Santorini's whitewashed village and the Aegean Sea"
        loading="lazy"
      />
      <div className="final-cta-shade" />
      <div className="container">
        <Reveal>
          <p className="eyebrow">There is a whole world out there</p>
          <h2>
            Where will your story
            <br />
            <em>go next?</em>
          </h2>
          <p>A little curiosity is all you need. We'll help with the rest.</p>
          <LinkButton to="/planner" variant="white">
            Let's Plan Something Extraordinary
            <ArrowRight size={18} />
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  usePageMeta(
    "Discover More. Travel Beyond.",
    "Explore extraordinary destinations, beautiful hotels, and thoughtfully curated journeys with Traveluxe. Plan your next adventure with our frontend travel demo.",
  );
  const reducedMotion = useReducedMotion();
  const film = useCinematicFilm();
  const [experience, setExperience] = useState<Experience | null>(null);
  const closeExperience = useCallback(() => setExperience(null), []);
  return (
    <div className="home-page">
      <section className="home-hero">
        <motion.img
          className="home-hero-image"
          src={images.cinematic}
          alt="A traditional longtail boat on turquoise Andaman waters, framed by the lush limestone cliffs of Thailand"
          initial={reducedMotion ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
          fetchPriority="high"
        />
        {film.media}
        <div className="home-hero-overlay" />
        <div className="container hero-content">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="hero-eyebrow">
              <span />
              Extraordinary places. Thoughtfully explored.
            </p>
            <p className="hero-brand">
              {siteConfig.name}
              <span>.</span>
            </p>
            <h1>
              <span>Discover More.</span> <em>Travel Beyond.</em>
            </h1>
            <p className="hero-description">
              Explore extraordinary destinations, unforgettable experiences
              <br className="desktop-break" /> and thoughtfully designed
              journeys around the world.
            </p>
            <div className="hero-buttons">
              <LinkButton to="/destinations" variant="white">
                Explore Destinations
                <ArrowRight size={17} />
              </LinkButton>
              <LinkButton to="/planner" variant="glass">
                Plan Your Journey
                <Compass size={17} />
              </LinkButton>
              {film.control}
            </div>
          </motion.div>
        </div>
      </section>

      <TravelSearch />
      <TravelBoard />

      <section className="section popular-section">
        <div className="container">
          <SectionHeading
            eyebrow="Find your somewhere"
            title={
              <>
                A world of <em>extraordinary.</em>
              </>
            }
            description="Some places don't just take your breath away. They become a part of you."
            action={
              <TextLink to="/destinations">Explore all destinations</TextLink>
            }
          />
          <DestinationShowcase items={destinations.slice(0, 4)} />
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <SectionHeading
            eyebrow="Thoughtfully curated, beautifully yours"
            title={
              <>
                Not just trips. <em>Great stories.</em>
              </>
            }
            description="Our favorite journeys, designed for the way you love to travel."
            action={<TextLink to="/tours">View all journeys</TextLink>}
          />
          <div className="three-grid">
            {tours.slice(0, 3).map((t) => (
              <TourCard tour={t} key={t.id} />
            ))}
          </div>
          <p className="section-footnote">
            All tour prices and ratings are illustrative sample data.
          </p>
        </div>
      </section>

      <section className="offer-section">
        <img
          src={images.sunset}
          alt="Palm-fringed resort pool at sunset"
          loading="lazy"
        />
        <div className="offer-overlay" />
        <div className="container">
          <Reveal className="offer-content">
            <p className="eyebrow">A little more to look forward to</p>
            <h2>
              Longer sunsets.
              <br />
              <em>Lovelier escapes.</em>
            </h2>
            <p>
              Discover our island collection with sample savings of up to 20%.
            </p>
            <LinkButton to="/tours?category=Beach+Holidays" variant="white">
              Discover the Island Collection
              <ArrowRight size={17} />
            </LinkButton>
            <small>
              Illustrative offer only. No real promotion or booking.
            </small>
          </Reveal>
        </div>
      </section>

      <TravelCollections />
      <TravelMoodboard />

      <section className="why-section">
        <div className="container why-layout">
          <Reveal className="why-image">
            <img
              src={images.bali}
              alt="Lush Balinese landscape and traditional temple architecture"
              loading="lazy"
            />
          </Reveal>
          <Reveal className="why-copy">
            <p className="eyebrow">The Traveluxe difference</p>
            <h2>
              Great journeys begin
              <br />
              with <em>the little things.</em>
            </h2>
            <p className="section-description">
              We believe travel should feel personal. Less ordinary, more
              meaningful, and entirely you.
            </p>
            <div className="why-point">
              <span className="why-point-number">01</span>
              <div>
                <h3>Curated with care</h3>
                <p>
                  Extraordinary places, beautiful stays, and experiences worth
                  going a little further for.
                </p>
              </div>
            </div>
            <div className="why-point">
              <span className="why-point-number">02</span>
              <div>
                <h3>Local hearts. Global perspective.</h3>
                <p>Discover a place through the people who know it best.</p>
              </div>
            </div>
            <div className="why-point">
              <span className="why-point-number">03</span>
              <div>
                <h3>Your journey, thoughtfully supported</h3>
                <p>
                  A clear plan, helpful details, and room for a little
                  spontaneity.
                </p>
              </div>
            </div>
            <TextLink to="/about">Get to know Traveluxe</TextLink>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Places you'll wish you could stay"
            title={
              <>
                Check in. <em>Switch off.</em>
              </>
            }
            description="Intimate hideaways and extraordinary hotels, handpicked for a stay that stays with you."
            action={<TextLink to="/hotels">Find your perfect stay</TextLink>}
          />
          <div className="three-grid">
            {hotels.slice(0, 3).map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
          <p className="section-footnote">
            Fictional properties. Sample nightly prices. No live availability.
          </p>
        </div>
      </section>

      <section className="section experience-home">
        <div className="container">
          <SectionHeading
            eyebrow="Go beyond the guidebook"
            title={
              <>
                More feeling. <em>Less following.</em>
              </>
            }
            description="Small moments. Big perspectives. This is what you came for."
            action={<TextLink to="/experiences">Explore experiences</TextLink>}
          />
          <div className="three-grid">
            {experiences.slice(0, 3).map((e) => (
              <ExperienceCard
                key={e.id}
                experience={e}
                onDetails={setExperience}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section statistics-section">
        <div className="container stats-layout">
          <div>
            <p className="eyebrow">An ever-growing sense of wonder</p>
            <h2>
              The world,
              <br />
              <em>a little closer.</em>
            </h2>
            <p>
              Our sample story in numbers. More places, more connections, more
              reasons to keep exploring.
            </p>
            <div className="stats-numbers">
              <div>
                <strong>24</strong>
                <span>dream destinations</span>
              </div>
              <div>
                <strong>36</strong>
                <span>curated sample journeys</span>
              </div>
            </div>
          </div>
          <div
            className="travel-chart"
            role="group"
            aria-label="Illustrative journey growth from 180 in 2020 to 2,600 in 2026"
          >
            <p>
              Our journey so far <span>Illustrative data</span>
            </p>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart
                data={journeyData}
                margin={{ top: 20, right: 20, bottom: 0, left: -20 }}
              >
                <defs>
                  <linearGradient
                    id="journeys-fill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#3AAFA9" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#3AAFA9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                />
                <XAxis
                  dataKey="year"
                  axisLine={false}
                  tickLine={false}
                  fontSize={11}
                  stroke="var(--muted)"
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  fontSize={11}
                  stroke="var(--muted)"
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                  }}
                />
                <Area
                  dataKey="journeys"
                  name="Sample journeys"
                  type="monotone"
                  stroke="#3AAFA9"
                  strokeWidth={2.5}
                  fill="url(#journeys-fill)"
                  isAnimationActive={!reducedMotion}
                />
              </AreaChart>
            </ResponsiveContainer>
            <Link className="atlas-entry-link" to="/destinations?view=atlas">
              <Compass size={18} />
              <span>
                Curiosity has a new compass.
                <strong>Explore the Traveluxe Atlas</strong>
              </span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section how-section">
        <div className="container">
          <SectionHeading
            eyebrow="From a daydream to a journey"
            title={
              <>
                A little dreaming. <em>A beautiful plan.</em>
              </>
            }
            centered
          />
          <div className="how-grid">
            {[
              {
                n: "01",
                icon: Compass,
                title: "Find your inspiration",
                text: "A place, a feeling, a little curiosity. Explore what speaks to you.",
              },
              {
                n: "02",
                icon: Map,
                title: "Make it your own",
                text: "Build a day-by-day itinerary and bring your travel ideas together.",
              },
              {
                n: "03",
                icon: TentTree,
                title: "Let the journey unfold",
                text: "Send a demo inquiry and imagine the extraordinary possibilities.",
              },
            ].map((s) => (
              <Reveal key={s.n}>
                <span className="step-number">{s.n}</span>
                <s.icon size={30} strokeWidth={1.2} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="centered-action">
            <LinkButton to="/planner" variant="outline">
              Start Planning
              <ArrowRight size={17} />
            </LinkButton>
          </div>
        </div>
      </section>

      <TravelerStories />

      <section className="section featured-guide-section">
        <div className="container">
          <div className="featured-guide">
            <Link
              to={`/guides/${guides[2].id}`}
              className="featured-guide-image"
            >
              <img
                src={images.kyoto}
                alt="A Japanese temple surrounded by cherry blossoms in Kyoto"
                loading="lazy"
              />
            </Link>
            <Reveal className="featured-guide-copy">
              <p className="eyebrow">The Traveluxe field notes</p>
              <h2>
                The best journeys
                <br />
                start with <em>a little insight.</em>
              </h2>
              <p>
                Thoughtful destination guides, local discoveries, and practical
                advice for a world of better adventures.
              </p>
              <TextLink to="/guides">Explore our travel guides</TextLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section journal-section">
        <div className="container">
          <SectionHeading
            eyebrow="Postcards & perspectives"
            title={
              <>
                Stories for the <em>curious soul.</em>
              </>
            }
            description="A little inspiration for wherever life takes you next."
            action={<TextLink to="/blog">From the journal</TextLink>}
          />
          <div className="three-grid">
            {[guides[2], guides[9], guides[10]].map((g) => (
              <BlogCard guide={g} key={g.id} />
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
      <FinalCTA />
      <ExperienceDialog experience={experience} onClose={closeExperience} />
    </div>
  );
}
