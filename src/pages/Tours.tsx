import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Mountain,
  Share2,
  SlidersHorizontal,
  Star,
  Users,
  Bus,
  BedDouble,
  Check,
  X,
} from "lucide-react";
import { tours } from "../data/tours";
import { team } from "../data/team";
import { testimonials } from "../data/testimonials";
import { money } from "../data/config";
import { TourCard, TestimonialCard } from "../components/Cards";
import {
  defaultTourFilters,
  TourFilters,
  type TourFilterValues,
} from "../components/Filters";
import {
  BookingInquiryForm,
  InquiryNote,
  TravelDatePicker,
} from "../components/Forms";
import { FAQAccordion, TourGallery } from "../components/Gallery";
import {
  Button,
  CheckList,
  DemoNotice,
  EmptyState,
  ImageHero,
  Pagination,
  SearchField,
  SectionHeading,
  TravelerSelector,
  useShare,
  WishlistButton,
} from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";
import NotFound from "./NotFound";
import { images } from "../data/images";
import { useLocalStorage } from "../hooks/useLocalStorage";
import ViewToggle, { type CollectionView } from "../components/ViewToggle";

export default function Tours() {
  usePageMeta("Curated Tour Packages");
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<TourFilterValues>({
    ...defaultTourFilters,
    destination: params.get("destination") || "",
    category: params.get("category") || "",
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [view, setView] = useLocalStorage<CollectionView>("tour-view", "grid");
  useEffect(() => {
    setFilters({
      ...defaultTourFilters,
      destination: params.get("destination") || "",
      category: params.get("category") || "",
    });
  }, [params]);
  useEffect(() => setPage(1), [filters, search, sort]);
  const reset = useCallback(() => {
    setParams({});
    setFilters(defaultTourFilters);
    setSearch("");
  }, [setParams]);
  const results = useMemo(() => {
    const list = tours.filter(
      (t) =>
        (!filters.destination || t.destination === filters.destination) &&
        (!filters.category || t.category === filters.category) &&
        t.price <= filters.maxPrice &&
        (!filters.difficulty || t.difficulty === filters.difficulty) &&
        (!filters.type || t.type === filters.type) &&
        (!filters.group ||
          t.groupSize <= Number(filters.group.split(" ").pop())) &&
        (!filters.duration ||
          (filters.duration === "1 - 4 days"
            ? t.duration <= 4
            : filters.duration === "5 - 7 days"
              ? t.duration >= 5 && t.duration <= 7
              : t.duration >= 8)) &&
        (!params.get("travelers") ||
          t.groupSize >= Number(params.get("travelers"))) &&
        `${t.name} ${t.destination} ${t.country}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
    return sort === "lowest"
      ? list.sort((a, b) => a.price - b.price)
      : sort === "highest"
        ? list.sort((a, b) => b.price - a.price)
        : sort === "duration"
          ? list.sort((a, b) => a.duration - b.duration)
          : sort === "newest"
            ? list.reverse()
            : list.sort((a, b) => b.rating - a.rating);
  }, [filters, search, sort, params]);
  return (
    <div className="discovery-page tours-directory">
      <ImageHero
        image={images.baliCoast}
        eyebrow="Extraordinary, by design"
        title="Find a journey that feels like you."
        description="Small-group adventures, private escapes, and unforgettable stories, all thoughtfully brought together."
      >
        <div className="collection-hero-action">
          <a href="#tour-collection" className="btn btn-white">
            Find Your Next Great Story
            <ArrowRight size={16} />
          </a>
        </div>
      </ImageHero>
      <section className="section directory-section" id="tour-collection">
        <div className="container">
          <DemoNotice compact />
          <div className="marketplace-toolbar">
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Search journeys, destinations, or countries..."
              label="Search tours"
            />
            <Button
              variant="outline"
              className="filter-mobile-button"
              onClick={() => setMobileFilters(!mobileFilters)}
            >
              <SlidersHorizontal size={17} />
              {mobileFilters ? "Hide filters" : "Refine search"}
            </Button>
          </div>
          {params.get("departure") && (
            <p className="date-context">
              Your inspiration dates: {params.get("departure")} to{" "}
              {params.get("return") || "flexible"} /{" "}
              {params.get("travelers") || 2} travelers. Availability is not
              checked.
            </p>
          )}
          <div className="marketplace-layout">
            <div className={`sidebar-wrapper ${mobileFilters ? "open" : ""}`}>
              <TourFilters
                value={filters}
                onChange={setFilters}
                onReset={reset}
              />
            </div>
            <div className="marketplace-results">
              <div className="results-bar">
                <p>
                  <strong>{results.length}</strong> sample journeys to discover
                </p>
                <div className="collection-results-tools">
                  <label>
                    Sort by
                    <select
                      aria-label="Sort tours"
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                    >
                      <option value="popular">Popularity</option>
                      <option value="newest">Newest</option>
                      <option value="lowest">Lowest price</option>
                      <option value="highest">Highest price</option>
                      <option value="duration">Duration</option>
                    </select>
                  </label>
                  <ViewToggle value={view} onChange={setView} />
                </div>
              </div>
              {results.length ? (
                <div
                  className={`marketplace-grid ${view === "list" ? "list-view" : ""}`}
                >
                  {results.slice((page - 1) * 9, page * 9).map((t) => (
                    <TourCard key={t.id} tour={t} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  action={
                    <Button variant="outline" onClick={reset}>
                      Clear all filters
                    </Button>
                  }
                />
              )}
              <Pagination
                page={page}
                total={Math.ceil(results.length / 9)}
                onChange={(p) => {
                  setPage(p);
                  document
                    .querySelector(".marketplace-toolbar")
                    ?.scrollIntoView({
                      behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                      ).matches
                        ? "auto"
                        : "smooth",
                    });
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TourDetail() {
  const { id } = useParams();
  const t = tours.find((t) => t.id === id);
  const [travelers, setTravelers] = useState(2);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const share = useShare();
  usePageMeta(t?.name || "Tour Not Found", t?.description);
  if (!t) return <NotFound />;
  const guide =
    team[
      t.destinationId === "bali" ? 3 : t.destinationId === "cape-town" ? 4 : 1
    ];
  return (
    <>
      <section className="detail-heading">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/tours">Journeys</Link>
            <span>/</span>
            <span>{t.destination}</span>
          </div>
          <div className="detail-title-row">
            <div>
              <p className="eyebrow">{t.category}</p>
              <h1>{t.name}</h1>
            </div>
            <div className="detail-actions">
              <button className="text-link" onClick={() => share(t.name)}>
                <Share2 size={16} />
                Share
              </button>
              <WishlistButton type="tour" id={t.id} />
            </div>
          </div>
          <div className="detail-meta">
            <span>
              <MapPin size={16} />
              {t.destination}, {t.country}
            </span>
            <span>
              <Clock3 size={16} />
              {t.duration} days / {t.duration - 1} nights
            </span>
            <span>
              <Users size={16} />
              Up to {t.groupSize} travelers
            </span>
            <span>
              <Mountain size={16} />
              {t.difficulty}
            </span>
            <span className="rating">
              <Star size={15} fill="currentColor" />
              {t.rating} <small>({t.reviews} sample reviews)</small>
            </span>
          </div>
          <TourGallery images={t.gallery} title={t.name} />
        </div>
      </section>
      <section className="section detail-body">
        <div className="container detail-layout">
          <div className="detail-main">
            <nav className="detail-anchor-nav" aria-label="Tour sections">
              <a href="#overview">Overview</a>
              <a href="#itinerary">Itinerary</a>
              <a href="#included">What's included</a>
              <a href="#tour-reviews">Reviews</a>
            </nav>
            <section id="overview" className="detail-content-section">
              <p className="eyebrow">A journey to remember</p>
              <h2>A fresh perspective on {t.destination}.</h2>
              <p>{t.description}</p>
              <h3 className="subheading">Moments to look forward to</h3>
              <CheckList items={t.highlights} />
            </section>
            <section id="itinerary" className="detail-content-section">
              <SectionHeading
                eyebrow="One beautiful day at a time"
                title="Your journey, day by day."
              />
              <FAQAccordion
                items={t.itinerary.map((day, i) => ({
                  question: `Day ${String(i + 1).padStart(2, "0")}  |  ${day.title}`,
                  answer: day.content,
                }))}
              />
            </section>
            <section id="included" className="detail-content-section">
              <h2>The thoughtful details.</h2>
              <div className="two-grid inclusion-grid">
                <div>
                  <h3>
                    <Check size={17} />
                    Included in the sample
                  </h3>
                  <CheckList items={t.included} />
                </div>
                <div>
                  <h3>
                    <X size={17} />
                    Not included
                  </h3>
                  <ul className="plain-list">
                    {t.excluded.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="practical-details">
                <div>
                  <BedDouble size={24} />
                  <h3>Rest beautifully</h3>
                  <p>
                    {t.duration - 1} nights in selected boutique hotels or
                    comfortable local stays. Sample accommodation is based on
                    two sharing.
                  </p>
                </div>
                <div>
                  <Bus size={24} />
                  <h3>A seamless route</h3>
                  <p>
                    Illustrative airport transfers and comfortable local
                    transport between scheduled experiences. International
                    flights are excluded.
                  </p>
                </div>
              </div>
            </section>
            <section className="detail-content-section">
              <h2>A local perspective.</h2>
              <div className="guide-profile">
                <img
                  src={guide.image}
                  alt={`${guide.name}, illustrative guide portrait`}
                  loading="lazy"
                />
                <div>
                  <h3>{guide.name}</h3>
                  <p>
                    {guide.role} / {guide.experience} years of sample experience
                  </p>
                  <p>
                    A curious mind, a welcoming smile, and stories you won't
                    find in a guidebook.
                  </p>
                  <Link className="text-link" to={`/team?member=${guide.id}`}>
                    Meet your sample specialist
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </section>
            <section id="tour-reviews" className="detail-content-section">
              <SectionHeading
                eyebrow="Fellow travelers, shared wonder"
                title="A few beautiful words."
                description="Fictional sample testimonials and demonstration ratings."
              />
              <div className="two-grid">
                {testimonials.slice(0, 2).map((r) => (
                  <TestimonialCard key={r.id} review={r} />
                ))}
              </div>
            </section>
            <section id="tour-inquiry" className="detail-content-section">
              <SectionHeading
                eyebrow="Turn curiosity into a plan"
                title="Tell us about your journey."
                description="A no-obligation demonstration. Nothing is sent or booked."
              />
              <BookingInquiryForm
                initialDestination={t.destination}
                initialPackage={t.name}
                selection={{
                  travelers,
                  start,
                  end,
                  onTravelers: setTravelers,
                  onStart: setStart,
                  onEnd: setEnd,
                  maxTravelers: t.groupSize,
                }}
              />
              <InquiryNote />
            </section>
          </div>
          <aside className="booking-sidebar">
            <div className="booking-panel">
              <p className="eyebrow">Your next great story</p>
              <p className="booking-price">
                <small>Sample price, per person</small>
                <strong>{money(t.price)}</strong>
                <del>{money(t.oldPrice)}</del>
              </p>
              <div className="booking-rating">
                <Star size={15} fill="currentColor" />
                {t.rating}
                <span>{t.reviews} sample reviews</span>
              </div>
              <TravelDatePicker
                start={start}
                end={end}
                onStart={setStart}
                onEnd={setEnd}
              />
              <TravelerSelector
                value={travelers}
                onChange={setTravelers}
                max={t.groupSize}
              />
              <div className="booking-quantity-note">
                <span>
                  {money(t.price)} x {travelers}{" "}
                  {travelers === 1 ? "traveler" : "travelers"}
                </span>
                <span>{t.duration} days</span>
              </div>
              <div className="booking-total" aria-live="polite">
                <span>Sample total</span>
                <strong>{money(t.price * travelers)}</strong>
              </div>
              <a className="btn btn-primary" href="#tour-inquiry">
                Inquire About This Journey
                <ArrowRight size={16} />
              </a>
              <p className="booking-reassurance">
                A little inspiration. No commitments.
              </p>
              <DemoNotice compact>
                Demo prices only. No live availability, booking, or payment.
              </DemoNotice>
            </div>
            <div className="booking-help">
              <HeartIcon />
              <h3>A journey, just for you.</h3>
              <p>
                Prefer something a little different? Make this itinerary your
                own.
              </p>
              <Link
                className="text-link"
                to={`/planner?destination=${t.destinationId}`}
              >
                Open the trip planner
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container">
          <SectionHeading
            eyebrow="Keep your curiosity going"
            title="Another story waiting to happen."
          />
          <div className="three-grid">
            {tours
              .filter(
                (x) =>
                  x.id !== t.id &&
                  (x.category === t.category ||
                    x.destinationId === t.destinationId),
              )
              .slice(0, 3)
              .map((x) => (
                <TourCard key={x.id} tour={x} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

function HeartIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </svg>
  );
}
