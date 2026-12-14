import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Überschrift im Schreibmaschinen-Stil: Buchstaben erscheinen nacheinander.
// Zeilenumbruch mit "\n" im Text.
export default function AnimatedText({ text, as: Tag = "h2", className = "", delay = 0, speed = 0.08 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const chars = [...text];
  const total = chars.length;
  const [count, setCount] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce || !inView) return;
    let i = 0;
    let typer;
    const start = setTimeout(() => {
      typer = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= total) clearInterval(typer);
      }, speed * 1000);
    }, delay * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(typer);
    };
  }, [inView, reduce, total, delay, speed]);

  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, " ")}>
      <span aria-hidden="true">
        {chars.map((ch, i) => (
          <span key={i}>
            {ch === "\n" ? (
              <br />
            ) : (
              <span style={{ visibility: i < count ? "visible" : "hidden" }}>{ch}</span>
            )}
          </span>
        ))}
      </span>
    </Tag>
  );
}
