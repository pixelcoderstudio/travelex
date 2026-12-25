import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Grid2X2 } from "lucide-react";
import { Modal } from "./ui";

export function TourGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  useEffect(() => {
    if (active === null) return;
    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight")
        setActive((current) => ((current || 0) + 1) % images.length);
      if (e.key === "ArrowLeft")
        setActive(
          (current) => ((current || 0) - 1 + images.length) % images.length,
        );
    };
    window.addEventListener("keydown", keyHandler);
    return () => window.removeEventListener("keydown", keyHandler);
  }, [active, images.length]);
  return (
    <>
      <div className="tour-gallery">
        {images.slice(0, 3).map((image, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Open ${title} photo ${i + 1}`}
          >
            <img
              src={image}
              alt={`${title}, gallery image ${i + 1}`}
              loading={i ? "lazy" : "eager"}
            />
            {i === 2 && (
              <span>
                <Grid2X2 size={16} />
                View all photos
              </span>
            )}
          </button>
        ))}
      </div>
      <Modal
        open={active !== null}
        onClose={close}
        title={`${title} | ${(active || 0) + 1} / ${images.length}`}
        className="lightbox"
      >
        {active !== null && (
          <div className="lightbox-content">
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={images[active]}
                alt={`${title}, photo ${active + 1}`}
              />
            </AnimatePresence>
            <button
              className="lightbox-prev"
              aria-label="Previous photo"
              onClick={() =>
                setActive((active - 1 + images.length) % images.length)
              }
            >
              <ChevronLeft />
            </button>
            <button
              className="lightbox-next"
              aria-label="Next photo"
              onClick={() => setActive((active + 1) % images.length)}
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </Modal>
    </>
  );
}

export function FAQAccordion({
  items,
}: {
  items: { question: string; answer: string; category?: string }[];
}) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div
          className={`faq-item ${open === item.question ? "is-open" : ""}`}
          key={item.question}
        >
          <h3>
            <button
              onClick={() =>
                setOpen(open === item.question ? null : item.question)
              }
              aria-expanded={open === item.question}
              aria-controls={`faq-answer-${i}`}
            >
              <span>{item.question}</span>
              <span className="accordion-symbol">
                {open === item.question ? "-" : "+"}
              </span>
            </button>
          </h3>
          <AnimatePresence initial={false}>
            {open === item.question && (
              <motion.div
                id={`faq-answer-${i}`}
                role="region"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <p>{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
