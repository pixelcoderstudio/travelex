import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { team, type TeamMember } from "../data/team";
import { TeamCard } from "../components/Cards";
import {
  DemoNotice,
  LinkButton,
  Modal,
  PageIntro,
  SearchField,
  SelectField,
} from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export function TeamDialog({
  member,
  onClose,
}: {
  member: TeamMember | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={!!member}
      onClose={onClose}
      title={member?.name || "Meet our team"}
    >
      {member && (
        <div className="team-profile-modal">
          <img
            src={member.image}
            alt={`${member.name}, illustrative portrait`}
          />
          <p className="eyebrow">{member.role}</p>
          <h3>{member.expertise}</h3>
          <p>{member.bio}</p>
          <div className="team-socials">
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn placeholder
              <ExternalLink size={14} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram placeholder
              <ExternalLink size={14} />
            </a>
          </div>
          <LinkButton
            to={`/contact?consultant=${encodeURIComponent(member.name)}`}
          >
            Start a Conversation
            <ArrowRight size={16} />
          </LinkButton>
          <DemoNotice compact>
            Fictional profile with stock portrait. Social links open generic
            platforms, not real personal profiles.
          </DemoNotice>
        </div>
      )}
    </Modal>
  );
}

export default function Team() {
  usePageMeta("Meet Our Travel Specialists");
  const [params] = useSearchParams();
  const [selected, setSelected] = useState<TeamMember | null>(
    () => team.find((p) => p.id === params.get("member")) || null,
  );
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const close = useCallback(() => setSelected(null), []);
  const results = team.filter(
    (p) =>
      `${p.name} ${p.role} ${p.expertise}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (!role || p.role === role),
  );
  return (
    <>
      <PageIntro
        eyebrow="People with a passion for places"
        title="Curious minds. Thoughtful hearts."
        description="A world of local knowledge and a shared love of going a little further. Meet your fictional travel specialists."
      />
      <section className="section">
        <div className="container">
          <div className="directory-toolbar">
            <SearchField
              value={search}
              onChange={setSearch}
              label="Search team members"
              placeholder="Find a person, place, or travel specialty..."
            />
            <SelectField
              label="Area of expertise"
              value={role}
              onChange={setRole}
              options={team.map((p) => p.role)}
              allLabel="All specialists"
            />
          </div>
          <div className="three-grid team-grid">
            {results.map((p) => (
              <TeamCard key={p.id} member={p} onProfile={setSelected} />
            ))}
          </div>
          {results.length === 0 && (
            <p className="empty-state">
              No specialists match your search. Try a different name or travel
              specialty.
            </p>
          )}
          <DemoNotice>
            All names, roles, biographies, and experience figures are fictional.
            Portraits are licensed stock images and do not imply endorsement.
          </DemoNotice>
        </div>
      </section>
      <TeamDialog member={selected} onClose={close} />
    </>
  );
}
