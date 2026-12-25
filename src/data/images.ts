export const pexels = (id: number, _width = 1000) => `/images/pexels-${id}.jpg`;
export const unsplash = (id: string, _width = 1000) => `/images/${id}.jpg`;

export const images = {
  hero: "/images/maldives-hero.jpg",
  cinematic: "/images/andaman-bay.jpg",
  mayaBay: "/images/maya-bay.jpg",
  baliCoast: "/images/bali-coast.jpg",
  santoriniSunset: "/images/santorini-sunset.jpg",
  maldives: pexels(1456294),
  bali: "/images/bali.jpg",
  santorini: "/images/santorini.jpg",
  kyoto: pexels(16226404),
  mountain: unsplash("photo-1464822759023-fed622ff2c3b"),
  resort: "/images/resort.jpg",
  pool: pexels(35236021),
  sunset: pexels(23696832),
  room: unsplash("photo-1611892440504-42a792e24d32"),
  room2: unsplash("photo-1590490360182-c33d57733427"),
  beach: pexels(3601425),
  hiking: unsplash("photo-1551632811-561732d1e306"),
  food: unsplash("photo-1555939594-58d7cb561ad1"),
  safari: unsplash("photo-1516426122078-c23e76319801"),
  diving: unsplash("photo-1544551763-46a013bb70d5"),
};

export const photographyCredits = [
  [
    "Silent Sightseer",
    "Silent Andaman lagoon film and derived poster",
    "https://www.pexels.com/@silent-sightseer-208940871/",
  ],
  [
    "Kirandeep Singh Walia",
    "Cinematic Andaman coastline",
    "https://www.pexels.com/@kirandeepsingh/",
  ],
  [
    "Siarhei Nester",
    "Maya Bay beach collection",
    "https://www.pexels.com/@siarhei-nester-318033361/",
  ],
  [
    "Phonsay Phothisomphane",
    "Kelingking Beach, Bali",
    "https://www.pexels.com/@phonsay-phothisomphane-28825/",
  ],
  [
    "alberto",
    "Santorini village at sunset",
    "https://www.pexels.com/@alberto-20714857/",
  ],
  [
    "Asad Photo Maldives",
    "Maldives aerial and resort sunset",
    "https://www.pexels.com/@asadphoto/",
  ],
  [
    "AXP Photography",
    "Santorini blue-domed church",
    "https://www.pexels.com/@axp-photography-500641970/",
  ],
  [
    "Balazs Simon",
    "Kiyomizu-dera Temple, Kyoto",
    "https://www.pexels.com/@balazsimon/",
  ],
  ["Tom Fisk", "Bali seaside resort", "https://www.pexels.com/@tomfisk/"],
  [
    "Geek Wandering",
    "Maldives infinity pool",
    "https://www.pexels.com/@geek-wandering-420882909/",
  ],
];
