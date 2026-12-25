import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "motion/react";
import { Compass } from "lucide-react";
import { TravelProvider } from "./context/TravelContext";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import ErrorBoundary from "./components/ErrorBoundary";

const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationDetail = lazy(() =>
  import("./pages/Destinations").then((m) => ({
    default: m.DestinationDetail,
  })),
);
const Tours = lazy(() => import("./pages/Tours"));
const TourDetail = lazy(() =>
  import("./pages/Tours").then((m) => ({ default: m.TourDetail })),
);
const Hotels = lazy(() => import("./pages/Hotels"));
const HotelDetail = lazy(() =>
  import("./pages/Hotels").then((m) => ({ default: m.HotelDetail })),
);
const Experiences = lazy(() => import("./pages/Experiences"));
const Planner = lazy(() => import("./pages/Planner"));
const Budget = lazy(() => import("./pages/Budget"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Guides = lazy(() => import("./pages/Guides"));
const GuideDetail = lazy(() =>
  import("./pages/Guides").then((m) => ({ default: m.GuideDetail })),
);
const About = lazy(() => import("./pages/About"));
const Team = lazy(() => import("./pages/Team"));
const Contact = lazy(() => import("./pages/Contact"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Account = lazy(() => import("./pages/Account"));
const Legal = lazy(() => import("./pages/Legal"));
const Flights = lazy(() => import("./pages/Flights"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    else {
      const timer = setTimeout(
        () => document.getElementById(hash.slice(1))?.scrollIntoView(),
        150,
      );
      return () => clearTimeout(timer);
    }
  }, [pathname, hash]);
  return null;
}
function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      >
        <Compass size={40} strokeWidth={1} />
      </motion.div>
      <p>A little journey is loading...</p>
    </div>
  );
}
function AppRoutes() {
  const location = useLocation();
  return (
    <>
      <RouteEffects />
      <Suspense fallback={<PageLoader />}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <Routes location={location}>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="destinations" element={<Destinations />} />
              <Route path="destinations/:id" element={<DestinationDetail />} />
              <Route path="tours" element={<Tours />} />
              <Route path="tours/:id" element={<TourDetail />} />
              <Route path="hotels" element={<Hotels />} />
              <Route path="hotels/:id" element={<HotelDetail />} />
              <Route path="experiences" element={<Experiences />} />
              <Route path="planner" element={<Planner />} />
              <Route path="budget" element={<Budget />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="guides" element={<Guides />} />
              <Route path="guides/:id" element={<GuideDetail />} />
              <Route path="blog" element={<Guides journal />} />
              <Route path="blog/:id" element={<GuideDetail />} />
              <Route path="about" element={<About />} />
              <Route path="team" element={<Team />} />
              <Route path="contact" element={<Contact />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="faq" element={<Testimonials />} />
              <Route path="account" element={<Account />} />
              <Route path="login" element={<Account />} />
              <Route path="register" element={<Account register />} />
              <Route path="legal" element={<Legal />} />
              <Route path="credits" element={<Legal credits />} />
              <Route path="flights" element={<Flights />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </motion.div>
      </Suspense>
    </>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.4 }}>
        <TravelProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TravelProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
