import {
  useEffect,
  useId,
  useRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Heart,
  Info,
  Minus,
  Moon,
  Plus,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useTravel } from "../context/TravelContext";
import { siteConfig } from "../data/config";
import type { WishlistType } from "../data/types";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="brand-mark">
        <Compass size={29} strokeWidth={1.25} />
      </span>
      {siteConfig.name}
      <span className="brand-dot">.</span>
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string }) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`btn btn-${variant} ${className}`}
      {...(props as object)}
    >
      {children}
    </motion.button>
  );
}
export function LinkButton({
  to,
  children,
  variant = "primary",
  className = "",
}: {
  to: string;
  children: ReactNode;
  variant?: string;
  className?: string;
}) {
  return (
    <Link className={`btn btn-${variant} ${className}`} to={to}>
      {children}
    </Link>
  );
}
export function TextLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className="text-link">
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-35px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  centered = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  centered?: boolean;
}) {
  return (
    <Reveal className={`section-heading ${centered ? "centered" : ""}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {action && <div className="heading-action">{action}</div>}
    </Reveal>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <Reveal>
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{eyebrow || title}</span>
          </div>
          <p className="eyebrow">{eyebrow || "The Traveluxe collection"}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </Reveal>
      </div>
    </section>
  );
}
export function ImageHero({
  image,
  eyebrow,
  title,
  description,
  children,
}: {
  image: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="image-hero">
      <img src={image} alt={title} className="image-hero-photo" />
      <div className="image-hero-shade" />
      <div className="container image-hero-content">
        <Reveal>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {description && <p>{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
export function DemoNotice({
  children,
  compact = false,
}: {
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <p className={`demo-notice ${compact ? "compact" : ""}`}>
      <Info size={15} />
      <span>
        {children ||
          "A little transparency: all prices, ratings, reviews, properties, and offers are sample content. No live availability or real bookings."}
      </span>
    </p>
  );
}
export function WishlistButton({
  type,
  id,
  className = "",
}: {
  type: WishlistType;
  id: string;
  className?: string;
}) {
  const { isSaved, toggleWishlist } = useTravel();
  const saved = isSaved(type, id);
  return (
    <button
      type="button"
      className={`wishlist-button ${saved ? "saved" : ""} ${className}`}
      onClick={() => toggleWishlist(type, id)}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={saved}
    >
      <Heart
        size={19}
        fill={saved ? "currentColor" : "none"}
        strokeWidth={1.6}
      />
    </button>
  );
}
export function ThemeToggle() {
  const { theme, setTheme } = useTravel();
  return (
    <button
      className="icon-button"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
export function TravelerSelector({
  value,
  onChange,
  label = "Travelers",
  max = 20,
}: {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  max?: number;
}) {
  return (
    <div className="traveler-field">
      <span className="field-label">{label}</span>
      <div className="quantity">
        <button
          type="button"
          aria-label={`Fewer ${label.toLowerCase()}`}
          disabled={value <= 1}
          onClick={() => onChange(Math.max(1, value - 1))}
        >
          <Minus size={15} />
        </button>
        <output aria-live="polite">
          {value} {value === 1 ? "guest" : "guests"}
        </output>
        <button
          type="button"
          aria-label={`More ${label.toLowerCase()}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus size={15} />
        </button>
      </div>
    </div>
  );
}
export function EmptyState({
  title = "A world of possibilities awaits",
  description = "Try a different search, or clear your filters to find a little inspiration.",
  action,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <Compass size={40} strokeWidth={1} />
      <h3>{title}</h3>
      <p>{description}</p>
      {action}
    </div>
  );
}
export function SearchField({
  value,
  onChange,
  placeholder = "Search destinations...",
  label = "Search",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  label?: string;
}) {
  return (
    <label className="search-field">
      <Search size={19} />
      <input
        aria-label={label}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
export function SelectField({
  label,
  value,
  onChange,
  options,
  allLabel = "All",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  allLabel?: string;
  required?: boolean;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      >
        {allLabel && <option value="">{allLabel}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Pagination({
  page,
  total,
  onChange,
}: {
  page: number;
  total: number;
  onChange: (p: number) => void;
}) {
  if (total <= 1) return null;
  return (
    <nav className="pagination" aria-label="Pagination">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          className={page === i + 1 ? "active" : ""}
          aria-label={`Page ${i + 1}`}
          aria-current={page === i + 1 ? "page" : undefined}
          onClick={() => onChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
      <button disabled={page === total} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </nav>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  className = "",
  drawer = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  drawer?: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => panel.current?.focus(), 20);
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const nodes = panel.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), a[href], input, select, textarea, [tabindex="0"]',
        );
        if (!nodes?.length) {
          e.preventDefault();
          return;
        }
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first ||
            document.activeElement === panel.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", keyHandler);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", keyHandler);
      previous?.focus();
    };
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className={`modal-backdrop ${drawer ? "drawer-backdrop" : ""}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            ref={panel}
            className={`modal-panel ${className}`}
            initial={{
              opacity: 0,
              x: drawer ? 45 : 0,
              y: drawer ? 0 : 25,
              scale: drawer ? 1 : 0.98,
            }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: drawer ? 35 : 0, y: drawer ? 0 : 15 }}
          >
            <div className="modal-header">
              <h2 id={titleId}>{title}</h2>
              <button
                className="icon-button"
                aria-label="Close dialog"
                onClick={onClose}
              >
                <X size={22} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ToastNotification({
  id,
  message,
  type,
}: {
  id: number;
  message: string;
  type: string;
}) {
  const { dismissToast } = useTravel();
  useEffect(() => {
    const timeout = window.setTimeout(() => dismissToast(id), 4800);
    return () => clearTimeout(timeout);
  }, [id, dismissToast]);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 35 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 35 }}
      className={`toast toast-${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      {type === "success" ? <CheckCircle2 size={21} /> : <Info size={21} />}
      <span>{message}</span>
      <button
        onClick={() => dismissToast(id)}
        aria-label="Dismiss notification"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}
export function ToastRegion() {
  const { toasts } = useTravel();
  return (
    <div className="toast-region" role="region" aria-label="Notifications">
      <AnimatePresence>
        {toasts.map((t) => (
          <ToastNotification key={t.id} {...t} />
        ))}
      </AnimatePresence>
    </div>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={17} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
export function useShare() {
  const { notify } = useTravel();
  return async (title: string) => {
    try {
      if (navigator.share)
        await navigator.share({ title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        notify("Link copied. Share a little travel inspiration.");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError")
        notify("Copy this page address from your browser to share it.", "info");
    }
  };
}
