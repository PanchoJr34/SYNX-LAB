import { useEffect, useState } from 'react';

// Device performance tiers: high (full motion), mid (main ribbon only), low (static).
export function detectPerfTier() {
  if (typeof window === 'undefined') return 'low';
  // Supports ?tier=high|mid|low query param for testing.
  const forced = new URLSearchParams(window.location.search).get('tier');
  if (['high', 'mid', 'low'].includes(forced)) return forced;
  const mq = (q) => window.matchMedia(q).matches;
  const nav = window.navigator;
  if (mq('(prefers-reduced-motion: reduce)') || nav.connection?.saveData) return 'low';
  const cores = nav.hardwareConcurrency || 4;
  const memory = nav.deviceMemory || 8;
  const touchFirst = mq('(hover: none), (pointer: coarse)');
  if (touchFirst || window.innerWidth < 900 || cores < 8 || memory < 8) return 'mid';
  return 'high';
}

export function usePerfTier() {
  const [tier, setTier] = useState(detectPerfTier);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setTier(detectPerfTier());
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return tier;
}

