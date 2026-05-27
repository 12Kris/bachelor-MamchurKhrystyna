import { useEffect, useState } from 'react';

// Cycles through `steps` while `active` is true, returning the current label.
// Returns the first step when inactive; the index keeps advancing only while active.
export function useRotatingStep(steps, active, intervalMs = 1800) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % steps.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [active, steps.length, intervalMs]);

  return steps[index];
}
