import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { collections } from "../data/collections";
import { LinkButton, Reveal } from "./ui";

export default function TravelCollections() {
  const [active, setActive] = useState(0);
  const id = useId();
  const reduced = useReducedMotion();
  const collection = collections[active];
  return (
    <section className="section travel-collections">
      <div className="container collections-layout">
        <Reveal className="collections-copy">
          <p className="eyebrow">Follow what moves you</p>
          <h2>
            Not everyone's escape.
            <br />
            <em>Yours.</em>
          </h2>
          <p className="collections-intro">
            There is no one way to see the world. Just the way that feels right
            to you.
          </p>
          <div
            className="collection-tabs"
            role="tablist"
            aria-label="Discover your travel style"
            aria-orientation="vertical"
          >
            {collections.map((item, i) => (
              <button
                key={item.category}
                role="tab"
                id={`${id}-tab-${i}`}
                aria-controls={`${id}-panel`}
                aria-selected={active === i}
                tabIndex={active === i ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  const direction = ["ArrowDown", "ArrowRight"].includes(e.key)
                    ? 1
                    : ["ArrowUp", "ArrowLeft"].includes(e.key)
                      ? -1
                      : 0;
                  if (direction) {
                    e.preventDefault();
                    const next =
                      (active + direction + collections.length) %
                      collections.length;
                    setActive(next);
                    document.getElementById(`${id}-tab-${next}`)?.focus();
                  }
                }}
              >
                <span className="collection-index">0{i + 1}</span>
                <span>{item.name}</span>
                <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
        </Reveal>
        <div
          className="collection-visual"
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={collection.image}
              src={collection.image}
              alt={collection.alt}
              initial={{ opacity: 0, scale: reduced ? 1 : 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              loading="lazy"
            />
          </AnimatePresence>
          <div className="collection-image-shade" />
          <AnimatePresence mode="wait">
            <motion.div
              className="collection-story"
              key={collection.name}
              initial={{ opacity: 0, y: reduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span className="collection-story-label">
                The {collection.name.toLowerCase()} collection
              </span>
              <h3>{collection.title}</h3>
              <p>{collection.description}</p>
              <LinkButton
                to={`/tours?category=${encodeURIComponent(collection.category)}`}
                variant="white"
              >
                Explore This Collection
                <ArrowRight size={16} />
              </LinkButton>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
