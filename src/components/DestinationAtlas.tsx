import { useEffect, useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, Compass, RotateCcw } from "lucide-react";
import type { Destination } from "../data/destinations";
import { atlasLandPath } from "../data/atlasLand";
import { projectDestination } from "../data/atlasCoordinates";
import { money } from "../data/config";
import { WishlistButton } from "./ui";

export default function DestinationAtlas({
  items,
  region,
}: {
  items: Destination[];
  region: string;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const [worldView, setWorldView] = useState(false);
  const reduced = useReducedMotion();
  const id = useId();
  useEffect(() => {
    if (!items.some((item) => item.id === activeId)) setActiveId(items[0]?.id);
    setWorldView(false);
  }, [items, activeId]);
  const active = items.find((item) => item.id === activeId) || items[0];
  const camera = useMemo(() => {
    if (worldView || (!region && items.length > 3))
      return { viewBox: "0 0 1000 500", scale: 1 };
    const points = items.map((item) => projectDestination(item.id));
    if (!points.length) return { viewBox: "0 0 1000 500", scale: 1 };
    const xs = points.map((p) => p.x),
      ys = points.map((p) => p.y);
    const minX = Math.min(...xs),
      maxX = Math.max(...xs),
      minY = Math.min(...ys),
      maxY = Math.max(...ys);
    const height = Math.max(120, maxY - minY + 90, (maxX - minX + 110) / 2);
    const width = height * 2;
    return {
      viewBox: `${(minX + maxX - width) / 2} ${(minY + maxY - height) / 2} ${width} ${height}`,
      scale: width / 1000,
    };
  }, [items, region, worldView]);
  if (!active) return null;
  const radius = 7 * camera.scale;
  return (
    <section
      className="destination-atlas"
      aria-label="Traveluxe interactive destination atlas"
    >
      <div className="atlas-world">
        <div className="atlas-world-heading">
          <div>
            <p className="eyebrow">Traveluxe / The Atlas</p>
            <h2>A world of someday.</h2>
            <p className="atlas-region-hint">
              Choose a region above for a closer look.
            </p>
          </div>
          <button
            className="icon-button atlas-reset"
            onClick={() => setWorldView(true)}
            aria-label="Show the whole world"
            title="Show the whole world"
          >
            <RotateCcw size={16} />
          </button>
        </div>
        <label className="atlas-mobile-select">
          Choose a place to daydream about
          <select
            aria-label="Atlas destination"
            value={active.id}
            onChange={(event) => setActiveId(event.target.value)}
          >
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}, {item.country}
              </option>
            ))}
          </select>
        </label>
        <div className="atlas-map-viewport">
          <motion.svg
            role="group"
            aria-labelledby={`${id}-title`}
            aria-describedby={`${id}-description`}
            viewBox="0 0 1000 500"
            animate={{ viewBox: camera.viewBox }}
            transition={{ duration: reduced ? 0 : 0.65 }}
            preserveAspectRatio="xMidYMid meet"
          >
            <title id={`${id}-title`}>
              Explore destinations on the Traveluxe world map
            </title>
            <desc id={`${id}-description`}>
              Select a destination pin to see its photograph and travel
              inspiration. Use Tab and Enter to explore with a keyboard.
              Positions are illustrative.
            </desc>
            <defs>
              <pattern
                id={`${id}-grid`}
                width="83.33"
                height="83.33"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 83.33 0 L 0 0 0 83.33"
                  fill="none"
                  className="atlas-grid-line"
                />
              </pattern>
            </defs>
            <rect
              x="-1000"
              y="-500"
              width="3000"
              height="1500"
              fill={`url(#${id}-grid)`}
            />
            <path d={atlasLandPath} className="atlas-land" fillRule="evenodd" />
            {items.map((item) => {
              const point = projectDestination(item.id);
              const selected = item.id === active.id;
              return (
                <g
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Locate ${item.name}`}
                  aria-pressed={selected}
                  className={`atlas-pin ${selected ? "is-selected" : ""}`}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(item.id);
                    }
                  }}
                >
                  <title>
                    {item.name}, {item.country}
                  </title>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={radius * 2.35}
                    className="atlas-pin-target"
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={selected ? radius * 1.8 : radius * 1.35}
                    className="atlas-pin-halo"
                  />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={selected ? radius : radius * 0.72}
                    className="atlas-pin-core"
                    strokeWidth={1.5 * camera.scale}
                  />
                </g>
              );
            })}
          </motion.svg>
        </div>
        <div className="atlas-world-footer">
          <span>
            <Compass size={13} />
            Select a pin. Follow a little curiosity.
          </span>
          <span>Illustrative map / Natural Earth</span>
        </div>
      </div>
      <aside
        className="atlas-destination"
        aria-live="polite"
        aria-atomic="true"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: reduced ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Link
              className="atlas-destination-image"
              to={`/destinations/${active.id}`}
            >
              <img
                src={active.image}
                alt={`${active.name}, ${active.country}`}
              />
            </Link>
            <div className="atlas-destination-copy">
              <div className="atlas-destination-topline">
                <p className="eyebrow">{active.country}</p>
                <WishlistButton type="destination" id={active.id} />
              </div>
              <h3>{active.name}</h3>
              <p>{active.description}</p>
              <div className="atlas-destination-season">
                <CalendarDays size={15} />
                <span>
                  Go a little further<strong>{active.bestTime}</strong>
                </span>
              </div>
              <div className="atlas-destination-budget">
                <span>Sample journey from</span>
                <strong>
                  {money(active.price)}
                  <small> / person</small>
                </strong>
              </div>
              <Link
                className="btn btn-primary"
                to={`/destinations/${active.id}`}
              >
                Discover {active.name}
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </aside>
    </section>
  );
}
