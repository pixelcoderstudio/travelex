import { useCallback, useState } from "react";
import { Compass, HeartHandshake, Leaf } from "lucide-react";
import { images } from "../data/images";
import { team, type TeamMember } from "../data/team";
import { testimonials } from "../data/testimonials";
import { TeamCard, TestimonialCard } from "../components/Cards";
import {
  CheckList,
  DemoNotice,
  ImageHero,
  Reveal,
  SectionHeading,
  TextLink,
} from "../components/ui";
import { TeamDialog } from "./Team";
import { FinalCTA } from "./Home";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta("Our Story & Travel Philosophy");
  const [selected, setSelected] = useState<TeamMember | null>(null);
  const close = useCallback(() => setSelected(null), []);
  return (
    <>
      <ImageHero
        image={images.mountain}
        eyebrow="This is Traveluxe"
        title="The world is better when we explore it."
        description="We are a collection of curious souls, thoughtful planners, and people who believe in the power of going somewhere new."
      />
      <section className="section">
        <div className="container about-story">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2>
              It started with
              <br />
              <em>a sense of wonder.</em>
            </h2>
          </Reveal>
          <Reveal>
            <p className="article-lead">
              Not a checklist. Not a crowded itinerary. Just the feeling that
              there was a more meaningful way to see the world.
            </p>
            <p>
              Traveluxe was imagined around a simple idea: the best journeys
              make you feel a little more connected. To a place. To its people.
              To yourself.
            </p>
            <p>
              From quiet island hideaways to the world's most captivating
              cities, our sample collection brings together beautiful places,
              considered stays, and experiences with a genuine local heart.
            </p>
            <p>
              Created by PixelCoderStudio, this frontend-only commercial
              template makes that vision beautifully customizable for your own
              travel brand.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container two-grid mission-grid">
          <Reveal>
            <p className="eyebrow">Our mission</p>
            <h2>
              More meaning
              <br />
              in every mile.
            </h2>
            <p>
              To inspire journeys that go beyond the obvious, bringing
              thoughtful planning, genuine connection, and a fresh perspective
              to every adventure.
            </p>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Our vision</p>
            <h2>
              A world
              <br />a little closer.
            </h2>
            <p>
              A future where travel opens minds, supports local communities,
              respects the natural world, and leaves both places and people a
              little better.
            </p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our travel philosophy"
            title={
              <>
                Go thoughtfully. <em>Feel everything.</em>
              </>
            }
            centered
          />
          <div className="three-grid philosophy-grid">
            {[
              {
                icon: Compass,
                title: "Curiosity over checklists",
                text: "A spontaneous turn, an unexpected conversation, a slower afternoon. We make room for discovery.",
              },
              {
                icon: HeartHandshake,
                title: "Connection over crowds",
                text: "We celebrate local voices, independent places, and the people who make a destination more than a pin on a map.",
              },
              {
                icon: Leaf,
                title: "Care over consumption",
                text: "Smaller footprints, considered choices, and genuine respect for the places we are fortunate enough to visit.",
              },
            ].map((p) => (
              <Reveal key={p.title}>
                <p.icon size={32} strokeWidth={1.1} />
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="about-numbers">
        <div className="container">
          <div>
            <strong>24</strong>
            <span>international destinations</span>
          </div>
          <div>
            <strong>36</strong>
            <span>curated sample tours</span>
          </div>
          <div>
            <strong>24</strong>
            <span>fictional beautiful stays</span>
          </div>
          <div>
            <strong>10</strong>
            <span>sample travel specialists</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The people behind the possibilities"
            title={
              <>
                A shared love for <em>somewhere new.</em>
              </>
            }
            description="Meet the fictional specialists who bring a personal touch to this travel template."
            action={<TextLink to="/team">Meet the whole team</TextLink>}
          />
          <div className="three-grid">
            {team.slice(0, 3).map((p) => (
              <TeamCard key={p.id} member={p} onProfile={setSelected} />
            ))}
          </div>
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container why-layout">
          <img
            className="expertise-image"
            src={images.bali}
            alt="The rich, green landscapes of Bali"
            loading="lazy"
          />
          <Reveal className="expertise-copy">
            <p className="eyebrow">A thoughtful kind of expertise</p>
            <h2>
              Considered details.
              <br />
              <em>Extraordinary differences.</em>
            </h2>
            <CheckList
              items={[
                "Personal journeys, never one-size-fits-all",
                "Locally inspired experiences and stories",
                "Beautiful stays with genuine character",
                "Clear sample prices and transparent planning",
                "Tools that put your journey in your hands",
              ]}
            />
            <TextLink to="/contact">Tell us what you're dreaming of</TextLink>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Stories that make us smile"
            title="Travel well. Come home inspired."
            description="Fictional sample traveler testimonials."
            centered
          />
          <div className="three-grid">
            {testimonials.slice(0, 3).map((r) => (
              <TestimonialCard review={r} key={r.id} />
            ))}
          </div>
          <DemoNotice />
        </div>
      </section>
      <FinalCTA />
      <TeamDialog member={selected} onClose={close} />
    </>
  );
}
