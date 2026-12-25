import { unsplash } from "./images";

const portraits = [
  "photo-1580489944761-15a19d654956",
  "photo-1500648767791-00dcc994a43e",
  "photo-1534528741775-53994a69daeb",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1531123897727-8f129e1688ce",
  "photo-1517841905240-472988babdf9",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1524504388940-b1c1722653e1",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1488426862026-3ee34a7d66df",
];
const entries = [
  ["Olivia Bennett", "Founder & Travel Curator", "European journeys", 14],
  ["James Mitchell", "Adventure Specialist", "Mountains & wild places", 11],
  [
    "Sofia Laurent",
    "Luxury Travel Consultant",
    "Island & boutique escapes",
    12,
  ],
  ["Daniel Kim", "Asia Destination Expert", "Japan & Southeast Asia", 9],
  ["Amara Okafor", "Safari & Wildlife Specialist", "Africa & conservation", 10],
  ["Isabella Rossi", "Honeymoon Travel Planner", "Romantic Italian escapes", 8],
  [
    "Noah Williams",
    "Family Travel Consultant",
    "Multigenerational adventures",
    7,
  ],
  ["Maya Chen", "Cultural Tour Specialist", "Art, food & local stories", 9],
  ["Lucas Martin", "Journey Support Lead", "Thoughtful travel assistance", 6],
  ["Emma Wilson", "Guest Experience Consultant", "Personal travel planning", 8],
];
export const team = entries.map((p, i) => ({
  id: String(i + 1),
  name: String(p[0]),
  role: String(p[1]),
  expertise: String(p[2]),
  experience: Number(p[3]),
  image: unsplash(portraits[i], 600),
  bio: `${p[0]} believes the best journeys begin with a genuine conversation. With ${p[3]} years of illustrative experience and a special love for ${String(p[2]).toLowerCase()}, this sample team member brings curiosity, local insight, and a personal touch to every itinerary. All profiles are fictional demonstration content.`,
}));
export type TeamMember = (typeof team)[number];
