import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { testimonials } from "../data/testimonials";
import { Reveal, TextLink } from "./ui";

export default function TravelerStories() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const story = testimonials[active];
  return (
    <section className="section traveler-stories">
      <div className="container traveler-stories-layout">
        <Reveal className="traveler-stories-intro">
          <p className="eyebrow">The places are only half the story</p>
          <h2>
            Some journeys
            <br />
            <em>stay with you.</em>
          </h2>
          <p>
            A few beautiful words from our imaginary fellow wanderers. All
            stories and ratings are sample content.
          </p>
          <div className="story-controls">
            <button
              className="story-arrow"
              aria-label="Previous traveler story"
              onClick={() =>
                setActive(
                  (active - 1 + testimonials.length) % testimonials.length,
                )
              }
            >
              <ArrowLeft size={20} />
            </button>
            <span>
              {String(active + 1).padStart(2, "0")}
              <span> / {String(testimonials.length).padStart(2, "0")}</span>
            </span>
            <button
              className="story-arrow"
              aria-label="Next traveler story"
              onClick={() => setActive((active + 1) % testimonials.length)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
          <TextLink to="/testimonials">
            More stories & a little reassurance
          </TextLink>
        </Reveal>
        <div
          className="traveler-story-stage"
          aria-live="polite"
          aria-atomic="true"
        >
          <span className="editorial-quote" aria-hidden="true">
            &#8220;
          </span>
          <AnimatePresence mode="wait">
            <motion.figure
              key={story.id}
              initial={{ opacity: 0, x: reduced ? 0 : 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduced ? 0 : -18 }}
              transition={{ duration: 0.35 }}
            >
              <div
                className="story-rating"
                role="img"
                aria-label={`${story.rating} out of 5, fictional sample review`}
              >
                {Array.from({ length: story.rating }, (_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
                <span>A sample traveler story</span>
              </div>
              <blockquote>{story.text}</blockquote>
              <figcaption>
                <img
                  src={story.image}
                  alt={`${story.name}, illustrative stock portrait`}
                  loading="lazy"
                />
                <div>
                  <strong>{story.name}</strong>
                  <span>
                    {story.destination} / {story.location}
                  </span>
                </div>
                <span className="story-destination">{story.destination}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
