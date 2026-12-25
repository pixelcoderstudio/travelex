import { useId, useState, type FormEvent } from "react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { destinations } from "../data/destinations";
import { tours } from "../data/tours";
import { today } from "../data/config";
import { useTravel } from "../context/TravelContext";
import { Button, DemoNotice, TravelerSelector } from "./ui";

export function TravelDatePicker({
  start,
  end,
  onStart,
  onEnd,
  required = false,
  startLabel = "Departure date",
  endLabel = "Return date",
}: {
  start: string;
  end: string;
  onStart: (s: string) => void;
  onEnd: (s: string) => void;
  required?: boolean;
  startLabel?: string;
  endLabel?: string;
}) {
  return (
    <div className="date-fields">
      <label className="field">
        <span>{startLabel}</span>
        <div className="date-input">
          <input
            type="date"
            aria-label={startLabel}
            value={start}
            min={today()}
            onChange={(e) => {
              onStart(e.target.value);
              if (end && e.target.value > end) onEnd(e.target.value);
            }}
            required={required}
          />
          <CalendarDays size={16} />
        </div>
      </label>
      <label className="field">
        <span>{endLabel}</span>
        <div className="date-input">
          <input
            type="date"
            aria-label={endLabel}
            value={end}
            min={start || today()}
            onChange={(e) => onEnd(e.target.value)}
            required={required}
          />
          <CalendarDays size={16} />
        </div>
      </label>
    </div>
  );
}

