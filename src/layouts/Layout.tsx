import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Heart,
  Camera,
  Menu,
  UserRound,
  X,
  Globe2,
} from "lucide-react";
import { siteConfig } from "../data/config";
import { useTravel } from "../context/TravelContext";
import { LinkButton, Logo, ThemeToggle, ToastRegion } from "../components/ui";
import ScrollToTop from "../components/ScrollToTop";
import QuickLookDrawer from "../components/QuickLookDrawer";
import RouteProgress from "../components/RouteProgress";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { wishlist } = useTravel();
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        document.querySelector<HTMLElement>(".mobile-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  return (
    <header
      className={`site-header ${pathname === "/" ? "home-header" : ""} ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-menu-open" : ""}`}
    >
      <div className="nav-container">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {siteConfig.navigation.map((n) => (
            <NavLink to={n.path} key={n.path} end={n.path === "/"}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <Link
            to="/wishlist"
            className="icon-button nav-wishlist"
            aria-label={`Wishlist, ${wishlist.length} saved items`}
          >
            <Heart size={19} />
            {wishlist.length > 0 && <span>{wishlist.length}</span>}
          </Link>
          <LinkButton to="/planner" className="nav-cta">
            Plan Your Trip
            <ArrowRight size={15} />
          </LinkButton>
          <button
            className="icon-button mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {siteConfig.navigation.map((n) => (
              <NavLink key={n.path} to={n.path}>
                {n.label}
                <ArrowRight size={16} />
              </NavLink>
            ))}
            <Link to="/planner">
              Trip Planner
              <ArrowRight size={16} />
            </Link>
            <Link to="/budget">
              Budget Calculator
              <ArrowRight size={16} />
            </Link>
            <Link to="/account">
              Demo Account
              <UserRound size={16} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo light />
            <p>
              Extraordinary places.
              <br />
              Thoughtfully designed journeys.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram placeholder, external website"
                target="_blank"
                rel="noreferrer"
              >
                <Camera size={18} />
              </a>
              <a
                href="https://www.pinterest.com/"
                aria-label="Pinterest, external website"
                target="_blank"
                rel="noreferrer"
              >
                <Globe2 size={18} />
              </a>
              <Link to="/contact" className="footer-contact">
                Let's talk travel
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/destinations">Destinations</Link>
            <Link to="/tours">Curated tours</Link>
            <Link to="/hotels">Beautiful stays</Link>
            <Link to="/experiences">Experiences</Link>
            <Link to="/wishlist">Your wishlist</Link>
          </div>
          <div className="footer-links">
            <h3>Your Journey</h3>
            <Link to="/planner">Trip planner</Link>
            <Link to="/budget">Budget calculator</Link>
            <Link to="/guides">Travel guides</Link>
            <Link to="/blog">The journal</Link>
            <Link to="/account">Demo account</Link>
          </div>
          <div className="footer-links">
            <h3>Traveluxe</h3>
            <Link to="/about">Our story</Link>
            <Link to="/team">Meet the team</Link>
            <Link to="/testimonials">Reviews & FAQs</Link>
            <Link to="/contact">Get in touch</Link>
            <Link to="/credits">Photography credits</Link>
          </div>
        </div>
        <div className="footer-demo">
          <span className="demo-dot" />
          Made for inspiration. All prices, reviews, offers, and booking
          interactions are sample content. No real reservations or payments.
        </div>
        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} Traveluxe. {siteConfig.credit}
          </span>
          <div>
            <Link to="/legal">Privacy & Terms</Link>
            <span>English / USD</span>
          </div>
        </div>
        <div className="footer-signature" aria-hidden="true">
          {siteConfig.name}
          <span>.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <RouteProgress />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ToastRegion />
      <ScrollToTop />
      <QuickLookDrawer />
    </>
  );
}
