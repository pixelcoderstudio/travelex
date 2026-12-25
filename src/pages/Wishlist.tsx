import { useState } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { destinations } from "../data/destinations";
import { tours } from "../data/tours";
import { hotels } from "../data/hotels";
import { DestinationCard, HotelCard, TourCard } from "../components/Cards";
import {
  DemoNotice,
  EmptyState,
  LinkButton,
  PageIntro,
} from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Wishlist() {
  usePageMeta("Your Travel Wishlist");
  const { wishlist } = useTravel();
  const [tab, setTab] = useState("all");
  const list = wishlist.filter((w) => tab === "all" || w.type === tab);
  return (
    <>
      <PageIntro
        eyebrow="A little collection of someday"
        title="Keep your daydreams close."
        description="The places, journeys, and beautiful stays that made you pause. All your favorites, waiting for you."
      />
      <section className="section">
        <div className="container">
          <div className="wishlist-toolbar">
            <div
              className="underline-tabs"
              role="tablist"
              aria-label="Wishlist category"
            >
              {[
                { id: "all", label: "All inspiration" },
                { id: "destination", label: "Destinations" },
                { id: "tour", label: "Journeys" },
                { id: "hotel", label: "Beautiful stays" },
              ].map((t) => (
                <button
                  role="tab"
                  aria-selected={tab === t.id}
                  key={t.id}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                  <span>
                    {
                      wishlist.filter((w) => t.id === "all" || w.type === t.id)
                        .length
                    }
                  </span>
                </button>
              ))}
            </div>
            <p>
              <Heart size={15} />
              Saved in this browser
            </p>
          </div>
          {list.length ? (
            <div className="three-grid wishlist-grid">
              {list.map((w) => {
                if (w.type === "destination") {
                  const d = destinations.find((x) => x.id === w.id);
                  return d ? (
                    <DestinationCard
                      destination={d}
                      key={`${w.type}-${w.id}`}
                    />
                  ) : null;
                }
                if (w.type === "tour") {
                  const t = tours.find((x) => x.id === w.id);
                  return t ? (
                    <TourCard tour={t} key={`${w.type}-${w.id}`} />
                  ) : null;
                }
                const h = hotels.find((x) => x.id === w.id);
                return h ? (
                  <HotelCard hotel={h} key={`${w.type}-${w.id}`} />
                ) : null;
              })}
            </div>
          ) : (
            <EmptyState
              title="Every great journey starts with a little wish."
              description="Tap a heart on any destination, tour, or hotel, and we'll keep that inspiration right here for you."
              action={
                <LinkButton to="/destinations">
                  Find Your Inspiration
                  <ArrowRight size={17} />
                </LinkButton>
              }
            />
          )}
          <DemoNotice compact>
            Your wishlist is saved only in this browser. Sample prices and
            reviews are not live travel offers.
          </DemoNotice>
        </div>
      </section>
    </>
  );
}