export function BookingInquiryForm({
  initialDestination = "",
  initialPackage = "",
  room = "",
  compact = false,
  mode = "booking",
  selection,
}: {
  initialDestination?: string;
  initialPackage?: string;
  room?: string;
  compact?: boolean;
  mode?: "booking" | "contact";
  selection?: {
    travelers: number;
    start: string;
    end: string;
    onTravelers: (value: number) => void;
    onStart: (value: string) => void;
    onEnd: (value: string) => void;
    maxTravelers?: number;
  };
}) {
  const { notify } = useTravel();
  const [destination, setDestination] = useState(initialDestination);
  const [localTravelers, setLocalTravelers] = useState(2);
  const [localStart, setLocalStart] = useState("");
  const [localEnd, setLocalEnd] = useState("");
  const travelers = selection?.travelers ?? localTravelers;
  const setTravelers = selection?.onTravelers ?? setLocalTravelers;
  const start = selection?.start ?? localStart;
  const setStart = selection?.onStart ?? setLocalStart;
  const end = selection?.end ?? localEnd;
  const setEnd = selection?.onEnd ?? setLocalEnd;
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const id = useId();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    if (name.length < 2) {
      setError("Please enter a full name with at least two characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (phone && !/^[+()\d\s.-]{7,22}$/.test(phone)) {
      setError("Please enter a valid phone number, or leave it blank.");
      return;
    }
    if (mode === "booking" && start && end && end < start) {
      setError("Your return date must be on or after departure.");
      return;
    }
    if (room && start && end && end <= start) {
      setError(
        "Choose a check-out date at least one night after check-in. This remains a demonstration only.",
      );
      return;
    }
    setError("");
    setSubmitted(true);
    notify(
      mode === "booking"
        ? "Demo inquiry complete. Nothing was sent or booked."
        : "Demo message complete. Nothing was sent.",
    );
  };
  if (submitted)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={45} strokeWidth={1.3} />
        <h3>A beautiful journey starts with an idea.</h3>
        <p>
          Your demonstration {mode === "booking" ? "inquiry" : "message"} is
          complete. No personal information was saved or sent, and no{" "}
          {room ? "room" : "travel"} reservation was made.
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Create another demo inquiry
          <ArrowRight size={16} />
        </Button>
      </div>
    );
  return (
    <form
      className={`inquiry-form ${compact ? "compact-form" : ""}`}
      onSubmit={submit}
      aria-label={
        mode === "booking"
          ? "Booking inquiry demonstration"
          : "Contact form demonstration"
      }
    >
      <div className="form-grid">
        <label className="field">
          <span>
            Full name <b>*</b>
          </span>
          <input
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            required
            minLength={2}
            maxLength={100}
            aria-describedby={error ? `${id}-error` : undefined}
          />
        </label>
        <label className="field">
          <span>
            Email address <b>*</b>
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            maxLength={150}
          />
        </label>
        <label className="field">
          <span>Phone number</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Include country code"
            maxLength={22}
          />
        </label>
        {mode === "booking" ? (
          <label className="field">
            <span>
              Dream destination <b>*</b>
            </span>
            <select
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              <option value="">Choose a destination</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label className="field">
            <span>
              Subject <b>*</b>
            </span>
            <select name="subject" required>
              <option value="">How can we help?</option>
              <option>General question</option>
              <option>Template customization</option>
              <option>Travel inspiration</option>
              <option>Other</option>
            </select>
          </label>
        )}
      </div>
      {mode === "booking" && (
        <>
          <TravelDatePicker
            start={start}
            end={end}
            onStart={setStart}
            onEnd={setEnd}
            required
          />
          <div className="form-grid">
            <TravelerSelector
              value={travelers}
              onChange={setTravelers}
              max={selection?.maxTravelers || 20}
            />
            <label className="field">
              <span>{room ? "Selected room" : "Preferred package"}</span>
              {room ? (
                <input value={room} readOnly />
              ) : (
                <select name="package" defaultValue={initialPackage}>
                  <option value="">A tailor-made journey</option>
                  {tours.map((t) => (
                    <option key={t.id} value={t.name}>
                      {t.name}
                    </option>
                  ))}
                </select>
              )}
            </label>
          </div>
        </>
      )}
      <label className="field">
        <span>
          {mode === "booking"
            ? "Tell us a little about your journey"
            : "Your message"}{" "}
          {mode === "contact" && <b>*</b>}
        </span>
        <textarea
          name="message"
          placeholder={
            mode === "booking"
              ? "Your travel style, special occasions, and little wish-list moments..."
              : "How can we help you?"
          }
          rows={4}
          required={mode === "contact"}
          maxLength={2000}
          minLength={mode === "contact" ? 10 : undefined}
        />
      </label>
      <label className="checkbox-label">
        <input type="checkbox" required />
        <span>
          I understand this is a demonstration. No booking, email, or payment
          will be made.
        </span>
      </label>
      {error && (
        <p className="form-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
      <Button type="submit">
        {mode === "booking" ? "Preview Your Inquiry" : "Submit Demo Message"}
        <ArrowRight size={17} />
      </Button>
      <p className="form-reassurance">
        <ShieldCheck size={14} />
        Frontend only. No data is transmitted or stored.
      </p>
    </form>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const { notify, preferences, setPreferences } = useTravel();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setPreferences({ ...preferences, newsletter: true });
    setDone(true);
    setEmail("");
    notify(
      "Inspiration noted. This demo does not subscribe or send emails.",
      "info",
    );
  };
  return (
    <section className="newsletter-section">
      <div className="container newsletter-inner">
        <div>
          <p className="eyebrow">A little wanderlust, delivered</p>
          <h2>Your next chapter starts here.</h2>
          <p>
            Travel stories, beautiful places, and a fresh perspective on the
            world.
          </p>
        </div>
        <div>
          {done ? (
            <p className="newsletter-success">
              <CheckCircle2 size={22} />
              You're on our demo list. Keep dreaming.
            </p>
          ) : (
            <form onSubmit={submit} className="newsletter-form">
              <Mail size={19} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Newsletter email address"
                placeholder="Your email address"
              />
              <button type="submit" aria-label="Join demo newsletter">
                <ArrowRight size={23} />
              </button>
            </form>
          )}
          <small>A demo sign-up only. No emails sent or addresses saved.</small>
        </div>
      </div>
    </section>
  );
}

export function InquiryNote() {
  return (
    <DemoNotice compact>
      Planning inspiration only. This form does not send an email, check
      availability, reserve accommodation, or process payments.
    </DemoNotice>
  );
}
