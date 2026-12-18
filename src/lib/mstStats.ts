import { useEffect, useState } from "react";

export const DEFAULT_ACTIVE_VALIDATORS = 90000;

const VALIDATORS_COUNTER_URL =
  "https://mstscan.com/api/v2/tokens/0xA7060B2ac04c9b4d6BfC2D688953fC959Ef07C6e/counters";

/**
 * Fetches the live MST validator/holder count from mstscan and rounds down
 * to the nearest thousand, falling back to DEFAULT_ACTIVE_VALIDATORS.
 */
export function useActiveValidators(): number {
  const [activeValidators, setActiveValidators] = useState(
    DEFAULT_ACTIVE_VALIDATORS
  );

  useEffect(() => {
    const controller = new AbortController();

    fetch(VALIDATORS_COUNTER_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { token_holders_count?: string | number } | null) => {
        const count = Number(data?.token_holders_count);
        if (Number.isFinite(count) && count > 0) {
          setActiveValidators(1000 * Math.floor(count / 1000));
        }
      })
      .catch(() => {
        // Retain fallback count if network request fails or aborts.
      });

    return () => controller.abort();
  }, []);

  return activeValidators;
}
