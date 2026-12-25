import { useCallback, useState } from "react";
import { ArrowRight, Clock3, MapPin, Check } from "lucide-react";
import {
  experiences,
  experienceCategories,
  type Experience,
} from "../data/experiences";
import { money } from "../data/config";
import { ExperienceCard } from "../components/Cards";
import {
  DemoNotice,
  EmptyState,
  LinkButton,
  Modal,
  PageIntro,
  SearchField,
  SelectField,
} from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export function ExperienceDialog({
  experience,
  onClose,
}: {
  experience: Experience | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={!!experience}
      onClose={onClose}
      title={experience?.name || "Experience"}
      className="experience-modal"
    >
      {experience && (
        <>
          <img
            className="modal-feature-image"
            src={experience.image}
            alt={experience.name}
          />
          <p className="eyebrow">{experience.category}</p>
          <div className="card-meta">
            <span>
              <MapPin size={16} />
              {experience.destination}
            </span>
            <span>
              <Clock3 size={16} />
              {experience.duration}
            </span>
          </div>
          <p>{experience.description}</p>
          <ul className="check-list">
            <li>
              <Check size={17} />
              An experienced local host
            </li>
            <li>
              <Check size={17} />
              Small, thoughtfully planned groups
            </li>
            <li>
              <Check size={17} />
              Equipment where needed
            </li>
          </ul>
          <div className="modal-price">
            <p className="price">
              {money(experience.price)}
              <span> / person, sample</span>
            </p>
            <LinkButton
              to={`/planner?destination=${experience.destinationId}&activity=${experience.id}`}
            >
              Add to My Journey
              <ArrowRight size={17} />
            </LinkButton>
          </div>
          <DemoNotice compact>
            Sample experience, price, and duration. No real activity is
            reserved.
          </DemoNotice>
        </>
      )}
    </Modal>
  );
}

export default function Experiences() {
  usePageMeta("Extraordinary Experiences");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [selected, setSelected] = useState<Experience | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const results = experiences.filter(
    (e) =>
      (!category || e.category === category) &&
      `${e.name} ${e.destination} ${e.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow="More than a place"
        title="Moments that stay with you."
        description="Meet the people, find the hidden places, and feel a little more connected to the world."
      />
      <section className="section">
        <div className="container">
          <div className="directory-toolbar">
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder="Find an experience or destination..."
              label="Search experiences"
            />
            <SelectField
              label="Your kind of adventure"
              value={category}
              onChange={setCategory}
              options={experienceCategories}
              allLabel="All experiences"
            />
          </div>
          <p className="results-count">
            {results.length} extraordinary sample experiences
          </p>
          {results.length ? (
            <div className="three-grid">
              {results.map((e) => (
                <ExperienceCard
                  experience={e}
                  key={e.id}
                  onDetails={setSelected}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              action={
                <button
                  className="text-link"
                  onClick={() => {
                    setSearch("");
                    setCategory("");
                  }}
                >
                  Clear filters
                  <ArrowRight size={16} />
                </button>
              }
            />
          )}
          <DemoNotice />
        </div>
      </section>
      <ExperienceDialog experience={selected} onClose={close} />
    </>
  );
}
