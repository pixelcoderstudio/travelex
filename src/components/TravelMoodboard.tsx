import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { images } from "../data/images";
import { Reveal, SectionHeading, TextLink } from "./ui";

const moments = [
  {
    image: images.mayaBay,
    alt: "Turquoise waves curling around a quiet Thai beach between limestone cliffs",
    title: "Limestone mornings",
    copy: "Phuket, Thailand",
    to: "/destinations/phuket",
    span: "tall",
  },
  {
    image: images.kyoto,
    alt: "A Kyoto temple framed by cherry blossoms",
    title: "Kyoto in blossom",
    copy: "Slow Japan",
    to: "/destinations/kyoto",
    span: "wide",
  },
  {
    image: images.resort,
    alt: "An infinity pool overlooking a calm ocean",
    title: "Poolside pauses",
    copy: "Barefoot luxury",
    to: "/hotels",
    span: "small",
  },
  {
    image: images.safari,
    alt: "A safari vehicle on golden savanna at first light",
    title: "Wild first light",
    copy: "Cape Town",
    to: "/experiences",
    span: "small",
  },
  {
    image: images.food,
    alt: "A beautifully arranged plate of fresh food",
    title: "Market tables",
    copy: "Eat like a local",
    to: "/guides",
    span: "wide",
  },
  {
    image: images.baliCoast,
    alt: "Green cliffs rising from a vivid blue coastline in Bali",
    title: "Cliffside blues",
    copy: "Bali, Indonesia",
    to: "/destinations/bali",
    span: "tall",
  },
];

export default function TravelMoodboard() {
  const reduced = useReducedMotion();
  return (
    <section
      className="section moodboard-section"
      aria-labelledby="moodboard-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="A little visual poetry"
          title={
            <span id="moodboard-title">Moments that make you want to go.</span>
          }
          description="An editorial collage of the places, flavors, and feelings in the Traveluxe collection."
          action={<TextLink to="/experiences">Find your moment</TextLink>}
        />
        <div className="moodboard-grid">
          {moments.map((moment, i) => (
            <Reveal
              key={moment.title}
              delay={i * 0.04}
              className={`moodboard-item moodboard-${moment.span}`}
            >
              <Link
                to={moment.to}
                aria-label={`${moment.title}. ${moment.copy}`}
              >
                <motion.img
                  src={moment.image}
                  alt={moment.alt}
                  loading="lazy"
                  whileHover={reduced ? undefined : { scale: 1.06 }}
                  transition={{ duration: 0.7 }}
                />
                <span className="moodboard-shade" />
                <span className="moodboard-caption">
                  <span>
                    <strong>{moment.title}</strong>
                    <small>{moment.copy}</small>
                  </span>
                  <span className="moodboard-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
