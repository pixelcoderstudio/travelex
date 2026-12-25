import { motion, useReducedMotion, useScroll } from "motion/react";

export default function RouteProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  return (
    <div className="route-progress" aria-hidden="true">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        transition={
          reduced ? { duration: 0 } : { duration: 0.12, ease: "linear" }
        }
      />
    </div>
  );
}
