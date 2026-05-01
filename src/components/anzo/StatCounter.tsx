import React, { useEffect, useRef, useState } from 'react';

interface StatCounterProps {
  value: string;
  label: string;
}

const StatCounter: React.FC<StatCounterProps> = ({ value, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [animated, setAnimated] = useState(false);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
          if (match) {
            const num = parseFloat(match[1]);
            const suffix = match[2];
            const duration = 1500;
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - start) / duration, 1);
              const cur = Math.floor(num * p);
              setDisplay(`${cur}${suffix}`);
              if (p < 1) requestAnimationFrame(tick);
              else setDisplay(value);
            };
            requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, animated]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-500 mb-2">{display}</div>
      <div className="text-sm uppercase tracking-wider text-gray-600 font-medium">{label}</div>
    </div>
  );
};

export default StatCounter;
