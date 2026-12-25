import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  BedDouble,
  CalendarDays,
  Compass,
  Luggage,
  MapPin,
  Plane,
  Search,
  UsersRound,
} from "lucide-react";
import { destinations } from "../data/destinations";
import { today } from "../data/config";
import { useTravel } from "../context/TravelContext";

const tabs = [
  { name: "Tours", icon: Compass },
  { name: "Hotels", icon: BedDouble },
  { name: "Holiday Packages", icon: Luggage },
  { name: "Flights Demo", icon: Plane },
];

export default function TravelSearch() {
  const [tab, setTab] = useState("Tours");
  const [destination, setDestination] = useState("");
  const [departure, setDeparture] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();
  const { notify } = useTravel();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (departure) params.set("departure", departure);
    if (returnDate) params.set("return", returnDate);
    params.set("travelers", travelers);
    if (category) params.set("category", category);
    if (tab === "Flights Demo") {
      navigate(`/flights?${params}`);
      return;
    }
    notify(
      "Showing sample journeys. Dates do not reflect live availability.",
      "info",
    );
    navigate(`/${tab === "Hotels" ? "hotels" : "tours"}?${params}`);
  };
  return (
    <section
      className="travel-search-section"
      aria-label="Find your next journey"
    >
      <div className="container">
        <div className="travel-search">
          <div
            className="search-tabs"
            role="tablist"
            aria-label="Travel search category"
          >
            {tabs.map((t) => (
              <button
                id={`tab-${t.name.replace(/\s/g, "")}`}
                role="tab"
                aria-selected={tab === t.name}
                aria-controls="travel-search-panel"
                key={t.name}
                onClick={() => setTab(t.name)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    const next =
                      (tabs.findIndex((t) => t.name === tab) +
                        (e.key === "ArrowRight" ? 1 : -1) +
                        tabs.length) %
                      tabs.length;
                    setTab(tabs[next].name);
                    document
                      .getElementById(
                        `tab-${tabs[next].name.replace(/\s/g, "")}`,
                      )
                      ?.focus();
                  }
                }}
                tabIndex={tab === t.name ? 0 : -1}
              >
                <t.icon size={17} />
                {t.name}
                {tab === t.name && (
                  <motion.span
                    className="search-tab-indicator"
                    layoutId="search-tab-underline"
                    transition={{ duration: 0.25 }}
                  />
                )}
              </button>
            ))}
            <span className="search-tabs-note">
              Your next great story begins here.
            </span>
          </div>
          <form
            id="travel-search-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab.replace(/\s/g, "")}`}
            className="search-fields"
            onSubmit={submit}
          >
            <label className="search-widget-field destination-field">
              <span>
                <MapPin size={16} />
                Where to?
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                aria-label="Destination"
              >
                <option value="">Choose your destination</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}, {d.country}
                  </option>
                ))}
              </select>
            </label>
            <label className="search-widget-field">
              <span>
                <CalendarDays size={16} />
                Departure
              </span>
              <input
                aria-label="Departure date"
                type="date"
                min={today()}
                value={departure}
                onChange={(e) => {
                  setDeparture(e.target.value);
                  if (returnDate && e.target.value > returnDate)
                    setReturnDate(e.target.value);
                }}
              />
            </label>
            <label className="search-widget-field">
              <span>
                <CalendarDays size={16} />
                Return
              </span>
              <input
                aria-label="Return date"
                type="date"
                min={departure || today()}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </label>
            <label className="search-widget-field travelers-search">
              <span>
                <UsersRound size={16} />
                Travelers
              </span>
              <select
                aria-label="Number of travelers"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1} {i === 0 ? "traveler" : "travelers"}
                  </option>
                ))}
              </select>
            </label>
            <label className="search-widget-field category-search">
              <span>
                <Compass size={16} />
                Travel style
              </span>
              <select
                aria-label="Travel category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Any adventure</option>
                <option>Beach Holidays</option>
                <option>Adventure Tours</option>
                <option>Luxury Escapes</option>
                <option>Family Vacations</option>
                <option>Cultural Tours</option>
              </select>
            </label>
            <button type="submit" className="btn btn-primary search-submit">
              <Search size={19} />
              <span>Find My Escape</span>
            </button>
          </form>
          <p className="search-disclaimer">
            Thoughtfully curated inspiration. Sample results only, not live
            availability.
          </p>
        </div>
      </div>
    </section>
  );
}
