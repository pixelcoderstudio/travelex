import { useEffect } from "react";
import { siteConfig } from "../data/config";

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | ${siteConfig.name}`;
    const text =
      description ||
      `${title}. Discover thoughtfully curated destinations, beautiful stays, and meaningful journeys with Traveluxe. A frontend travel demonstration.`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", text);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", document.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", text);
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${window.location.pathname}`;
  }, [title, description]);
}
