import { Link } from "react-router-dom";
import { ArrowRight, Heart, Map, Sparkles, UserRound } from "lucide-react";
import { destinations } from "../data/destinations";
import { tours } from "../data/tours";
import { hotels } from "../data/hotels";
import { useTravel } from "../context/TravelContext";
import { Reveal } from "./ui";

type BoardItem = { type: string; name: string; image: string; to: string };

export default function TravelBoard() {
  const { profile, trips, wishlist, recent, preferences } = useTravel();
  const latestTrip = trips[0];
  const recentPlaces = recent
    .map((id) => destinations.find((d) => d.id === id))
    .filter((d): d is (typeof destinations)[number] => !!d)
    .slice(0, 3);
  const saved = wishlist
    .slice(0, 4)
    .map((item): BoardItem | null => {
      if (item.type === "destination") {
        const destination = destinations.find((d) => d.id === item.id);
        return destination
          ? {
              type: "Destination",
              name: destination.name,
              image: destination.image,
              to: `/destinations/${destination.id}`,
            }
          : null;
      }
      if (item.type === "tour") {
        const tour = tours.find((t) => t.id === item.id);
        return tour
          ? {
              type: "Journey",
              name: tour.name,
              image: tour.image,
              to: `/tours/${tour.id}`,
            }
          : null;
      }
      const hotel = hotels.find((h) => h.id === item.id);
      return hotel
        ? {
            type: "Stay",
            name: hotel.name,
            image: hotel.image,
            to: `/hotels/${hotel.id}`,
          }
        : null;
    })
    .filter((x): x is BoardItem => !!x);
  const plannedDays = latestTrip
    ? latestTrip.days.filter((day) => day.activities.length > 0).length
    : 0;
  const progress = latestTrip?.days.length
    ? Math.round((plannedDays / latestTrip.days.length) * 100)
    : 0;
  return (
    <section
      className="section travel-board-section"
      aria-labelledby="travel-board-title"
    >
      <div className="container">
        <Reveal className="travel-board-heading">
          <div>
            <p className="eyebrow">Your little travel board</p>
            <h2 id="travel-board-title">
              Everything worth <em>remembering.</em>
            </h2>
          </div>
          <p>
            {profile
              ? `Welcome back, ${profile.name.split(" ")[0]}. Your local plans and saved inspiration live here.`
              : "Saved in this browser: daydreams, journeys, stays, and little plans."}
          </p>
        </Reveal>
        <div className="travel-board-grid">
          <Reveal className="board-card board-plan">
            <div className="board-card-icon">
              <Map size={24} strokeWidth={1.2} />
            </div>
            {latestTrip ? (
              <>
                <span className="board-card-label">Latest saved journey</span>
                <h3>{latestTrip.name}</h3>
                <p>
                  {latestTrip.days.length} days /{" "}
                  {latestTrip.destinations.join(", ")}
                </p>
                <div
                  className="board-progress"
                  role="img"
                  aria-label={`${progress} percent of days have planned activities`}
                >
                  <div className="board-progress-ring">
                    <svg viewBox="0 0 44 44" aria-hidden="true">
                      <circle cx="22" cy="22" r="18" />
                      <circle
                        cx="22"
                        cy="22"
                        r="18"
                        style={{ strokeDasharray: `${progress} 100` }}
                      />
                    </svg>
                    <strong>{progress}%</strong>
                  </div>
                  <span>
                    {plannedDays} of {latestTrip.days.length} days planned
                  </span>
                </div>
                <Link
                  className="text-link"
                  to={`/planner?trip=${latestTrip.id}`}
                >
                  Continue planning
                  <ArrowRight size={15} />
                </Link>
              </>
            ) : (
              <>
                <span className="board-card-label">Your next plan</span>
                <h3>No saved journey yet.</h3>
                <p>Build a day-by-day itinerary and keep it in this browser.</p>
                <Link className="text-link" to="/planner">
                  Start a little adventure
                  <ArrowRight size={15} />
                </Link>
              </>
            )}
          </Reveal>
          <Reveal className="board-card board-saved">
            <div className="board-card-icon">
              <Heart size={24} strokeWidth={1.2} />
            </div>
            <span className="board-card-label">
              Wishlist / {wishlist.length} saved
            </span>
            <div className="board-thumbs">
              {saved.length ? (
                saved.map((item) => (
                  <Link
                    key={`${item.type}-${item.name}`}
                    to={item.to}
                    aria-label={`Open saved ${item.type.toLowerCase()}: ${item.name}`}
                    title={item.name}
                  >
                    <img src={item.image} alt="" loading="lazy" />
                    <span>{item.type}</span>
                  </Link>
                ))
              ) : (
                <p className="board-empty">
                  Tap any heart while exploring. It will appear here.
                </p>
              )}
            </div>
            <Link className="text-link" to="/wishlist">
              Open wishlist
              <ArrowRight size={15} />
            </Link>
          </Reveal>
          <Reveal className="board-card board-recent">
            <div className="board-card-icon">
              <Sparkles size={24} strokeWidth={1.2} />
            </div>
            <span className="board-card-label">Recently discovered</span>
            <div className="board-recent-list">
              {recentPlaces.length ? (
                recentPlaces.map((place) => (
                  <Link key={place.id} to={`/destinations/${place.id}`}>
                    <img
                      src={place.image}
                      alt={`${place.name}, ${place.country}`}
                      loading="lazy"
                    />
                    <span>
                      <strong>{place.name}</strong>
                      <small>{place.country}</small>
                    </span>
                  </Link>
                ))
              ) : (
                <p className="board-empty">
                  Open a destination and it will wait for you here.
                </p>
              )}
            </div>
          </Reveal>
          <Reveal className="board-card board-preferences">
            <div className="board-card-icon">
              <UserRound size={24} strokeWidth={1.2} />
            </div>
            <span className="board-card-label">Your demo preferences</span>
            <dl>
              <div>
                <dt>Travel style</dt>
                <dd>{preferences.travelStyle}</dd>
              </div>
              <div>
                <dt>Usual party</dt>
                <dd>
                  {preferences.travelers}{" "}
                  {preferences.travelers === 1 ? "traveler" : "travelers"}
                </dd>
              </div>
              <div>
                <dt>Newsletter</dt>
                <dd>
                  {preferences.newsletter
                    ? "Inspiration wanted"
                    : "Not selected"}
                </dd>
              </div>
            </dl>
            <Link className="text-link" to="/account">
              {profile ? "Open your demo profile" : "Open demo account"}
              <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
