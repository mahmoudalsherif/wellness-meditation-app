// hooks/useInView.js
// Lightweight IntersectionObserver hook — triggers once when element enters viewport

import { useEffect, useRef, useState } from "react";

/**
 * @param {Object} options  - IntersectionObserver options
 * @param {number} options.threshold  - 0–1, default 0.15
 * @param {string} options.rootMargin - default "0px"
 * @param {boolean} options.once     - fire once then disconnect, default true
 * @returns {{ ref, inView }}
 */
export function useInView({
  threshold  = 0.15,
  rootMargin = "0px",
  once       = true,
} = {}) {
  const ref    = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
