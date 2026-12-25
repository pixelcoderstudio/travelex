import { useState } from "react";
import { testimonials } from "../data/testimonials";
import { faqs } from "../data/faqs";
import { TestimonialCard } from "../components/Cards";
import { FAQAccordion } from "../components/Gallery";
import {
  DemoNotice,
  EmptyState,
  PageIntro,
  SearchField,
  SectionHeading,
  SelectField,
} from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Testimonials() {
  usePageMeta("Traveler Stories & Frequently Asked Questions");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const results = faqs.filter(
    (f) =>
      (!category || category === f.category) &&
      `${f.question} ${f.answer} ${f.category}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow="Stories, smiles & a little reassurance"
        title="Good journeys. Great questions."
        description="A few words from imaginary fellow travelers, and thoughtful answers to the things you might be wondering."
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Beautifully told, purely illustrative"
            title="A little love from around the world."
            description="All testimonials, names, portraits, tour associations, and ratings are fictional sample content, not verified customer reviews."
          />
          <div className="three-grid reviews-grid">
            {testimonials.map((r) => (
              <div key={r.id}>
                <TestimonialCard review={r} />
                <p className="review-tour">{r.tour}</p>
                <p className="section-footnote">Sample review / {r.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section tinted-section" id="faqs">
        <div className="container faq-container">
          <SectionHeading
            eyebrow="A little clarity before you go"
            title="Wondering about something?"
            description="The practical details, thoughtfully explained."
            centered
          />
          <div className="directory-toolbar">
            <SearchField
              label="Search frequently asked questions"
              value={search}
              onChange={setSearch}
              placeholder="What would you like to know?"
            />
            <SelectField
              label="Question category"
              value={category}
              onChange={setCategory}
              options={[...new Set(faqs.map((f) => f.category))]}
              allLabel="All questions"
            />
          </div>
          {results.length ? (
            <FAQAccordion items={results} />
          ) : (
            <EmptyState
              title="A question still waiting for an answer."
              description="Try a different word or category, or get in touch through our demo contact page."
            />
          )}
          <DemoNotice compact>
            Traveluxe is a frontend demonstration with no live travel services,
            payment processing, authentication, or reservations.
          </DemoNotice>
        </div>
      </section>
    </>
  );
}
