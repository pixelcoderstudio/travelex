import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Check,
  Download,
  GripVertical,
  MapPin,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { destinations } from "../data/destinations";
import { experiences } from "../data/experiences";
import type { PlanActivity, PlanDay, Trip } from "../data/types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { usePageMeta } from "../hooks/usePageMeta";
import { useTravel } from "../context/TravelContext";
import { Button, DemoNotice, PageIntro } from "../components/ui";
import { TravelDatePicker } from "../components/Forms";

const uid = () => Math.random().toString(36).slice(2, 10);
function createTrip(destinationId = "bali", activityId = ""): Trip {
  const d = destinations.find((d) => d.id === destinationId) || destinations[0];
  const experience = experiences.find((e) => e.id === activityId);
  return {
    id: uid(),
    name: `My ${d.name} escape`,
    destinations: [d.name],
    startDate: "",
    endDate: "",
    updatedAt: new Date().toISOString(),
    days: Array.from({ length: 3 }, (_, i) => ({
      id: uid(),
      destination: d.name,
      notes: "",
      activities:
        i === 0 && experience
          ? [
              {
                id: uid(),
                name: experience.name,
                time: "10:00",
                notes:
                  "Added from the experience collection. Demonstration only.",
              },
            ]
          : i === 0
            ? [
                {
                  id: uid(),
                  name: "Arrive, settle in & explore",
                  time: "14:00",
                  notes: "Leave a little room for discovery.",
                },
              ]
            : [],
    })),
  };
}

