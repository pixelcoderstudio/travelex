import { ArrowLeft, Compass, Home } from "lucide-react";
import { LinkButton } from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export default function NotFound() {
  usePageMeta("A Little Off the Beaten Path");
  return (
    <section className="not-found">
      <div className="container">
        <Compass size={75} strokeWidth={0.8} />
        <p className="eyebrow">A little off the beaten path</p>
        <span className="not-found-number">404</span>
        <h1>Even explorers take a wrong turn.</h1>
        <p>
          This page seems to have wandered off. There is still a whole world
          waiting to be discovered.
        </p>
        <div className="centered-action">
          <LinkButton to="/">
            <Home size={17} />
            Back to Traveluxe
          </LinkButton>
          <LinkButton to="/destinations" variant="outline">
            <ArrowLeft size={17} />
            Explore Destinations
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
