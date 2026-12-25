import { Link } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Star,
  Users,
  Wifi,
  Waves,
  Sparkles,
  Eye,
} from "lucide-react";
import { motion } from "motion/react";
import { money } from "../data/config";
import type { Destination } from "../data/destinations";
import type { Tour } from "../data/tours";
import type { Hotel } from "../data/hotels";
import type { Experience } from "../data/experiences";
import type { Guide } from "../data/guides";
import type { TeamMember } from "../data/team";
import { testimonials } from "../data/testimonials";
import { WishlistButton } from "./ui";
import { useTravel } from "../context/TravelContext";

export function DestinationCard({
  destination: d,
  editorial = false,
}: {
  destination: Destination;
  editorial?: boolean;
}) {
  return (
    <motion.article
      className={`destination-card ${editorial ? "destination-editorial" : ""}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      layout
    >
      <div className="card-image">
        <Link to={`/destinations/${d.id}`} aria-label={`Explore ${d.name}`}>
          <img src={d.image} alt={`${d.name}, ${d.country}`} loading="lazy" />
        </Link>
        <WishlistButton type="destination" id={d.id} />
        {editorial && (
          <div className="destination-overlay">
            <p>{d.country}</p>
            <Link to={`/destinations/${d.id}`}>
              <h3>{d.name}</h3>
              <span className="round-arrow">
                <ArrowRight size={21} />
              </span>
            </Link>
            <span>{d.tourCount} curated journeys</span>
          </div>
        )}
      </div>
      {!editorial && (
        <div className="card-body">
          <div className="card-location">
            {d.country}
            <span>{d.tourCount} sample tours</span>
          </div>
          <h3>
            <Link to={`/destinations/${d.id}`}>{d.name}</Link>
          </h3>
          <p>{d.description}</p>
          <Link className="text-link" to={`/destinations/${d.id}`}>
            Explore destination
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </motion.article>
  );
}
export function DestinationGrid({
  items,
  editorial = false,
}: {
  items: Destination[];
  editorial?: boolean;
}) {
  return (
    <div className={`destination-grid ${editorial ? "editorial-grid" : ""}`}>
      {items.map((d) => (
        <DestinationCard key={d.id} destination={d} editorial={editorial} />
      ))}
    </div>
  );
}
export function TourCard({ tour: t }: { tour: Tour }) {
  const { openPreview } = useTravel();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="tour-card"
    >
      <div className="card-image">
        <Link to={`/tours/${t.id}`} aria-label={`View ${t.name}`}>
          <img src={t.image} alt={t.name} loading="lazy" />
        </Link>
        <WishlistButton type="tour" id={t.id} />
        <button
          className="quick-look-trigger"
          aria-label={`Quick look: ${t.name}`}
          onClick={() => openPreview("tour", t.id)}
        >
          <Eye size={15} />
          Quick look
        </button>
      </div>
      <div className="card-body">
        <div className="card-location">
          <span>
            <MapPin size={13} />
            {t.destination}, {t.country}
          </span>
          <span className="rating">
            <Star size={13} fill="currentColor" />
            {t.rating}
            <small>({t.reviews})</small>
          </span>
        </div>
        <h3>
          <Link to={`/tours/${t.id}`}>{t.name}</Link>
        </h3>
        <div className="card-meta">
          <span>
            <Clock3 size={14} />
            {t.duration} days
          </span>
          <span>
            <Users size={14} />
            Up to {t.groupSize}
          </span>
          <span>{t.category}</span>
        </div>
        <p className="card-excerpt">{t.description}</p>
        <div className="card-bottom">
          <div>
            <small>Sample from</small>
            <p className="price">
              {money(t.price)}
              <span> / person</span>
            </p>
          </div>
          <Link
            to={`/tours/${t.id}`}
            className="card-detail"
            aria-label={`View details for ${t.name}`}
          >
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
export function HotelCard({
  hotel: h,
  compared = false,
  onCompare,
}: {
  hotel: Hotel;
  compared?: boolean;
  onCompare?: (id: string) => void;
}) {
  const { openPreview } = useTravel();
  return (
    <motion.article
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="hotel-card"
    >
      <div className="card-image">
        <Link to={`/hotels/${h.id}`} aria-label={`View ${h.name}`}>
          <img
            src={h.image}
            alt={`Illustrative accommodation for ${h.name}`}
            loading="lazy"
          />
        </Link>
        <WishlistButton type="hotel" id={h.id} />
        <button
          className="quick-look-trigger"
          aria-label={`Quick look: ${h.name}`}
          onClick={() => openPreview("hotel", h.id)}
        >
          <Eye size={15} />
          Quick look
        </button>
      </div>
      <div className="card-body">
        <div className="card-location">
          <span>
            <MapPin size={13} />
            {h.destination}, {h.country}
          </span>
          <span className="rating">
            <Star size={13} fill="currentColor" />
            {h.rating}
          </span>
        </div>
        <div
          className="hotel-stars"
          role="img"
          aria-label={`${h.stars} sample stars`}
        >
          {Array.from({ length: h.stars }, (_, i) => (
            <Star size={11} key={i} fill="currentColor" />
          ))}
        </div>
        <h3>
          <Link to={`/hotels/${h.id}`}>{h.name}</Link>
        </h3>
        <div className="card-meta">
          <span>
            <Wifi size={14} />
            Wi-Fi
          </span>
          <span>
            <Waves size={14} />
            Pool
          </span>
          <span>
            <Sparkles size={14} />
            {h.type}
          </span>
        </div>
        <p className="card-excerpt">{h.description}</p>
        <div className="card-bottom">
          <div>
            <small>Sample nightly rate</small>
            <p className="price">
              {money(h.price)}
              <span> / night</span>
            </p>
          </div>
          <Link
            to={`/hotels/${h.id}`}
            className="card-detail"
            aria-label={`View details for ${h.name}`}
          >
            <ArrowRight size={20} />
          </Link>
        </div>
        {onCompare && (
          <label className="hotel-compare-toggle">
            <input
              type="checkbox"
              checked={compared}
              onChange={() => onCompare(h.id)}
            />
            <span>Compare {h.name}</span>
          </label>
        )}
      </div>
    </motion.article>
  );
}
export function ExperienceCard({
  experience: e,
  onDetails,
}: {
  experience: Experience;
  onDetails: (experience: Experience) => void;
}) {
  return (
    <article className="experience-card">
      <button
        className="card-image image-button"
        onClick={() => onDetails(e)}
        aria-label={`Discover ${e.name}`}
      >
        <img src={e.image} alt={e.name} loading="lazy" />
      </button>
      <div className="card-body">
        <p className="eyebrow">{e.category}</p>
        <h3>
          <button className="text-button" onClick={() => onDetails(e)}>
            {e.name}
          </button>
        </h3>
        <div className="card-meta">
          <span>
            <MapPin size={14} />
            {e.destination}
          </span>
          <span>
            <Clock3 size={14} />
            {e.duration}
          </span>
        </div>
        <p className="experience-description">
          {e.description.slice(0, 112)}...
        </p>
        <div className="card-bottom">
          <p className="price">
            {money(e.price)}
            <span> / person, sample</span>
          </p>
          <button
            className="card-detail"
            onClick={() => onDetails(e)}
            aria-label={`Details for ${e.name}`}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}
export function BlogCard({ guide: g }: { guide: Guide }) {
  return (
    <article className="blog-card">
      <Link className="card-image" to={`/guides/${g.id}`}>
        <img src={g.image} alt={g.title} loading="lazy" />
      </Link>
      <div className="card-body">
        <div className="article-meta">
          <span>{g.category}</span>
          <span>{g.readTime} min read</span>
        </div>
        <h3>
          <Link to={`/guides/${g.id}`}>{g.title}</Link>
        </h3>
        <p>{g.excerpt}</p>
        <Link className="text-link" to={`/guides/${g.id}`}>
          Read the story
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
export function TeamCard({
  member: p,
  onProfile,
}: {
  member: TeamMember;
  onProfile: (member: TeamMember) => void;
}) {
  return (
    <article className="team-card">
      <button
        className="card-image image-button"
        onClick={() => onProfile(p)}
        aria-label={`View ${p.name}'s profile`}
      >
        <img
          src={p.image}
          alt={`${p.name}, fictional team portrait`}
          loading="lazy"
        />
      </button>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p className="team-role">{p.role}</p>
        <p>{p.experience} years of sample experience</p>
        <p>{p.expertise}</p>
        <button className="text-link" onClick={() => onProfile(p)}>
          Meet {p.name.split(" ")[0]}
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}
export function TestimonialCard({
  review: r,
}: {
  review: (typeof testimonials)[number];
}) {
  return (
    <figure className="testimonial">
      <div
        className="review-stars"
        role="img"
        aria-label={`${r.rating} out of 5, sample review`}
      >
        {Array.from({ length: r.rating }, (_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
      </div>
      <blockquote>"{r.text}"</blockquote>
      <figcaption>
        <img
          src={r.image}
          alt={`${r.name}, illustrative portrait`}
          loading="lazy"
        />
        <div>
          <strong>{r.name}</strong>
          <span>{r.destination} journey</span>
        </div>
      </figcaption>
    </figure>
  );
}
