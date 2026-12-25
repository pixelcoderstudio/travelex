import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  Check,
  Clock3,
  MapPin,
  Share2,
  SlidersHorizontal,
  Star,
  Users,
  Wifi,
} from "lucide-react";
import { hotels } from "../data/hotels";
import { destinations } from "../data/destinations";
import { testimonials } from "../data/testimonials";
import { money } from "../data/config";
import { HotelCard, TestimonialCard } from "../components/Cards";
import {
  defaultHotelFilters,
  HotelFilters,
  type HotelFilterValues,
} from "../components/Filters";
import { BookingInquiryForm, TravelDatePicker } from "../components/Forms";
import { TourGallery } from "../components/Gallery";
import {
  Button,
  DemoNotice,
  EmptyState,
  Modal,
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
import HotelComparison from "../components/HotelComparison";
import { useTravel } from "../context/TravelContext";
import { images } from "../data/images";
import { useLocalStorage } from "../hooks/useLocalStorage";
import ViewToggle, { type CollectionView } from "../components/ViewToggle";

export default function Hotels() {
  usePageMeta("Handpicked Hotels & Beautiful Stays");
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<HotelFilterValues>({
    ...defaultHotelFilters,
    destination: params.get("destination") || "",
    capacity: params.get("travelers") || "",
  });
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recommended");
  const [page, setPage] = useState(1);
  const [mobileFilters, setMobileFilters] = useState(false);
  const [view, setView] = useLocalStorage<CollectionView>("hotel-view", "grid");
  const [comparison, setComparison] = useState<string[]>([]);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const { notify } = useTravel();
  const closeComparison = useCallback(() => setComparisonOpen(false), []);
  const toggleComparison = (id: string) => {
    if (comparison.includes(id))
      setComparison((current) => current.filter((item) => item !== id));
    else if (comparison.length < 3)
      setComparison((current) => [...current, id]);
    else
      notify(
        "Choose up to three stays to compare. Remove one to try another.",
        "info",
      );
  };
  useEffect(() => {
    setFilters({
      ...defaultHotelFilters,
      destination: params.get("destination") || "",
      capacity: params.get("travelers") || "",
    });
  }, [params]);
  useEffect(() => setPage(1), [filters, search, sort]);
  const reset = () => {
    setParams({});
    setFilters(defaultHotelFilters);
    setSearch("");
  };
  const results = useMemo(() => {
    const list = hotels.filter(
      (h) =>
        (!filters.destination || h.destination === filters.destination) &&
        h.price <= filters.maxPrice &&
        (!filters.stars || h.stars === Number(filters.stars)) &&
        (!filters.amenity || h.amenities.includes(filters.amenity)) &&
        (!filters.type || h.type === filters.type) &&
        (!filters.capacity || h.capacity >= Number(filters.capacity)) &&
        `${h.name} ${h.destination} ${h.country}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
    return sort === "lowest"
      ? list.sort((a, b) => a.price - b.price)
      : sort === "highest"
        ? list.sort((a, b) => b.price - a.price)
        : sort === "rating"
          ? list.sort((a, b) => b.rating - a.rating)
          : list;
  }, [filters, search, sort]);
  return (
    <div className="discovery-page hotels-directory">
      <ImageHero
        image={images.pool}
        eyebrow="Thoughtfully chosen, wonderfully different"
        title="Some stays become the story."
        description="From barefoot island hideaways to beautiful city addresses. Find your kind of home, away."
      >
        <div className="collection-hero-action">
          <a href="#hotel-collection" className="btn btn-white">
            Find Somewhere Beautiful
            <ArrowRight size={16} />
          </a>
        </div>
      </ImageHero>
      <section className="section directory-section" id="hotel-collection">
        <div className="container">
          <DemoNotice compact>
            All hotels are fictional. Every room, nightly rate, review, and
            availability interaction is sample data. No real rooms can be
            reserved.
          </DemoNotice>
          <div className="marketplace-toolbar">
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Search a hotel or destination..."
              label="Search hotels"
            />
            <Button
              variant="outline"
              className="filter-mobile-button"
              onClick={() => setMobileFilters(!mobileFilters)}
            >
              <SlidersHorizontal size={17} />
              {mobileFilters ? "Hide filters" : "Refine your stay"}
            </Button>
          </div>
          <HotelComparison
            ids={comparison}
            open={comparisonOpen}
            onOpen={() => setComparisonOpen(true)}
            onClose={closeComparison}
            onRemove={toggleComparison}
            onClear={() => {
              setComparison([]);
              setComparisonOpen(false);
            }}
          />
          {params.get("departure") && (
            <p className="date-context">
              Your sample stay: {params.get("departure")} to{" "}
              {params.get("return") || "flexible"} / No availability is checked.
            </p>
          )}
          <div className="marketplace-layout">
            <div className={`sidebar-wrapper ${mobileFilters ? "open" : ""}`}>
              <HotelFilters
                value={filters}
                onChange={setFilters}
                onReset={reset}
              />
            </div>
            <div className="marketplace-results">
              <div className="results-bar">
                <p>
                  <strong>{results.length}</strong> beautiful sample stays
                </p>
                <div className="collection-results-tools">
                  <label>
                    Sort by
                    <select
                      aria-label="Sort hotels"
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                    >
                      <option value="recommended">Our recommendations</option>
                      <option value="lowest">Lowest sample price</option>
                      <option value="highest">Highest sample price</option>
                      <option value="rating">Guest rating</option>
                    </select>
                  </label>
                  <ViewToggle value={view} onChange={setView} />
                </div>
              </div>
              {results.length ? (
                <div
                  className={`marketplace-grid ${view === "list" ? "list-view" : ""}`}
                >
                  {results.slice((page - 1) * 9, page * 9).map((h) => (
                    <HotelCard
                      key={h.id}
                      hotel={h}
                      compared={comparison.includes(h.id)}
                      onCompare={toggleComparison}
                    />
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

export function HotelDetail() {
  const { id } = useParams();
  const hotel = hotels.find((h) => h.id === id);
  const [roomIndex, setRoomIndex] = useState(0);
  const [guests, setGuests] = useState(2);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [preview, setPreview] = useState(false);
  const [dateError, setDateError] = useState("");
  const closePreview = useCallback(() => setPreview(false), []);
  const share = useShare();
  usePageMeta(hotel?.name || "Hotel Not Found", hotel?.description);
  useEffect(() => {
    setRoomIndex(0);
    setGuests(2);
    setStart("");
    setEnd("");
  }, [id]);
  if (!hotel) return <NotFound />;
  const h = hotel;
  const room = h.rooms[roomIndex];
  const d = destinations.find((d) => d.id === h.destinationId)!;
  const nights =
    start && end
      ? Math.max(
          0,
          Math.round(
            (new Date(end).getTime() - new Date(start).getTime()) / 86400000,
          ),
        )
      : 0;
  const previewRoom = () => {
    if (!start || !end || nights < 1) {
      setDateError(
        "Select a check-in and check-out date, at least one night apart.",
      );
      return;
    }
    setDateError("");
    setPreview(true);
  };
  return (
    <>
      <section className="detail-heading">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/hotels">Beautiful stays</Link>
            <span>/</span>
            <span>{h.destination}</span>
          </div>
          <div className="detail-title-row">
            <div>
              <p className="eyebrow">
                {h.type} / Fictional demonstration property
              </p>
              <h1>{h.name}</h1>
            </div>
            <div className="detail-actions">
              <button className="text-link" onClick={() => share(h.name)}>
                <Share2 size={16} />
                Share
              </button>
              <WishlistButton type="hotel" id={h.id} />
            </div>
          </div>
          <div className="detail-meta">
            <span>
              <MapPin size={16} />
              {h.destination}, {h.country}
            </span>
            <span className="hotel-stars">
              {Array.from({ length: h.stars }, (_, i) => (
                <Star key={i} size={13} fill="currentColor" />
              ))}
              <small>Sample star category</small>
            </span>
            <span className="rating">
              <Star size={15} fill="currentColor" />
              {h.rating}
              <small>({h.reviews} sample reviews)</small>
            </span>
          </div>
          <TourGallery images={h.gallery} title={h.name} />
        </div>
      </section>
      <section className="section detail-body">
        <div className="container detail-layout">
          <div className="detail-main">
            <section className="detail-content-section">
              <p className="eyebrow">A beautiful place to pause</p>
              <h2>Settle into something special.</h2>
              <p>{h.description}</p>
              <h3 className="subheading">Considered comforts</h3>
              <div className="amenities-grid">
                {h.amenities.map((a) => (
                  <div key={a}>
                    {a === "Wi-Fi" ? <Wifi size={17} /> : <Check size={17} />}
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </section>
            <section id="rooms" className="detail-content-section">
              <SectionHeading
                eyebrow="Space to make yourself at home"
                title="Find your perfect room."
                description="Illustrative rooms and nightly rates. No actual rooms are reserved."
              />
              <div className="room-list">
                {h.rooms.map((r, i) => (
                  <article
                    key={r.name}
                    className={`room-option ${roomIndex === i ? "selected" : ""}`}
                  >
                    <img
                      src={r.image}
                      alt={`Illustrative ${r.name}`}
                      loading="lazy"
                    />
                    <div>
                      <h3>{r.name}</h3>
                      <div className="card-meta">
                        <span>
                          <Users size={14} />
                          Up to {r.capacity}
                        </span>
                        <span>
                          <BedDouble size={14} />
                          {r.size} m2
                        </span>
                      </div>
                      <p className="price">
                        {money(r.price)}
                        <span> / night, sample</span>
                      </p>
                      <button
                        className={`btn btn-${roomIndex === i ? "primary" : "outline"}`}
                        onClick={() => {
                          setRoomIndex(i);
                          setGuests(Math.min(guests, r.capacity));
                        }}
                        aria-pressed={roomIndex === i}
                      >
                        {roomIndex === i ? (
                          <>
                            <Check size={15} />
                            Selected
                          </>
                        ) : (
                          "Select Room"
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
            <section className="detail-content-section">
              <h2>A few helpful details.</h2>
              <div className="practical-details">
                <div>
                  <Clock3 size={24} />
                  <h3>Arrive & unwind</h3>
                  <p>
                    Sample check-in: 3:00 PM
                    <br />
                    Sample check-out: 11:00 AM
                    <br />
                    Early arrival requests are illustrative only.
                  </p>
                </div>
                <div>
                  <Users size={24} />
                  <h3>Room for everyone</h3>
                  <p>
                    Property capacity: up to {h.capacity} guests per sample
                    booking. Individual room capacities apply. No live
                    inventory.
                  </p>
                </div>
              </div>
            </section>
            <section className="detail-content-section">
              <h2>A neighborhood worth exploring.</h2>
              <div
                className="location-illustration"
                role="img"
                aria-label={`Illustrative location graphic for ${h.name} in ${h.destination}. Not a real map.`}
              >
                <div className="map-water" />
                <div className="map-road road-one" />
                <div className="map-road road-two" />
                <div className="map-pin">
                  <MapPin size={32} fill="var(--primary)" color="white" />
                  <strong>{h.name}</strong>
                </div>
                <span className="map-disclaimer">
                  Location illustration only, not an actual map or hotel
                  location.
                </span>
              </div>
              <ul className="nearby-list">
                {d.attractions.map((a) => (
                  <li key={a}>
                    <MapPin size={15} />
                    <span>{a}</span>
                    <small>Sample nearby attraction</small>
                  </li>
                ))}
              </ul>
            </section>
            <section className="detail-content-section">
              <SectionHeading
                eyebrow="Guest perspectives"
                title="A little love for lovely stays."
                description="Fictional sample guest reviews and ratings."
              />
              <div className="two-grid">
                {testimonials.slice(2, 4).map((r) => (
                  <TestimonialCard key={r.id} review={r} />
                ))}
              </div>
            </section>
            <section id="room-inquiry" className="detail-content-section">
              <SectionHeading
                eyebrow="Imagine your stay"
                title="A room with your name on it. Almost."
                description="Try a room inquiry. No reservation is made or information sent."
              />
              <BookingInquiryForm
                key={`${h.id}-${roomIndex}`}
                initialDestination={h.destination}
                room={`${h.name} - ${room.name}`}
                selection={{
                  travelers: guests,
                  start,
                  end,
                  onTravelers: setGuests,
                  onStart: setStart,
                  onEnd: setEnd,
                  maxTravelers: room.capacity,
                }}
              />
            </section>
          </div>
          <aside className="booking-sidebar">
            <div className="booking-panel">
              <p className="eyebrow">Your beautiful pause</p>
              <p className="booking-price">
                <small>Sample nightly rate</small>
                <strong>{money(room.price)}</strong>
                <span>/ night</span>
              </p>
              <p className="selected-room-name">{room.name}</p>
              <TravelDatePicker
                start={start}
                end={end}
                onStart={setStart}
                onEnd={setEnd}
                startLabel="Check-in"
                endLabel="Check-out"
              />
              <TravelerSelector
                value={guests}
                onChange={setGuests}
                max={room.capacity}
              />
              <div className="booking-total" aria-live="polite">
                <span>
                  {nights || "Choose"} {nights === 1 ? "night" : "nights"}
                </span>
                <strong>{money(room.price * nights)}</strong>
              </div>
              {dateError && (
                <p className="form-error" role="alert">
                  {dateError}
                </p>
              )}
              <Button onClick={previewRoom}>
                Preview Demo Stay
                <ArrowRight size={16} />
              </Button>
              <a href="#room-inquiry" className="text-link">
                Prefer a room inquiry?
                <ArrowRight size={15} />
              </a>
              <DemoNotice compact>
                Fictional property. No availability check, reservation, or
                charge.
              </DemoNotice>
            </div>
          </aside>
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container">
          <SectionHeading
            eyebrow="Beautiful alternatives"
            title="More places to dream about."
          />
          <div className="three-grid">
            {hotels
              .filter((x) => x.id !== h.id)
              .slice(0, 3)
              .map((x) => (
                <HotelCard key={x.id} hotel={x} />
              ))}
          </div>
        </div>
      </section>
      <Modal open={preview} onClose={closePreview} title="Your stay, imagined.">
        <div className="stay-preview">
          <p className="eyebrow">A reservation demonstration only</p>
          <h3>{h.name}</h3>
          <p>
            {room.name} / {guests} {guests === 1 ? "guest" : "guests"}
          </p>
          <dl>
            <div>
              <dt>Check-in</dt>
              <dd>{start}</dd>
            </div>
            <div>
              <dt>Check-out</dt>
              <dd>{end}</dd>
            </div>
            <div>
              <dt>
                {nights} sample nights x {money(room.price)}
              </dt>
              <dd>{money(nights * room.price)}</dd>
            </div>
          </dl>
          <DemoNotice>
            This is not a reservation or confirmation. No real room, inventory,
            availability, or payment is involved. Taxes and fees are not
            calculated.
          </DemoNotice>
          <Button onClick={closePreview}>
            Keep Exploring
            <ArrowRight size={16} />
          </Button>
        </div>
      </Modal>
    </>
  );
}
