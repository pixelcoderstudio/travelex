import { ArrowRight, X } from "lucide-react";
import { hotels, type Hotel } from "../data/hotels";
import { money } from "../data/config";
import { Button, DemoNotice, LinkButton, Modal } from "./ui";

export default function HotelComparison({
  ids,
  onRemove,
  onClear,
  open,
  onOpen,
  onClose,
}: {
  ids: string[];
  onRemove: (id: string) => void;
  onClear: () => void;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const selected = ids
    .map((id) => hotels.find((h) => h.id === id))
    .filter((h): h is Hotel => !!h);
  const rows: { label: string; value: (h: Hotel) => string }[] = [
    { label: "Destination", value: (h) => `${h.destination}, ${h.country}` },
    { label: "Property style", value: (h) => h.type },
    { label: "Sample nightly rate", value: (h) => money(h.price) },
    { label: "Sample star category", value: (h) => `${h.stars} stars` },
    {
      label: "Sample guest rating",
      value: (h) => `${h.rating} / 5 (${h.reviews} demo reviews)`,
    },
    { label: "Guest capacity", value: (h) => `Up to ${h.capacity} guests` },
    { label: "Included comforts", value: (h) => h.amenities.join(", ") },
    {
      label: "Room choices",
      value: (h) => h.rooms.map((r) => r.name).join(", "),
    },
  ];
  if (!selected.length) return null;
  return (
    <>
      <div className="hotel-comparison-bar" aria-live="polite">
        <div>
          <strong>{selected.length} of 3 stays to compare</strong>
          <p>{selected.map((h) => h.name).join(" / ")}</p>
        </div>
        <button className="text-link" onClick={onClear}>
          Clear
        </button>
        <Button
          variant="outline"
          disabled={selected.length < 2}
          onClick={onOpen}
        >
          Compare Chosen Stays
          <ArrowRight size={15} />
        </Button>
      </div>
      <Modal
        open={open}
        onClose={onClose}
        title="Find your kind of lovely."
        className="hotel-comparison-modal"
      >
        <p className="comparison-intro">
          Compare the little details, and find the stay that feels like you. All
          properties and prices are fictional.
        </p>
        <div
          className="comparison-table-scroll"
          role="region"
          aria-label="Scrollable hotel comparison"
          tabIndex={0}
        >
          <table className="comparison-table">
            <caption className="sr-only">
              Comparison of fictional hotels and demonstration prices
            </caption>
            <thead>
              <tr>
                <th scope="col">The thoughtful details</th>
                {selected.map((h) => (
                  <th scope="col" key={h.id}>
                    <h3>{h.name}</h3>
                    <button
                      className="text-link"
                      onClick={() => onRemove(h.id)}
                      aria-label={`Remove ${h.name} from comparison`}
                    >
                      <X size={12} />
                      Remove
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {selected.map((h) => (
                    <td key={h.id}>{row.value(h)}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">A closer look</th>
                {selected.map((h) => (
                  <td key={h.id}>
                    <LinkButton to={`/hotels/${h.id}`} variant="outline">
                      View Stay
                      <ArrowRight size={14} />
                    </LinkButton>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <DemoNotice compact>
          No real availability, reservation, or pricing is represented in this
          comparison.
        </DemoNotice>
      </Modal>
    </>
  );
}
