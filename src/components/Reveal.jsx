import { motion, useReducedMotion } from "framer-motion";

const OFFSET = 60;
const FROM = {
  up: { y: OFFSET },
  down: { y: -OFFSET },
  left: { x: OFFSET },
  right: { x: -OFFSET },
};

// Element gleitet beim Scrollen ins Bild (wie "ShiftUp" der alten Seite).
export default function Reveal({ as = "div", delay = 0, direction = "up", duration = 0.9, className, style, children }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, x: 0, y: 0, ...(reduce ? {} : FROM[direction]) }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}
