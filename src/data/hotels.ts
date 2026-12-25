import { destinations } from "./destinations";
import { images } from "./images";
import { slugify } from "./config";

export const amenities = [
  "Wi-Fi",
  "Pool",
  "Spa",
  "Restaurant",
  "Gym",
  "Airport transfer",
  "Breakfast",
  "Family rooms",
];
export const propertyTypes = [
  "Luxury hotel",
  "Beach resort",
  "Boutique hotel",
  "Budget accommodation",
  "Mountain resort",
  "Family hotel",
];
export type Hotel = {
  id: string;
  name: string;
  destination: string;
  destinationId: string;
  country: string;
  image: string;
  gallery: string[];
  price: number;
  stars: number;
  rating: number;
  reviews: number;
  type: string;
  amenities: string[];
  capacity: number;
  description: string;
  rooms: {
    name: string;
    price: number;
    capacity: number;
    size: number;
    image: string;
  }[];
};

const names = [
  "The Ubud Sanctuary",
  "Aegean Blue Retreat",
  "The Azure Atoll",
  "Alpine House & Spa",
  "Maison Saint-Germain",
  "The Kensington Collection",
  "Dune & Sky Resort",
  "The Sakura House",
  "Garden City Residence",
  "Palazzo della Luce",
  "Casa Sol Barcelona",
  "The Bosphorus House",
  "Chao Phraya Hideaway",
  "The Hudson Atelier",
  "Harbour & Co.",
  "The Cape Botanical",
  "Andaman Beach House",
  "Palazzo Sereno",
  "Le Morne Retreat",
  "The Canal House",
  "Kyoto Garden Ryokan",
  "The Merdeka Residence",
  "Alfama Terrace Hotel",
  "The Granite Cove",
];

const propertyStyle: Record<string, string> = {
  bali: "Boutique hotel",
  santorini: "Beach resort",
  maldives: "Beach resort",
  switzerland: "Mountain resort",
  paris: "Luxury hotel",
  london: "Family hotel",
  dubai: "Luxury hotel",
  tokyo: "Boutique hotel",
  singapore: "Family hotel",
  rome: "Boutique hotel",
  barcelona: "Budget accommodation",
  istanbul: "Boutique hotel",
  bangkok: "Budget accommodation",
  "new-york": "Luxury hotel",
  sydney: "Family hotel",
  "cape-town": "Boutique hotel",
  phuket: "Beach resort",
  venice: "Boutique hotel",
  mauritius: "Beach resort",
  amsterdam: "Boutique hotel",
  kyoto: "Boutique hotel",
  "kuala-lumpur": "Budget accommodation",
  lisbon: "Budget accommodation",
  seychelles: "Luxury hotel",
};

export const hotels: Hotel[] = names.map((name, index) => {
  const d = destinations[index];
  const type = propertyStyle[d.id];
  const price =
    type === "Budget accommodation"
      ? [65, 79, 85, 95][index % 4]
      : [185, 295, 485, 325, 245, 210, 350, 195][index % 8];
  const image = [
    images.pool,
    images.resort,
    images.resort,
    images.room,
    images.room2,
    images.room,
    images.sunset,
    images.room2,
  ][index % 8];
  return {
    id: slugify(name),
    name,
    destination: d.name,
    destinationId: d.id,
    country: d.country,
    image,
    gallery: [image, images.room, images.room2, images.pool],
    price,
    stars:
      type === "Budget accommodation"
        ? 3
        : type === "Luxury hotel" || type === "Beach resort"
          ? 5
          : 4,
    rating: [4.9, 4.8, 4.9, 4.7][index % 4],
    reviews: 81 + index * 11,
    type,
    amenities: [
      "Wi-Fi",
      "Restaurant",
      "Breakfast",
      ...[
        index % 2
          ? ["Spa", "Pool", "Airport transfer"]
          : ["Gym", "Family rooms", "Pool"],
      ][0],
    ],
    capacity: index % 3 === 0 ? 6 : 4,
    description: `A considered home away from home in ${d.name}. ${name} brings together warm local hospitality, beautifully designed spaces, and the little details that make a stay feel extraordinary. This is a fictional demonstration property; imagery is illustrative.`,
    rooms: [
      {
        name: "Signature Room",
        price,
        capacity: 2,
        size: 32,
        image: images.room,
      },
      {
        name: "Panorama Suite",
        price: price + 120,
        capacity: 3,
        size: 58,
        image: images.room2,
      },
      {
        name: "Family Residence",
        price: price + 220,
        capacity: index % 3 === 0 ? 6 : 4,
        size: 88,
        image: images.room,
      },
    ],
  };
});
