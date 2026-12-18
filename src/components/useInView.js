import { useEffect, useRef, useState } from "react";

// Becomes true once the element scrolls into view (and stays true).
// `threshold` is how far up the screen (0-1) the element's top must reach,
// so tall elements still trigger on short phone screens.
export default function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); io.disconnect(); } },
      { threshold: 0, rootMargin: `0px 0px -${Math.round(threshold * 100)}% 0px` }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);

  return [ref, inView];
}
