import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ end, prefix = '', suffix = '', duration = 2200 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const isFloat = !Number.isInteger(end);
    const start = Date.now();
    const timer = setInterval(() => {
      const p = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const curr = eased * end;
      if (p >= 1) { setVal(end); clearInterval(timer); }
      else { setVal(isFloat ? +curr.toFixed(1) : Math.floor(curr)); }
    }, 16);
    return () => clearInterval(timer);
  }, [started, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{val}{suffix}
    </span>
  );
}
