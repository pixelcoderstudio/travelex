import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Heart,
  LogOut,
  Map,
  Settings2,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";
import { images } from "../data/images";
import { destinations } from "../data/destinations";
import { useTravel } from "../context/TravelContext";
import { DestinationGrid } from "../components/Cards";
import {
  Button,
  DemoNotice,
  EmptyState,
  LinkButton,
  PageIntro,
  SectionHeading,
  SelectField,
  TravelerSelector,
} from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Account({ register = false }: { register?: boolean }) {
  const {
    profile,
    setProfile,
    trips,
    deleteTrip,
    recent,
    preferences,
    setPreferences,
    theme,
    setTheme,
    wishlist,
    notify,
  } = useTravel();
  const [mode, setMode] = useState(register ? "register" : "login");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [displayName, setDisplayName] = useState(profile?.name || "");
  const [style, setStyle] = useState(preferences.travelStyle);
  const [travelers, setTravelers] = useState(preferences.travelers);
  usePageMeta(
    profile
      ? "Your Demo Travel Profile"
      : mode === "register"
        ? "Registration Demonstration"
        : "Welcome to Your Demo Account",
  );
  const login = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid sample email address.");
      return;
    }
    if (password.length < 6) {
      setError(
        "Use at least six characters for this demonstration. Do not use a real password.",
      );
      return;
    }
    if (mode === "register" && password !== data.get("confirmPassword")) {
      setError("The demonstration passwords do not match.");
      return;
    }
    const name =
      mode === "register"
        ? String(data.get("name") || "").trim()
        : email.split("@")[0].replace(/[._-]/g, " ");
    if (name.length < 2) {
      setError("Please enter a name with at least two characters.");
      return;
    }
    setProfile({ name });
    setDisplayName(name);
    setError("");
    notify(
      "Demo profile opened. No account created, password stored, or authentication performed.",
      "info",
    );
  };
  if (!profile)
    return (
      <section className="account-landing">
        <img
          src={images.hero}
          alt="A tiny Maldivian island in a vast turquoise ocean"
          className="account-background"
        />
        <div className="account-shade" />
        <div className="container account-login-layout">
          <div className="account-welcome">
            <p className="eyebrow">Your next chapter, beautifully planned</p>
            <p className="account-wordmark">Traveluxe.</p>
            <h1>
              A world of possibilities.
              <br />
              <em>A place to keep them.</em>
            </h1>
            <p>
              Save your little daydreams, bring your plans together, and find a
              little inspiration for whatever comes next.
            </p>
          </div>
          <div className="login-panel">
            <div
              className="underline-tabs"
              role="tablist"
              aria-label="Account demo type"
            >
              <button
                role="tab"
                aria-selected={mode === "login"}
                onClick={() => {
                  setMode("login");
                  setError("");
                }}
              >
                Login Demo
              </button>
              <button
                role="tab"
                aria-selected={mode === "register"}
                onClick={() => {
                  setMode("register");
                  setError("");
                }}
              >
                Registration Demo
              </button>
            </div>
            <h2>
              {mode === "register"
                ? "A new chapter awaits."
                : "Lovely to see you."}
            </h2>
            <p>
              {mode === "register"
                ? "Explore what an account could look like. No account is created."
                : "A demo space for your travel ideas. No real sign-in required."}
            </p>
            <form onSubmit={login} className="login-form">
              {mode === "register" && (
                <label className="field">
                  <span>Your name</span>
                  <input
                    name="name"
                    required
                    minLength={2}
                    maxLength={80}
                    placeholder="Alex Morgan"
                    autoComplete="off"
                  />
                </label>
              )}
              <label className="field">
                <span>Sample email address</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  autoComplete="off"
                />
              </label>
              <label className="field">
                <span>
                  Demo password <small>Do not use a real password</small>
                </span>
                <div className="password-input">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    placeholder="At least 6 demo characters"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword ? "Hide demo password" : "Show demo password"
                    }
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>
              {mode === "register" && (
                <label className="field">
                  <span>Confirm demo password</span>
                  <input
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="Repeat your demo password"
                  />
                </label>
              )}
              <label className="checkbox-label">
                <input type="checkbox" required />
                <span>
                  I understand this is not real authentication. Only a demo
                  display name is stored locally.
                </span>
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              <Button type="submit">
                {mode === "register"
                  ? "Preview Registration"
                  : "Open Demo Profile"}
                <ArrowRight size={17} />
              </Button>
            </form>
            <div className="login-divider">
              <span>or keep it simple</span>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setProfile({ name: "Alex Morgan" });
                setDisplayName("Alex Morgan");
                notify("Welcome to your local demo travel space.");
              }}
            >
              <UserRound size={17} />
              Explore as a Demo Traveler
            </Button>
            <p className="form-reassurance">
              <ShieldCheck size={14} />
              No real account. No password saved. No data sent.
            </p>
          </div>
        </div>
      </section>
    );
  const recentDestinations = recent
    .map((id) => destinations.find((d) => d.id === id))
    .filter((d): d is (typeof destinations)[number] => !!d);
  return (
    <>
      <PageIntro
        eyebrow="Your little corner of the world"
        title={`Hello, ${profile.name.split(" ")[0]}. Where next?`}
        description="Your saved plans, favorite places, and little travel preferences. All stored in this browser, never on a server."
      />
      <section className="section">
        <div className="container profile-layout">
          <aside className="profile-sidebar">
            <div className="profile-avatar">
              <UserRound size={34} strokeWidth={1.1} />
            </div>
            <h2>{profile.name}</h2>
            <p>Curious soul / Demo traveler</p>
            <nav aria-label="Demo profile sections">
              <a href="#saved-journeys">
                <Map size={17} />
                Saved journeys<span>{trips.length}</span>
              </a>
              <Link to="/wishlist">
                <Heart size={17} />
                Your wishlist<span>{wishlist.length}</span>
              </Link>
              <a href="#preferences">
                <Settings2 size={17} />
                Travel preferences
              </a>
              <button
                onClick={() => {
                  setProfile(null);
                  notify(
                    "Demo profile closed. Your local trips and wishlist are still here.",
                  );
                }}
              >
                <LogOut size={17} />
                Close demo profile
              </button>
            </nav>
            <DemoNotice compact>
              No authentication has taken place. This is a local interface
              demonstration.
            </DemoNotice>
          </aside>
          <div className="profile-content">
            <section id="saved-journeys">
              <SectionHeading
                eyebrow="Daydreams with a little direction"
                title="Your saved journeys."
              />
              {trips.length ? (
                <div className="profile-saved-trips">
                  {trips.map((t) => (
                    <article key={t.id}>
                      <div className="saved-trip-icon">
                        <Map size={25} strokeWidth={1.1} />
                      </div>
                      <div>
                        <h3>{t.name}</h3>
                        <p>
                          {t.destinations.join(" / ")} / {t.days.length} days
                        </p>
                        <small>
                          {t.startDate || "Flexible dates"}
                          {t.endDate ? ` - ${t.endDate}` : ""}
                        </small>
                      </div>
                      <Link
                        to={`/planner?trip=${t.id}`}
                        className="icon-button"
                        aria-label={`Edit ${t.name}`}
                      >
                        <ArrowRight size={19} />
                      </Link>
                      <button
                        className="icon-button"
                        aria-label={`Delete ${t.name}`}
                        onClick={() => {
                          if (
                            window.confirm(
                              `Remove "${t.name}" from your saved journeys?`,
                            )
                          )
                            deleteTrip(t.id);
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="Your next story is still unwritten."
                  description="Create a day-by-day itinerary, save it, and find it waiting here."
                  action={
                    <LinkButton to="/planner">
                      Plan a Little Adventure
                      <ArrowRight size={16} />
                    </LinkButton>
                  }
                />
              )}
            </section>
            <section className="profile-section">
              <SectionHeading
                eyebrow="The places on your mind"
                title="Recently discovered."
              />
              {recentDestinations.length ? (
                <DestinationGrid items={recentDestinations.slice(0, 3)} />
              ) : (
                <EmptyState
                  title="Let a little curiosity lead the way."
                  description="Open a destination and your recently viewed places will appear here."
                  action={
                    <LinkButton to="/destinations" variant="outline">
                      Explore Destinations
                      <ArrowRight size={16} />
                    </LinkButton>
                  }
                />
              )}
            </section>
            <section className="profile-section" id="preferences">
              <SectionHeading
                eyebrow="The way you love to travel"
                title="A little more you."
              />
              <form
                className="preferences-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!displayName.trim()) {
                    notify("Please add a display name.", "error");
                    return;
                  }
                  setProfile({ name: displayName.trim() });
                  setPreferences({
                    ...preferences,
                    travelStyle: style,
                    travelers,
                  });
                  notify("Your demo preferences are saved locally.");
                }}
              >
                <div className="form-grid">
                  <label className="field">
                    <span>Your demo display name</span>
                    <input
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      required
                      minLength={2}
                      maxLength={80}
                    />
                  </label>
                  <SelectField
                    label="Your travel style"
                    value={style}
                    onChange={setStyle}
                    options={[
                      "Thoughtful luxury",
                      "Wild adventures",
                      "Culture & connection",
                      "Family discoveries",
                      "Slow island days",
                    ]}
                    allLabel=""
                  />
                </div>
                <div className="form-grid">
                  <TravelerSelector value={travelers} onChange={setTravelers} />
                  <SelectField
                    label="Your preferred theme"
                    value={theme}
                    onChange={setTheme}
                    options={["light", "dark"]}
                    allLabel=""
                  />
                </div>
                <p className="preference-newsletter">
                  Demo newsletter preference:{" "}
                  {preferences.newsletter
                    ? "Interested in a little inspiration"
                    : "Not selected"}
                  . No emails are sent.
                </p>
                <Button type="submit">
                  <Check size={16} />
                  Save My Preferences
                </Button>
              </form>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
