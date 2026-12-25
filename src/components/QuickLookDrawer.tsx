import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  Clock3,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { tours } from "../data/tours";
import { hotels } from "../data/hotels";
import { money } from "../data/config";
import { useTravel } from "../context/TravelContext";
import { CheckList, DemoNotice, Modal, WishlistButton } from "./ui";

export default function QuickLookDrawer() {
  const { preview, closePreview } = useTravel();
  const { pathname } = useLocation();
  useEffect(() => closePreview(), [pathname, closePreview]);
  const tour =
    preview?.type === "tour"
      ? tours.find((item) => item.id === preview.id)
      : undefined;
  const hotel =
    preview?.type === "hotel"
      ? hotels.find((item) => item.id === preview.id)
      : undefined;
  const item = tour || hotel;
  return (
    <Modal
      open={!!item}
      onClose={closePreview}
      title="A little closer to your escape."
      drawer
      className="quick-look-drawer"
    >
      {item && (
        <>
          <img
            className="quick-look-image"
            src={item.image}
            alt={`${item.name}, illustrative travel photography`}
          />
          <div className="quick-look-content">
            <div className="quick-look-kicker">
              <p className="eyebrow">{tour ? tour.category : hotel?.type}</p>
              <WishlistButton type={tour ? "tour" : "hotel"} id={item.id} />
            </div>
            <h3>{item.name}</h3>
            <p className="quick-look-location">
              <MapPin size={14} />
              {item.destination}, {item.country}
            </p>
            <div className="quick-look-meta">
              {tour ? (
                <>
                  <span>
                    <Clock3 size={15} />
                    {tour.duration} beautiful days
                  </span>
                  <span>
                    <Users size={15} />
                    Up to {tour.groupSize} travelers
                  </span>
                </>
              ) : (
                <>
                  <span>
                    <BedDouble size={15} />
                    {hotel?.rooms.length} sample room types
                  </span>
                  <span>
                    <Users size={15} />
                    Up to {hotel?.capacity} guests
                  </span>
                </>
              )}
              <span className="rating">
                <Star size={14} fill="currentColor" />
                {item.rating} <small>sample rating</small>
              </span>
            </div>
            <p className="quick-look-description">{item.description}</p>
            <div className="quick-look-section">
              <h4>
                {tour
                  ? "The moments worth going for"
                  : "Thoughtful little comforts"}
              </h4>
              <CheckList
                items={tour ? tour.highlights : hotel?.amenities || []}
              />
            </div>
            <DemoNotice compact>
              {tour
                ? "Fictional tour prices and reviews. No booking or live availability."
                : "Fictional hotel and room pricing. No real availability or reservations."}
            </DemoNotice>
          </div>
          <div className="quick-look-footer">
            <div>
              <span>Sample {tour ? "journey from" : "nightly rate"}</span>
              <p className="price">
                {money(item.price)}
                <span> / {tour ? "person" : "night"}</span>
              </p>
            </div>
            <Link
              className="btn btn-primary"
              to={`/${tour ? "tours" : "hotels"}/${item.id}`}
              onClick={closePreview}
            >
              Explore the Details
              <ArrowRight size={16} />
            </Link>
            <Link
              className="text-link quick-look-plan"
              to={`/planner?destination=${item.destinationId}`}
              onClick={closePreview}
            >
              Make this journey your own
              <ArrowRight size={14} />
            </Link>
          </div>
        </>
      )}
    </Modal>
  );
}
