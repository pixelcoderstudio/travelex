import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Plane } from "lucide-react";
import { destinations } from "../data/destinations";
import { money } from "../data/config";
import { DemoNotice, LinkButton, PageIntro } from "../components/ui";
import TravelSearch from "../components/TravelSearch";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Flights() {
  usePageMeta("Flight Search Demonstration");
  const [params] = useSearchParams();
  const [sort, setSort] = useState("price");
  const d =
    destinations.find((d) => d.name === params.get("destination")) ||
    destinations[0];
  const flights = [
    {
      name: "Azure Air (fictional)",
      time: "09:30",
      arrival: "18:45",
      duration: "9h 15m",
      price: 620,
    },
    {
      name: "Horizon Airways (fictional)",
      time: "13:15",
      arrival: "23:45",
      duration: "10h 30m",
      price: 545,
    },
    {
      name: "Wanderer Airlines (fictional)",
      time: "21:00",
      arrival: "08:15 +1",
      duration: "11h 15m",
      price: 495,
    },
  ].sort((a, b) =>
    sort === "price" ? a.price - b.price : a.time.localeCompare(b.time),
  );
  return (
    <>
      <PageIntro
        eyebrow="Flight search, imagined"
        title="A little closer to takeoff."
        description="Explore a purely illustrative flight search. No airline data, real schedules, ticketing, or live fares are connected."
      />
      <TravelSearch />
      <section className="section">
        <div className="container flight-results">
          <DemoNotice>
            Fictional airlines, routes, times, journey durations, and prices.
            Not flight offers. No tickets can be purchased or reserved.
          </DemoNotice>
          <div className="results-bar">
            <p>
              London (sample origin) <ArrowRight size={16} />
              {d.name} / {params.get("departure") || "Flexible dates"} /{" "}
              {params.get("travelers") || 2} travelers
            </p>
            <label>
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort sample flights"
              >
                <option value="price">Sample price</option>
                <option value="time">Departure time</option>
              </select>
            </label>
          </div>
          {flights.map((f) => (
            <article className="flight-row" key={f.name}>
              <div className="flight-airline">
                <Plane size={27} strokeWidth={1.2} />
                <div>
                  <h3>{f.name}</h3>
                  <span>Economy / Sample route</span>
                </div>
              </div>
              <div>
                <strong>{f.time}</strong>
                <span>London</span>
              </div>
              <div className="flight-route">
                <span>{f.duration}</span>
                <div>
                  <span />
                  <Plane size={16} />
                </div>
                <small>Illustrative itinerary</small>
              </div>
              <div>
                <strong>{f.arrival}</strong>
                <span>{d.name}</span>
              </div>
              <div>
                <strong>{money(f.price)}</strong>
                <span>Sample, per traveler</span>
              </div>
              <LinkButton to={`/planner?destination=${d.id}`} variant="outline">
                Plan My Trip
                <ArrowRight size={15} />
              </LinkButton>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
