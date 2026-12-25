import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Coins,
  Globe2,
  Languages,
  Map,
} from "lucide-react";
import {
  destinations,
  regions,
  destinationCategories,
} from "../data/destinations";
import { tours } from "../data/tours";
import { hotels } from "../data/hotels";
import { money } from "../data/config";
import { useTravel } from "../context/TravelContext";
import { usePageMeta } from "../hooks/usePageMeta";
import { DestinationGrid, HotelCard, TourCard } from "../components/Cards";
import {
  CheckList,
  Button,
  DemoNotice,
  EmptyState,
  ImageHero,
  LinkButton,
  Pagination,
  SearchField,
  SectionHeading,
  SelectField,
  WishlistButton,
} from "../components/ui";
import { TourGallery } from "../components/Gallery";
import NotFound from "./NotFound";
import { images } from "../data/images";
import { useLocalStorage } from "../hooks/useLocalStorage";
import DestinationAtlas from "../components/DestinationAtlas";
import ViewToggle, { type CollectionView } from "../components/ViewToggle";

export function DestinationSearch({
  search,
  onSearch,
  country,
  onCountry,
  region,
  onRegion,
  category,
  onCategory,
}: {
  search: string;
  onSearch: (v: string) => void;
  country: string;
  onCountry: (v: string) => void;
  region: string;
  onRegion: (v: string) => void;
  category: string;
  onCategory: (v: string) => void;
}) {
  return (
    <div className="destination-search">
      <SearchField value={search} onChange={onSearch} />
      <SelectField
        label="Country"
        value={country}
        onChange={onCountry}
        options={[...new Set(destinations.map((d) => d.country))].sort()}
        allLabel="All countries"
      />
      <SelectField
        label="Region"
        value={region}
        onChange={onRegion}
        options={regions}
        allLabel="Everywhere"
      />
      <SelectField
        label="Travel style"
        value={category}
        onChange={onCategory}
        options={destinationCategories}
        allLabel="All experiences"
      />
    </div>
  );
}

export default function Destinations() {
  usePageMeta("Explore Destinations");
  const [params] = useSearchParams();
  const [view, setView] = useLocalStorage<CollectionView>(
    "destination-view",
    params.get("view") === "atlas" ? "atlas" : "grid",
  );
  useEffect(() => {
    if (params.get("view") === "atlas") setView("atlas");
  }, [params, setView]);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("popular");
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [search, country, region, category, sort]);
  const results = useMemo(() => {
    const list = destinations.filter(
      (d) =>
        `${d.name} ${d.country} ${d.description}`
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        (!country || d.country === country) &&
        (!region || d.region === region) &&
        (!category || d.category === category),
    );
    return sort === "az"
      ? list.sort((a, b) => a.name.localeCompare(b.name))
      : sort === "price"
        ? list.sort((a, b) => a.price - b.price)
        : list;
  }, [search, country, region, category, sort]);
  const reset = () => {
    setSearch("");
    setCountry("");
    setRegion("");
    setCategory("");
  };
  return (
    <div className="discovery-page destinations-directory">
      <ImageHero
        image={images.santoriniSunset}
        eyebrow="Find your somewhere"
        title="The world is calling."
        description="From the familiar to the wonderfully unexpected. Find a place that feels like you."
      >
        <div className="collection-hero-action">
          <Button
            variant="white"
            onClick={() => {
              setView("atlas");
              window.setTimeout(
                () =>
                  document
                    .getElementById("destination-collection")
                    ?.scrollIntoView({
                      behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                      ).matches
                        ? "auto"
                        : "smooth",
                    }),
                60,
              );
            }}
          >
            <Map size={17} />
            Open the Traveluxe Atlas
          </Button>
        </div>
      </ImageHero>
      <section
        className="section destination-collection-section"
        id="destination-collection"
      >
        <div className="container">
          <DestinationSearch
            search={search}
            onSearch={setSearch}
            country={country}
            onCountry={setCountry}
            region={region}
            onRegion={setRegion}
            category={category}
            onCategory={setCategory}
          />
          <div className="results-bar">
            <p>
              <strong>{results.length}</strong> extraordinary destinations
            </p>
            <div className="collection-results-tools">
              <label>
                Sort by
                <select
                  aria-label="Sort destinations"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="popular">Our favorites</option>
                  <option value="az">Name: A to Z</option>
                  <option value="price">Sample budget: low to high</option>
                </select>
              </label>
              <ViewToggle value={view} onChange={setView} atlas />
            </div>
          </div>
          {results.length ? (
            view === "atlas" ? (
              <DestinationAtlas items={results} region={region} />
            ) : (
              <DestinationGrid
                items={results.slice((page - 1) * 12, page * 12)}
              />
            )
          ) : (
            <EmptyState
              action={
                <button className="btn btn-outline" onClick={reset}>
                  Reset filters
                </button>
              }
            />
          )}
          {view !== "atlas" && (
            <Pagination
              page={page}
              total={Math.ceil(results.length / 12)}
              onChange={(p) => {
                setPage(p);
                document.querySelector(".destination-search")?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches
                    ? "auto"
                    : "smooth",
                  block: "start",
                });
              }}
            />
          )}
          <DemoNotice />
        </div>
      </section>
    </div>
  );
}

