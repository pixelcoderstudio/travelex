import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Clock3, Share2 } from "lucide-react";
import { guides, guideCategories } from "../data/guides";
import { team } from "../data/team";
import { slugify } from "../data/config";
import { BlogCard } from "../components/Cards";
import {
  DemoNotice,
  EmptyState,
  PageIntro,
  Pagination,
  SearchField,
  SectionHeading,
  SelectField,
  useShare,
} from "../components/ui";
import { Newsletter } from "../components/Forms";
import { usePageMeta } from "../hooks/usePageMeta";
import NotFound from "./NotFound";

export default function Guides({ journal = false }: { journal?: boolean }) {
  usePageMeta(journal ? "The Travel Journal" : "Travel Guides & Field Notes");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  useEffect(() => setPage(1), [search, category]);
  const results = guides.filter(
    (g) =>
      (!category || g.category === category) &&
      `${g.title} ${g.category} ${g.destination} ${g.excerpt}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow={
          journal ? "The Traveluxe journal" : "The Traveluxe field notes"
        }
        title={
          journal
            ? "Postcards for the curious soul."
            : "A little insight. A better adventure."
        }
        description={
          journal
            ? "Fresh perspectives, personal discoveries, and stories that make you want to go a little further."
            : "Thoughtful destination guides, practical travel advice, and the little things worth knowing before you go."
        }
      />
      <section className="section">
        <div className="container">
          <div className="directory-toolbar">
            <SearchField
              value={search}
              onChange={setSearch}
              placeholder={
                journal
                  ? "Search the journal..."
                  : "Where will your curiosity take you?"
              }
              label={journal ? "Search blog articles" : "Search travel guides"}
            />
            <SelectField
              label="Explore a little deeper"
              value={category}
              onChange={setCategory}
              options={guideCategories}
              allLabel="All stories & guides"
            />
          </div>
          <p className="results-count">
            {results.length} stories to inspire your next chapter
          </p>
          {results.length ? (
            <div className="three-grid guide-directory">
              {results.slice((page - 1) * 6, page * 6).map((g) => (
                <BlogCard guide={g} key={g.id} />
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
                  Discover all stories
                  <ArrowRight size={16} />
                </button>
              }
            />
          )}
          <Pagination
            page={page}
            total={Math.ceil(results.length / 6)}
            onChange={(p) => {
              setPage(p);
              document
                .querySelector(".directory-toolbar")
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
      </section>
      <Newsletter />
    </>
  );
}

export function GuideDetail() {
  const { id } = useParams();
  const g = guides.find((g) => g.id === id);
  const share = useShare();
  usePageMeta(g?.title || "Guide Not Found", g?.excerpt);
  if (!g) return <NotFound />;
  const author = team.find((p) => p.name === g.author) || team[0];
  return (
    <>
      <section className="article-heading">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/guides">Field notes</Link>
            <span>/</span>
            <span>{g.category}</span>
          </div>
          <p className="eyebrow">{g.category}</p>
          <h1>{g.title}</h1>
          <p className="article-subtitle">{g.excerpt}</p>
          <div className="article-byline">
            <img src={author.image} alt={`${author.name}, sample author`} />
            <div>
              <strong>{g.author}</strong>
              <span>
                {new Date(`${g.date}T12:00:00`).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <span>
              <Clock3 size={15} />
              {g.readTime} min read
            </span>
            <button className="text-link" onClick={() => share(g.title)}>
              <Share2 size={16} />
              Share story
            </button>
          </div>
        </div>
      </section>
      <img className="article-featured-image" src={g.image} alt={g.title} />
      <section className="section">
        <div className="container article-layout">
          <aside className="article-toc">
            <p className="eyebrow">In this story</p>
            <nav aria-label="Table of contents">
              {g.sections.map((s, i) => (
                <a key={s.title} href={`#${slugify(s.title)}`}>
                  <span>0{i + 1}</span>
                  {s.title}
                </a>
              ))}
            </nav>
            <Link to="/planner" className="text-link">
              Plan your own story
              <ArrowRight size={16} />
            </Link>
          </aside>
          <article className="article-content">
            <p className="article-lead">
              {g.excerpt} Because the best travel stories begin with a little
              curiosity, and the freedom to see things differently.
            </p>
            {g.sections.map((s, i) => (
              <section id={slugify(s.title)} key={s.title}>
                <span className="article-section-number">0{i + 1}</span>
                <h2>{s.title}</h2>
                <p>{s.content}</p>
              </section>
            ))}
            <div className="article-author">
              <img src={author.image} alt={author.name} />
              <div>
                <span className="eyebrow">Words by</span>
                <h3>{g.author}</h3>
                <p>
                  A curious traveler, thoughtful storyteller, and believer in
                  taking the scenic route. Fictional sample author.
                </p>
              </div>
            </div>
            <DemoNotice compact>
              Sample editorial content for inspiration only. Check official
              sources for current entry rules, safety advice, opening hours, and
              prices.
            </DemoNotice>
            <button className="text-link" onClick={() => share(g.title)}>
              <Share2 size={17} />
              Share a little inspiration
            </button>
          </article>
        </div>
      </section>
      <section className="section tinted-section">
        <div className="container">
          <SectionHeading
            eyebrow="One story leads to another"
            title="Let your mind wander a little further."
          />
          <div className="three-grid">
            {guides
              .filter((x) => x.id !== g.id)
              .slice(0, 3)
              .map((x) => (
                <BlogCard key={x.id} guide={x} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