export function ItineraryDay({
  day,
  index,
  tripDestinations,
  onChange,
  onRemove,
  removable,
  date,
}: {
  day: PlanDay;
  index: number;
  tripDestinations: string[];
  onChange: (day: PlanDay) => void;
  onRemove: () => void;
  removable: boolean;
  date: string;
}) {
  const [activity, setActivity] = useState("");
  const [custom, setCustom] = useState("");
  const [time, setTime] = useState("10:00");
  const localExperiences = experiences.filter(
    (e) => e.destination === day.destination,
  );
  const addActivity = (event: FormEvent) => {
    event.preventDefault();
    const name = activity === "custom" || !activity ? custom.trim() : activity;
    if (name.length < 2) return;
    onChange({
      ...day,
      activities: [...day.activities, { id: uid(), name, time, notes: "" }],
    });
    setActivity("");
    setCustom("");
  };
  const updateActivity = (id: string, changes: Partial<PlanActivity>) =>
    onChange({
      ...day,
      activities: day.activities.map((a) =>
        a.id === id ? { ...a, ...changes } : a,
      ),
    });
  const reorder = (i: number, direction: number) => {
    const list = [...day.activities];
    [list[i], list[i + direction]] = [list[i + direction], list[i]];
    onChange({ ...day, activities: list });
  };
  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      className="itinerary-day"
    >
      <div className="day-heading">
        <div className="day-number">
          <span>DAY</span>
          <strong>{String(index + 1).padStart(2, "0")}</strong>
        </div>
        <div>
          <h3>{date || "A day of possibilities"}</h3>
          <label className="day-destination">
            <MapPin size={14} />
            <select
              aria-label={`Day ${index + 1} destination`}
              value={day.destination}
              onChange={(e) =>
                onChange({ ...day, destination: e.target.value })
              }
            >
              {tripDestinations.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
        </div>
        <button
          className="icon-button day-remove"
          disabled={!removable}
          onClick={onRemove}
          aria-label={`Remove day ${index + 1}`}
        >
          <Trash2 size={16} />
        </button>
      </div>
      <div className="day-content">
        <AnimatePresence mode="popLayout">
          {day.activities.map((a, i) => (
            <motion.div
              className="itinerary-activity"
              key={a.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 15 }}
            >
              <GripVertical size={17} className="activity-grip" />
              <input
                className="activity-time"
                type="time"
                aria-label={`Time for ${a.name}`}
                value={a.time}
                onChange={(e) => updateActivity(a.id, { time: e.target.value })}
              />
              <div className="activity-info">
                <input
                  aria-label={`Activity name for day ${index + 1}`}
                  className="activity-name"
                  value={a.name}
                  maxLength={150}
                  onChange={(e) =>
                    updateActivity(a.id, { name: e.target.value })
                  }
                />
                <input
                  className="activity-note"
                  aria-label={`Notes for ${a.name}`}
                  value={a.notes}
                  maxLength={500}
                  onChange={(e) =>
                    updateActivity(a.id, { notes: e.target.value })
                  }
                  placeholder="Add a little detail..."
                />
              </div>
              <div className="activity-actions">
                <button
                  disabled={i === 0}
                  aria-label={`Move ${a.name} earlier`}
                  onClick={() => reorder(i, -1)}
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  disabled={i === day.activities.length - 1}
                  aria-label={`Move ${a.name} later`}
                  onClick={() => reorder(i, 1)}
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  aria-label={`Remove ${a.name}`}
                  onClick={() =>
                    onChange({
                      ...day,
                      activities: day.activities.filter((x) => x.id !== a.id),
                    })
                  }
                >
                  <X size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {day.activities.length === 0 && (
          <p className="day-empty">An open day. A world of possibilities.</p>
        )}
        <form onSubmit={addActivity} className="add-activity-form">
          <select
            aria-label={`Choose an activity for day ${index + 1}`}
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
          >
            <option value="">Add an activity...</option>
            {localExperiences.map((e) => (
              <option key={e.id} value={e.name}>
                {e.name}
              </option>
            ))}
            <option value="Discover local attractions">
              Discover local attractions
            </option>
            <option value="A leisurely local lunch">
              A leisurely local lunch
            </option>
            <option value="An afternoon at your own pace">
              An afternoon at your own pace
            </option>
            <option value="custom">Write my own activity</option>
          </select>
          <input
            type="time"
            aria-label={`New activity time for day ${index + 1}`}
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <button
            type="submit"
            className="icon-button"
            aria-label={`Add activity to day ${index + 1}`}
            disabled={!activity && custom.trim().length < 2}
          >
            <Plus size={18} />
          </button>
          {activity === "custom" && (
            <input
              className="custom-activity-input"
              placeholder="What would you love to do?"
              aria-label="Custom activity name"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              minLength={2}
              maxLength={150}
              required
            />
          )}
        </form>
        <label className="day-note-label">
          <span>Notes for the day</span>
          <textarea
            value={day.notes}
            onChange={(e) => onChange({ ...day, notes: e.target.value })}
            placeholder="A cafe to find, a little reminder, a place to get lost..."
            rows={2}
            maxLength={2000}
          />
        </label>
      </div>
    </motion.section>
  );
}

export function ItineraryBuilder() {
  const [params] = useSearchParams();
  const { trips, saveTrip, deleteTrip, notify } = useTravel();
  const requestedTrip = trips.find((t) => t.id === params.get("trip"));
  const [storedDraft, setStoredDraft] = useLocalStorage<Trip>(
    "planner-draft",
    createTrip(),
  );
  const [trip, setTripState] = useState<Trip>(
    () =>
      requestedTrip ||
      (params.has("destination") || params.has("activity")
        ? createTrip(
            params.get("destination") || "bali",
            params.get("activity") || "",
          )
        : storedDraft),
  );
  const [newDestination, setNewDestination] = useState("");
  const setTrip = (value: Trip) => setTripState(value);
  const update = (changes: Partial<Trip>) =>
    setTripState((current) => ({ ...current, ...changes }));
  useEffect(() => setStoredDraft(trip), [trip, setStoredDraft]);
  const dateFor = (index: number) => {
    if (!trip.startDate) return "";
    const date = new Date(`${trip.startDate}T12:00:00`);
    date.setDate(date.getDate() + index);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      weekday: "short",
    });
  };
  const buildDays = () => {
    if (!trip.startDate || !trip.endDate) {
      notify("Select your departure and return dates first.", "info");
      return;
    }
    const count =
      Math.round(
        (new Date(trip.endDate).getTime() -
          new Date(trip.startDate).getTime()) /
          86400000,
      ) + 1;
    if (count < 1 || count > 30) {
      notify("Choose a journey between 1 and 30 days for this demo.", "error");
      return;
    }
    if (
      count < trip.days.length &&
      !window.confirm(
        "This will remove days beyond your chosen dates. Continue?",
      )
    )
      return;
    update({
      days: Array.from(
        { length: count },
        (_, i) =>
          trip.days[i] || {
            id: uid(),
            destination: trip.destinations[0],
            notes: "",
            activities: [],
          },
      ),
    });
    notify(`${count} days, ready to make your own.`);
  };
  const addDestination = () => {
    if (!newDestination || trip.destinations.includes(newDestination)) return;
    update({ destinations: [...trip.destinations, newDestination] });
    setNewDestination("");
  };
  const removeDestination = (name: string) => {
    if (trip.destinations.length === 1) return;
    const remaining = trip.destinations.filter((d) => d !== name);
    update({
      destinations: remaining,
      days: trip.days.map((d) =>
        d.destination === name ? { ...d, destination: remaining[0] } : d,
      ),
    });
  };
  const save = () => {
    if (!trip.name.trim()) {
      notify("Give your journey a name before saving.", "error");
      return;
    }
    const updated = {
      ...trip,
      name: trip.name.trim(),
      updatedAt: new Date().toISOString(),
    };
    setTrip(updated);
    saveTrip(updated);
  };
  const download = () => {
    const text = `${trip.name}\nTraveluxe - Personal itinerary, not a booking\n${trip.startDate || "Flexible departure"} - ${trip.endDate || "Flexible return"}\n${trip.destinations.join(" / ")}\n\n${trip.days.map((day, i) => `DAY ${i + 1} - ${day.destination}\n${day.activities.map((a) => `${a.time}  ${a.name}${a.notes ? `\n  ${a.notes}` : ""}`).join("\n")}\n${day.notes ? `Notes: ${day.notes}` : ""}`).join("\n\n")}\n\nAll experiences are sample suggestions. No reservations have been made.`;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${trip.name.replace(/[^a-z0-9]/gi, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Your itinerary is ready to take with you.");
  };
  const plannedDays = trip.days.filter(
    (day) => day.activities.length > 0,
  ).length;
  const planningProgress = trip.days.length
    ? Math.round((plannedDays / trip.days.length) * 100)
    : 0;
  return (
    <div className="planner-layout">
      <aside className="planner-sidebar">
        <div className="planner-settings">
          <p className="eyebrow">Make room for possibility</p>
          <h2>Your journey, your way.</h2>
          <label className="field">
            <span>Give your journey a name</span>
            <input
              value={trip.name}
              onChange={(e) => update({ name: e.target.value })}
              maxLength={100}
            />
          </label>
          <div className="field">
            <span>Your destinations</span>
            <div className="planner-destinations">
              {trip.destinations.map((d) => (
                <span key={d}>
                  <MapPin size={13} />
                  {d}
                  <button
                    disabled={trip.destinations.length === 1}
                    onClick={() => removeDestination(d)}
                    aria-label={`Remove ${d} from trip`}
                  >
                    <X size={13} />
                  </button>
                </span>
              ))}
            </div>
            <div className="add-destination">
              <select
                aria-label="Add a destination"
                value={newDestination}
                onChange={(e) => setNewDestination(e.target.value)}
              >
                <option value="">Add somewhere new...</option>
                {destinations
                  .filter((d) => !trip.destinations.includes(d.name))
                  .map((d) => (
                    <option key={d.id}>{d.name}</option>
                  ))}
              </select>
              <button
                onClick={addDestination}
                aria-label="Add destination"
                disabled={!newDestination}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
          <TravelDatePicker
            start={trip.startDate}
            end={trip.endDate}
            onStart={(v) => update({ startDate: v })}
            onEnd={(v) => update({ endDate: v })}
          />
          <button className="text-link" onClick={buildDays}>
            <CalendarDays size={15} />
            Build days from my dates
          </button>
          <div className="planner-summary">
            <div>
              <strong>{trip.days.length}</strong>
              <span>unforgettable days</span>
            </div>
            <div>
              <strong>
                {trip.days.reduce((n, day) => n + day.activities.length, 0)}
              </strong>
              <span>little adventures</span>
            </div>
          </div>
          <Button onClick={save}>
            <Save size={16} />
            Save My Journey
          </Button>
          <Button variant="outline" onClick={download}>
            <Download size={16} />
            Download Itinerary
          </Button>
          <Link className="text-link" to={`/budget?days=${trip.days.length}`}>
            Plan your travel budget
            <ArrowRight size={16} />
          </Link>
          <p className="form-reassurance">
            <Check size={13} />
            Draft changes stay in this browser.
          </p>
        </div>
        <div className="saved-trips-panel">
          <h3>
            Your saved journeys <span>{trips.length}</span>
          </h3>
          {trips.length ? (
            trips.map((t) => (
              <div className="saved-trip-row" key={t.id}>
                <button
                  onClick={() => {
                    setTrip(t);
                    notify("Your saved journey is open.");
                  }}
                >
                  <strong>{t.name}</strong>
                  <span>
                    {t.days.length} days / {t.destinations.join(", ")}
                  </span>
                </button>
                <button
                  className="icon-button"
                  aria-label={`Delete ${t.name}`}
                  onClick={() => {
                    if (window.confirm(`Remove "${t.name}" from this browser?`))
                      deleteTrip(t.id);
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          ) : (
            <p>Your next beautiful plan belongs here.</p>
          )}
          <button
            className="text-link"
            onClick={() => {
              if (
                window.confirm(
                  "Start a fresh draft? Save your current journey first if you want to keep it.",
                )
              )
                setTrip(createTrip());
            }}
          >
            <Plus size={15} />
            Start a fresh journey
          </button>
        </div>
      </aside>
      <div className="itinerary-builder">
        <div
          className="planner-progress-card"
          aria-label={`${planningProgress} percent of itinerary days have activities`}
        >
          <div
            className="planner-progress-ring"
            role="img"
            aria-label={`${planningProgress} percent planned`}
          >
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="26" />
              <motion.circle
                cx="32"
                cy="32"
                r="26"
                pathLength={planningProgress / 100}
                initial={false}
                animate={{ pathLength: planningProgress / 100 }}
                transition={{ duration: 0.45 }}
              />
            </svg>
            <strong>{planningProgress}%</strong>
          </div>
          <div>
            <p className="eyebrow">Journey momentum</p>
            <h3>
              {plannedDays} of {trip.days.length} days have a little plan
            </h3>
            <p>Add activities, notes, or a new day. Everything stays local.</p>
          </div>
        </div>
        <div className="itinerary-top">
          <div>
            <p className="eyebrow">A little structure. Plenty of freedom.</p>
            <h2>{trip.name || "My beautiful journey"}</h2>
          </div>
          <span>{trip.days.length} days</span>
        </div>
        <p className="itinerary-instructions">
          Choose a day, add a little adventure, and make it yours. Use the
          arrows to reorder activities.
        </p>
        <AnimatePresence initial={false}>
          {trip.days.map((day, i) => (
            <ItineraryDay
              key={day.id}
              day={day}
              index={i}
              date={dateFor(i)}
              tripDestinations={trip.destinations}
              removable={trip.days.length > 1}
              onChange={(value) =>
                update({
                  days: trip.days.map((d) => (d.id === value.id ? value : d)),
                })
              }
              onRemove={() =>
                update({ days: trip.days.filter((d) => d.id !== day.id) })
              }
            />
          ))}
        </AnimatePresence>
        <button
          className="add-day-button"
          onClick={() =>
            update({
              days: [
                ...trip.days,
                {
                  id: uid(),
                  destination: trip.destinations[0],
                  notes: "",
                  activities: [],
                },
              ],
            })
          }
          disabled={trip.days.length >= 30}
        >
          <Plus size={19} />
          Another day, another possibility
        </button>
        <DemoNotice compact>
          Itineraries are personal planning notes, not bookings. Saved only on
          this browser and device. Download a copy before clearing browser data.
        </DemoNotice>
      </div>
    </div>
  );
}

export default function Planner() {
  usePageMeta("Your Personal Trip Planner");
  return (
    <>
      <PageIntro
        eyebrow="The beginning of something beautiful"
        title="Dream it. Plan it. Make it yours."
        description="Your places, your pace, your perfect little moments. Bring them all together in one thoughtful itinerary."
      />
      <section className="section">
        <div className="container">
          <ItineraryBuilder />
        </div>
      </section>
    </>
  );
}
