export const siteConfig = {
  name: "Traveluxe",
  tagline: "Discover More. Travel Beyond.",
  studio: "PixelCoderStudio",
  credit: "Designed by PixelCoderStudio at Megamart.",
  email: "hello@traveluxe.example",
  phone: "+1 (555) 012-3456",
  address: "24 Wanderlust Avenue, London, UK (sample office)",
  currency: "USD",
  navigation: [
    { label: "Home", path: "/" },
    { label: "Destinations", path: "/destinations" },
    { label: "Tours", path: "/tours" },
    { label: "Hotels", path: "/hotels" },
    { label: "Experiences", path: "/experiences" },
    { label: "Travel Guides", path: "/guides" },
    { label: "About", path: "/about" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ],
};

export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: siteConfig.currency,
    maximumFractionDigits: 0,
  }).format(value);

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const today = () => new Date().toLocaleDateString("en-CA");
