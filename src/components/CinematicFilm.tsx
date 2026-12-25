import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";

export function useCinematicFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  const [requested, setRequested] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (
      reduced ||
      connection?.saveData ||
      window.matchMedia("(prefers-reduced-data: reduce)").matches ||
      !window.matchMedia("(min-width: 801px)").matches
    )
      return;
    const timer = window.setTimeout(() => {
      const hero = document.querySelector(".home-hero");
      if (!hero || hero.getBoundingClientRect().bottom <= 0) return;
      setLoaded(true);
      setRequested(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, [reduced]);
  useEffect(() => {
    if (!video.current || !loaded) return;
    if (requested) void video.current.play().catch(() => setRequested(false));
    else video.current.pause();
  }, [requested, loaded]);
  useEffect(() => {
    if (!loaded || !video.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) setRequested(false);
      },
      { threshold: 0.05 },
    );
    observer.observe(video.current);
    return () => observer.disconnect();
  }, [loaded]);
  useEffect(() => {
    const pauseHidden = () => {
      if (document.hidden) setRequested(false);
    };
    const desktop = window.matchMedia("(min-width: 801px)");
    const pauseSmallScreen = () => {
      if (!desktop.matches) setRequested(false);
    };
    document.addEventListener("visibilitychange", pauseHidden);
    desktop.addEventListener("change", pauseSmallScreen);
    return () => {
      document.removeEventListener("visibilitychange", pauseHidden);
      desktop.removeEventListener("change", pauseSmallScreen);
    };
  }, []);
  const media =
    loaded && !failed ? (
      <video
        ref={video}
        className={`cinematic-film ${hasFrame ? "is-ready" : ""}`}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/andaman-film-poster.jpg"
        aria-hidden="true"
        disablePictureInPicture
        onPlaying={() => {
          setPlaying(true);
          setHasFrame(true);
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
      >
        <source src="/video/andaman-film.mp4" type="video/mp4" />
      </video>
    ) : null;
  const control = !failed ? (
    <button
      className="cinematic-film-control"
      type="button"
      title={playing ? "Pause the scenery" : "Play the scenery"}
      aria-label={playing ? "Pause background film" : "Play background film"}
      aria-pressed={playing}
      onClick={() => {
        setLoaded(true);
        setRequested(!playing);
      }}
    >
      {playing ? <Pause size={16} /> : <Play size={16} />}
    </button>
  ) : null;
  return { media, control };
}
