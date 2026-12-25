import { destinations } from "./destinations";
import { images } from "./images";
import { slugify } from "./config";

export const guideCategories = [
  "Destination guides",
  "Travel tips",
  "Packing guides",
  "Budget travel",
  "Luxury travel",
  "Family travel",
  "Solo travel",
  "Adventure travel",
];
const entries: [string, string, string][] = [
  ["The Art of Slowing Down in Bali", "Destination guides", "bali"],
  ["A First-Timer's Guide to the Maldives", "Luxury travel", "maldives"],
  ["The Beautiful Backstreets of Kyoto", "Destination guides", "kyoto"],
  ["The Thoughtful Traveler's Packing List", "Packing guides", "switzerland"],
  ["Europe, Beautifully on a Budget", "Budget travel", "lisbon"],
  ["Your First Solo Journey, Reimagined", "Solo travel", "tokyo"],
  ["Little Travelers, Big Adventures", "Family travel", "singapore"],
  ["Finding Your Feet in the Alps", "Adventure travel", "switzerland"],
  ["How to Travel More Mindfully", "Travel tips", "bali"],
  ["A Food Lover's Weekend in Paris", "Destination guides", "paris"],
  ["Beyond the Infinity Pool", "Luxury travel", "santorini"],
  ["A Carry-On for Every Season", "Packing guides", "london"],
  ["Cape Town: Where the Wild Things Are", "Adventure travel", "cape-town"],
  ["Making Room for Family Memories", "Family travel", "sydney"],
  ["The Joy of Getting a Little Lost", "Solo travel", "venice"],
  ["Small Choices, Better Journeys", "Travel tips", "amsterdam"],
  ["Island Dreams Without the Splurge", "Budget travel", "phuket"],
  ["The Slow Guide to the Eternal City", "Destination guides", "rome"],
];

export const guides = entries.map((g, i) => {
  const d = destinations.find((d) => d.id === g[2])!;
  return {
    id: slugify(g[0]),
    title: g[0],
    category: g[1],
    destination: d.name,
    image: i === 3 ? images.hiking : d.image,
    author: ["Olivia Bennett", "James Mitchell", "Sofia Laurent"][i % 3],
    readTime: 5 + (i % 5),
    date: `2026-0${1 + Math.floor(i / 6)}-${String(5 + (i % 20)).padStart(2, "0")}`,
    excerpt: `A thoughtful collection of places, practical advice, and little discoveries for a more meaningful journey to ${d.name}.`,
    sections: [
      {
        title: "A different way to discover",
        content: `${d.description} The most memorable journeys are rarely the busiest. In ${d.name}, a little space in your itinerary can lead to your favorite discovery: a family-run cafe, a quiet neighborhood, or a conversation that changes how you see a place. This guide is an invitation to look beyond the obvious and find a rhythm of your own.`,
      },
      {
        title: "When to go",
        content: `For this illustrative itinerary, consider ${d.bestTime.toLowerCase()}. Every season has its own character, and traveling just outside the busiest weeks can offer a gentler experience. Check current local weather and seasonal opening times before making plans. Prices, schedules, and entry rules can change.`,
      },
      {
        title: "The experiences worth making time for",
        content: `Start with ${d.attractions[0]}, then give yourself an afternoon to discover ${d.attractions[1]}. Save time for ${d.attractions[2]} and at least one experience led by a local host. Ask questions, try something unfamiliar, and leave your phone in your pocket every now and then.`,
      },
      {
        title: "Stay thoughtfully, travel lightly",
        content: `Choose a locally connected stay, use public transport where practical, and support independent businesses. Pack comfortable walking shoes, a reusable bottle, and layers suited to your season. In ${d.name}, the local language is ${d.language} and the currency is the ${d.currency.toLowerCase()}. A few words in the local language go a long way.`,
      },
      {
        title: "Your journey, your pace",
        content:
          "Build your route around what brings you joy, not what a checklist tells you to see. Use our trip planner to organize your ideas and our budget calculator to make an illustrative estimate. This sample editorial is inspiration only, not official travel, immigration, medical, or financial advice. Verify important details with official sources.",
      },
    ],
  };
});
export type Guide = (typeof guides)[number];
