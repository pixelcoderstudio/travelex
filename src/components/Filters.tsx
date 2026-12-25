import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { destinations } from "../data/destinations";
import { tourCategories } from "../data/tours";
import { amenities, propertyTypes } from "../data/hotels";
import { money } from "../data/config";
import { SelectField } from "./ui";

export type TourFilterValues = {
  destination: string;
  category: string;
  maxPrice: number;
  duration: string;
  group: string;
  difficulty: string;
  type: string;
};
export const defaultTourFilters: TourFilterValues = {
  destination: "",
  category: "",
  maxPrice: 5000,
  duration: "",
  group: "",
  difficulty: "",
  type: "",
};
export function TourFilters({
  value,
  onChange,
  onReset,
}: {
  value: TourFilterValues;
  onChange: (v: TourFilterValues) => void;
  onReset: () => void;
}) {
  const update = (key: keyof TourFilterValues, v: string | number) =>
    onChange({ ...value, [key]: v });
  return (
    <aside className="filter-sidebar">
      <div className="filter-heading">
        <h2>
          <SlidersHorizontal size={17} />
          Refine your journey
        </h2>
        <button onClick={onReset} aria-label="Reset tour filters">
          <RotateCcw size={15} />
        </button>
      </div>
      <SelectField
        label="Destination"
        value={value.destination}
        onChange={(v) => update("destination", v)}
        options={destinations.map((d) => d.name)}
        allLabel="Anywhere in the world"
      />
      <SelectField
        label="Travel style"
        value={value.category}
        onChange={(v) => update("category", v)}
        options={tourCategories}
        allLabel="All travel styles"
      />
      <label className="field range-field">
        <span>
          Sample price per person<strong>Up to {money(value.maxPrice)}</strong>
        </span>
        <input
          type="range"
          min={500}
          max={5000}
          step={50}
          value={value.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
        />
        <div>
          <small>$500</small>
          <small>$5,000</small>
        </div>
      </label>
      <SelectField
        label="Duration"
        value={value.duration}
        onChange={(v) => update("duration", v)}
        options={["1 - 4 days", "5 - 7 days", "8+ days"]}
        allLabel="Any length of stay"
      />
      <SelectField
        label="Group size"
        value={value.group}
        onChange={(v) => update("group", v)}
        options={["Up to 8", "Up to 12", "Up to 20"]}
        allLabel="Any group size"
      />
      <SelectField
        label="Activity level"
        value={value.difficulty}
        onChange={(v) => update("difficulty", v)}
        options={["Easy", "Moderate", "Challenging"]}
        allLabel="All activity levels"
      />
      <SelectField
        label="Tour type"
        value={value.type}
        onChange={(v) => update("type", v)}
        options={["Private", "Small group"]}
        allLabel="Private or small group"
      />
      <p className="filter-footnote">
        Every journey starts with you.
        <br />
        Prices are illustrative, in USD.
      </p>
    </aside>
  );
}

export type HotelFilterValues = {
  destination: string;
  maxPrice: number;
  stars: string;
  amenity: string;
  type: string;
  capacity: string;
};
export const defaultHotelFilters: HotelFilterValues = {
  destination: "",
  maxPrice: 1000,
  stars: "",
  amenity: "",
  type: "",
  capacity: "",
};
export function HotelFilters({
  value,
  onChange,
  onReset,
}: {
  value: HotelFilterValues;
  onChange: (v: HotelFilterValues) => void;
  onReset: () => void;
}) {
  const update = (key: keyof HotelFilterValues, v: string | number) =>
    onChange({ ...value, [key]: v });
  return (
    <aside className="filter-sidebar">
      <div className="filter-heading">
        <h2>
          <SlidersHorizontal size={17} />
          Find your kind of stay
        </h2>
        <button onClick={onReset} aria-label="Reset hotel filters">
          <RotateCcw size={15} />
        </button>
      </div>
      <SelectField
        label="Destination"
        value={value.destination}
        onChange={(v) => update("destination", v)}
        options={destinations.map((d) => d.name)}
        allLabel="All destinations"
      />
      <label className="field range-field">
        <span>
          Sample nightly budget<strong>Up to {money(value.maxPrice)}</strong>
        </span>
        <input
          type="range"
          min={100}
          max={1000}
          step={25}
          value={value.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
        />
        <div>
          <small>$100</small>
          <small>$1,000</small>
        </div>
      </label>
      <SelectField
        label="Star category"
        value={value.stars}
        onChange={(v) => update("stars", v)}
        options={["3", "4", "5"]}
        allLabel="All star categories"
      />
      <SelectField
        label="Your essentials"
        value={value.amenity}
        onChange={(v) => update("amenity", v)}
        options={amenities}
        allLabel="All amenities"
      />
      <SelectField
        label="Property type"
        value={value.type}
        onChange={(v) => update("type", v)}
        options={propertyTypes}
        allLabel="All property types"
      />
      <SelectField
        label="Guest capacity"
        value={value.capacity}
        onChange={(v) => update("capacity", v)}
        options={["2", "4", "6"]}
        allLabel="Any number of guests"
      />
      <p className="filter-footnote">
        Fictional stays, real inspiration.
        <br />
        No live prices or availability.
      </p>
    </aside>
  );
}