export function DestinationDetail() {
  const { id } = useParams();
  const d = destinations.find((d) => d.id === id);
  const { addRecent } = useTravel();
  usePageMeta(
    d ? `Discover ${d.name}` : "Destination Not Found",
    d?.description,
  );
  useEffect(() => {
    if (d) addRecent(d.id);
  }, [d, addRecent]);
  if (!d) return <NotFound />;
  const destinationTours = tours.filter((t) => t.destinationId === d.id);
  const destinationHotels = hotels.filter((h) => h.destinationId === d.id);
  return (
    <>
      <ImageHero
        image={d.image}
        eyebrow={`${d.country} / ${d.region}`}
        title={d.name}
        description={d.description}
      >
        <div className="detail-hero-actions">
          <LinkButton to={`/planner?destination=${d.id}`} variant="turquoise">
            Plan Your Trip
            <ArrowRight size={17} />
          </LinkButton>
          <WishlistButton type="destination" id={d.id} />
        </div>
      </ImageHero>
      <div className="container">
        <div className="destination-facts">
          <div>
            <CalendarDays />
            <span>
              Best time to visit<strong>{d.bestTime}</strong>
            </span>
          </div>
          <div>
            <Globe2 />
            <span>
              Region<strong>{d.region}</strong>
            </span>
          </div>
          <div>
            <Languages />
            <span>
              Local language<strong>{d.language}</strong>
            </span>
          </div>
          <div>
            <Coins />
            <span>
              Currency<strong>{d.currency}</strong>
            </span>
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="destination-intro">
            <div>
              <p className="eyebrow">A place to feel, not just see</p>
              <h2>A little closer to {d.name}.</h2>
            </div>
            <p>
              {d.description} Discover a place best explored at your own pace,
              where memorable moments unfold between the landmarks. From
              local-led experiences to beautiful stays, this sample destination
              guide brings your next adventure into focus.
            </p>
          </div>
          <TourGallery images={d.gallery} title={d.name} />
          <div className="three-grid attraction-grid">
            {d.attractions.map((a, i) => (
              <div key={a}>
                <span className="attraction-number">0{i + 1}</span>
                <h3>{a}</h3>
                <p>
                  Make time for a fresh perspective on one of {d.name}'s
                  most-loved places. Explore independently or with a local host.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container destination-planning-grid">
          <div>
            <SectionHeading
              eyebrow="Get to the heart of a place"
              title="Small moments, lasting memories."
            />
            <CheckList items={d.activities} />
            <h3 className="subheading">A little local knowledge</h3>
            <CheckList items={d.tips} />
          </div>
          <aside className="budget-preview">
            <p className="eyebrow">Imagine your escape</p>
            <h3>A thoughtfully planned budget.</h3>
            <p>
              Illustrative 7-day budget, per person, excluding international
              flights.
            </p>
            <dl>
              <div>
                <dt>Comfortable accommodation</dt>
                <dd>{money(Math.round(d.price * 0.45))}</dd>
              </div>
              <div>
                <dt>Food & local flavors</dt>
                <dd>{money(Math.round(d.price * 0.2))}</dd>
              </div>
              <div>
                <dt>Getting around</dt>
                <dd>{money(Math.round(d.price * 0.15))}</dd>
              </div>
              <div>
                <dt>Experiences & discovery</dt>
                <dd>{money(Math.round(d.price * 0.2))}</dd>
              </div>
              <div className="budget-total">
                <dt>Sample estimate</dt>
                <dd>{money(d.price)}</dd>
              </div>
            </dl>
            <LinkButton to="/budget" variant="outline">
              Make It Your Own
              <ArrowRight size={17} />
            </LinkButton>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Your journey, considered"
            title={`Discover ${d.name} with us.`}
            action={
              <Link to={`/tours?destination=${d.name}`} className="text-link">
                Explore sample tours
                <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="three-grid">
            {destinationTours.map((t) => (
              <TourCard key={t.id} tour={t} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-topless">
        <div className="container">
          <SectionHeading
            eyebrow="Somewhere special to stay"
            title="Make yourself at home."
          />
          <div className="three-grid">
            {destinationHotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
          <DemoNotice />
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container">
          <SectionHeading
            eyebrow="Let your curiosity wander"
            title="A little more inspiration."
          />
          <DestinationGrid
            items={destinations
              .filter((x) => x.id !== d.id && x.region === d.region)
              .slice(0, 3)}
          />
        </div>
      </section>
      <section className="destination-final">
        <div className="container">
          <h2>Your {d.name} story starts here.</h2>
          <LinkButton to={`/planner?destination=${d.id}`}>
            Plan Your Trip
            <ArrowRight size={18} />
          </LinkButton>
        </div>
      </section>
    </>
  );
}
