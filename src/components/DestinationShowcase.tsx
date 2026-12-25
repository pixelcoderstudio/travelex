import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "../data/destinations";
import { WishlistButton } from "./ui";

export default function DestinationShowcase({
  items,
}: {
  items: Destination[];
}) {
  const [active, setActive] = useState(items[0]?.id);
  return (
    <div
      className="destination-showcase"
      role="region"
      aria-label="Featured destination collection"
    >
      {items.map((destination, i) => (
        <article
          key={destination.id}
          className={`showcase-destination ${active === destination.id ? "is-active" : ""}`}
          onMouseEnter={() => setActive(destination.id)}
          onFocusCapture={() => setActive(destination.id)}
        >
          <Link
            className="showcase-photo"
            to={`/destinations/${destination.id}`}
            tabIndex={-1}
            aria-hidden="true"
          >
            <img src={destination.image} alt="" loading="lazy" />
          </Link>
          <div className="showcase-shade" />
          <button
            className="showcase-preview"
            aria-label={`Preview ${destination.name}`}
            aria-pressed={active === destination.id}
            onClick={() => setActive(destination.id)}
          >
            <span>0{i + 1}</span>
            <span className="showcase-preview-line" />
          </button>
          <WishlistButton type="destination" id={destination.id} />
          <div className="showcase-caption">
            <p>{destination.country}</p>
            <Link
              to={`/destinations/${destination.id}`}
              className="showcase-title"
            >
              <h3>{destination.name}</h3>
              <span>
                <ArrowUpRight size={21} />
              </span>
            </Link>
            <div className="showcase-description">
              <p>{destination.description}</p>
              <span>{destination.tourCount} sample journeys to discover</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
