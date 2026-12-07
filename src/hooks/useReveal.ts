import { useState } from "react";

/**
 * Progressive reveal for long grids. The first `step` items are shown, and each "view more"
 * adds another `step`. A batch that would leave a single card on its own absorbs it instead,
 * so a range of 8 photos shows whole rather than as 7 plus a lonely eighth.
 */
export function useReveal(total: number, step: number) {
  const [visibleCount, setVisibleCount] = useState(
    total <= step + 1 ? total : step,
  );

  const next = (() => {
    const candidate = Math.min(visibleCount + step, total);
    return total - candidate === 1 ? total : candidate;
  })();

  return {
    visibleCount,
    /** Cards the next click would add. */
    nextBatch: next - visibleCount,
    hasMore: next > visibleCount,
    showMore: () => setVisibleCount(next),
  };
}
