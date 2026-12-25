import { destinations } from "./destinations";
import { slugify } from "./config";
import { images } from "./images";

export const tourCategories = [
  "Beach Holidays",
  "Adventure Tours",
  "Luxury Escapes",
  "Family Vacations",
  "Honeymoon Packages",
  "Cultural Tours",
  "City Breaks",
  "Wildlife Experiences",
  "Mountain Adventures",
  "Weekend Getaways",
];
export type Tour = {
  id: string;
  name: string;
  destination: string;
  destinationId: string;
  country: string;
  image: string;
  gallery: string[];
  category: string;
  price: number;
  oldPrice: number;
  duration: number;
  groupSize: number;
  difficulty: string;
  type: string;
  rating: number;
  reviews: number;
  description: string;
  highlights: string[];
  itinerary: { title: string; content: string }[];
  included: string[];
  excluded: string[];
};

const packages: [string, string, number, number, number][] = [
  ["Bali: Island of the Gods", "bali", 899, 7, 0],
  ["A Greek Island Reverie", "santorini", 1499, 6, 4],
  ["The Maldivian Escape", "maldives", 1899, 5, 2],
  ["The Grand Alpine Journey", "switzerland", 2199, 8, 8],
  ["Paris, Beautifully Unhurried", "paris", 1299, 5, 5],
  ["London Beyond the Landmarks", "london", 1399, 5, 6],
  ["Desert Days & Dubai Nights", "dubai", 1199, 5, 2],
  ["Tokyo, A Different Perspective", "tokyo", 1799, 7, 6],
  ["A Taste of Singapore", "singapore", 1099, 4, 9],
  ["The Eternal Roman Holiday", "rome", 1299, 6, 5],
  ["Barcelona in Full Color", "barcelona", 1099, 5, 6],
  ["Istanbul Between Two Worlds", "istanbul", 899, 6, 5],
  ["Bangkok & the River of Kings", "bangkok", 699, 5, 6],
  ["New York, Your Way", "new-york", 1699, 6, 6],
  ["Sydney Coast to Countryside", "sydney", 1899, 8, 3],
  ["Cape Town & the Wild Coast", "cape-town", 1299, 8, 7],
  ["Phuket Island Hopping", "phuket", 799, 6, 0],
  ["Venetian Romance", "venice", 1399, 4, 4],
  ["Mauritius, Beyond the Beach", "mauritius", 1599, 7, 0],
  ["Amsterdam on Two Wheels", "amsterdam", 1199, 4, 9],
  ["The Quiet Beauty of Kyoto", "kyoto", 1699, 7, 5],
  ["Kuala Lumpur Family Discovery", "kuala-lumpur", 699, 5, 3],
  ["Lisbon & the Atlantic Light", "lisbon", 999, 5, 6],
  ["Seychelles, Naturally Yours", "seychelles", 1999, 8, 4],
  ["Bali Jungle & Summit Adventure", "bali", 1199, 9, 1],
  ["Swiss Peaks & Hidden Trails", "switzerland", 2499, 10, 8],
  ["Maldives Family Island Days", "maldives", 2299, 7, 3],
  ["A Weekend in Paris", "paris", 699, 3, 9],
  ["Kyoto Temples & Mountain Paths", "kyoto", 1899, 9, 1],
  ["Cape Town Safari Stories", "cape-town", 2099, 10, 7],
  ["Santorini Private Villa Escape", "santorini", 2699, 7, 2],
  ["Phuket Wellness & Wonder", "phuket", 1099, 8, 2],
  ["Rome with the Whole Family", "rome", 1599, 7, 3],
  ["Desert Trails of Dubai", "dubai", 999, 4, 1],
  ["Sydney to the Blue Mountains", "sydney", 1599, 6, 8],
  ["Lisbon Food & Heritage Weekend", "lisbon", 599, 3, 9],
];

export const tours: Tour[] = packages.map((p, index) => {
  const d = destinations.find((d) => d.id === p[1])!;
  return {
    id: slugify(p[0]),
    name: p[0],
    destination: d.name,
    destinationId: d.id,
    country: d.country,
    image:
      index === 0
        ? images.baliCoast
        : index === 1
          ? images.santoriniSunset
          : index === 2
            ? images.resort
            : d.image,
    gallery:
      index < 3
        ? [
            index === 0
              ? images.baliCoast
              : index === 1
                ? images.santoriniSunset
                : images.resort,
            ...d.gallery.slice(0, 2),
          ]
        : d.gallery,
    category: tourCategories[p[4]],
    price: p[2],
    oldPrice: Math.round(p[2] * 1.2),
    duration: p[3],
    groupSize: [8, 12, 6, 16][index % 4],
    difficulty: p[4] === 8 ? "Challenging" : p[4] === 1 ? "Moderate" : "Easy",
    type: index % 3 === 0 ? "Private" : "Small group",
    rating: [4.9, 4.8, 4.9, 4.7][index % 4],
    reviews: 48 + index * 7,
    description: `Experience ${d.name} at a more meaningful pace. ${d.description} This thoughtfully designed ${p[3]}-day sample journey pairs unforgettable highlights with time to follow your curiosity, guided by people who call this place home.`,
    highlights: [
      `Explore ${d.attractions[0]} with a local expert`,
      `A fresh perspective on ${d.attractions[1]}`,
      "Thoughtfully selected boutique accommodation",
      "Authentic regional dining and unhurried free time",
    ],
    itinerary: Array.from({ length: p[3] }, (_, day) => ({
      title:
        day === 0
          ? `Welcome to ${d.name}`
          : day === p[3] - 1
            ? "Until next time"
            : [
                `Discover ${d.attractions[0]}`,
                `Explore ${d.attractions[1]}`,
                "A taste of local life",
                `The beauty of ${d.attractions[2]}`,
                "A day at your own pace",
              ][(day - 1) % 5],
      content:
        day === 0
          ? "Arrive at your own pace. Your sample itinerary includes an airport transfer, time to settle into your boutique stay, and a relaxed welcome dinner."
          : day === p[3] - 1
            ? "Enjoy a final leisurely breakfast before your suggested airport transfer. Take home new perspectives and memories to return to."
            : `After breakfast, join your local guide to discover ${d.attractions[(day - 1) % 3]}. Enjoy a regional lunch, an optional afternoon activity, and an evening at leisure. Activities and timings are illustrative.`,
    })),
    included: [
      "Selected accommodation",
      "Daily breakfast",
      "Local English-speaking guide",
      "Scheduled local transfers",
      "Listed guided experiences",
    ],
    excluded: [
      "International flights",
      "Travel insurance",
      "Visa and entry fees",
      "Personal purchases",
      "Optional experiences and tips",
    ],
  };
});
