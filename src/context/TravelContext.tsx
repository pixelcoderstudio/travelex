import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type {
  Preferences,
  Trip,
  WishlistItem,
  WishlistType,
} from "../data/types";

type Toast = {
  id: number;
  message: string;
  type: "success" | "info" | "error";
};
type Preview = { type: "tour" | "hotel"; id: string } | null;
type TravelContextValue = {
  preview: Preview;
  openPreview: (type: "tour" | "hotel", id: string) => void;
  closePreview: () => void;
  theme: string;
  setTheme: (theme: string) => void;
  wishlist: WishlistItem[];
  toggleWishlist: (type: WishlistType, id: string) => void;
  isSaved: (type: WishlistType, id: string) => boolean;
  recent: string[];
  addRecent: (id: string) => void;
  trips: Trip[];
  saveTrip: (trip: Trip) => void;
  deleteTrip: (id: string) => void;
  preferences: Preferences;
  setPreferences: (preferences: Preferences) => void;
  profile: { name: string } | null;
  setProfile: (profile: { name: string } | null) => void;
  toasts: Toast[];
  notify: (message: string, type?: Toast["type"]) => void;
  dismissToast: (id: number) => void;
};
const TravelContext = createContext<TravelContextValue | null>(null);

export function TravelProvider({ children }: { children: ReactNode }) {
  const [preview, setPreview] = useState<Preview>(null);
  const openPreview = useCallback(
    (type: "tour" | "hotel", id: string) => setPreview({ type, id }),
    [],
  );
  const closePreview = useCallback(() => setPreview(null), []);
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const [wishlist, setWishlist] = useLocalStorage<WishlistItem[]>(
    "wishlist",
    [],
  );
  const [recent, setRecent] = useLocalStorage<string[]>("recent", []);
  const [trips, setTrips] = useLocalStorage<Trip[]>("trips", []);
  const [preferences, setPreferences] = useLocalStorage<Preferences>(
    "preferences",
    { travelStyle: "Thoughtful luxury", travelers: 2, newsletter: false },
  );
  const [profile, setProfile] = useLocalStorage<{ name: string } | null>(
    "profile",
    null,
  );
  const [toasts, setToasts] = useState<Toast[]>([]);

  const notify = useCallback(
    (message: string, type: Toast["type"] = "success") => {
      setToasts((current) => [
        ...current.slice(-2),
        { id: Date.now() + Math.random(), message, type },
      ]);
    },
    [],
  );
  const dismissToast = useCallback(
    (id: number) => setToasts((current) => current.filter((t) => t.id !== id)),
    [],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  useEffect(() => {
    const warn = () =>
      notify(
        "Browser storage is unavailable or full. Changes may not persist.",
        "error",
      );
    window.addEventListener("traveluxe-storage-error", warn);
    return () => window.removeEventListener("traveluxe-storage-error", warn);
  }, [notify]);

  const isSaved = (type: WishlistType, id: string) =>
    wishlist.some((item) => item.type === type && item.id === id);
  const toggleWishlist = (type: WishlistType, id: string) => {
    const saved = isSaved(type, id);
    setWishlist((items) =>
      saved
        ? items.filter((item) => !(item.id === id && item.type === type))
        : [...items, { type, id }],
    );
    notify(
      saved
        ? "Removed from your wishlist."
        : "A little inspiration, saved to your wishlist.",
    );
  };
  const addRecent = useCallback(
    (id: string) =>
      setRecent((ids) =>
        [id, ...ids.filter((item) => item !== id)].slice(0, 6),
      ),
    [setRecent],
  );
  const saveTrip = (trip: Trip) => {
    setTrips((current) => [trip, ...current.filter((t) => t.id !== trip.id)]);
    notify("Your itinerary is saved in this browser.");
  };
  const deleteTrip = (id: string) => {
    setTrips((current) => current.filter((t) => t.id !== id));
    notify("Saved trip removed.");
  };

  return (
    <TravelContext.Provider
      value={{
        preview,
        openPreview,
        closePreview,
        theme,
        setTheme,
        wishlist,
        toggleWishlist,
        isSaved,
        recent,
        addRecent,
        trips,
        saveTrip,
        deleteTrip,
        preferences,
        setPreferences,
        profile,
        setProfile,
        toasts,
        notify,
        dismissToast,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const context = useContext(TravelContext);
  if (!context) throw new Error("useTravel must be used within TravelProvider");
  return context;
}
