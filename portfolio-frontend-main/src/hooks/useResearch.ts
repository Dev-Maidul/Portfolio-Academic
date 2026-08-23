'use client';

import { useEffect, useState } from 'react';
import { defaultResearch, type ResearchItem } from '@/data/research';

export function useResearch(): ResearchItem[] {
  const [research, setResearch] = useState<ResearchItem[]>(defaultResearch);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        // See useProfile.ts for why this goes through our own /api route
        // instead of calling the Firestore client SDK directly.
        const res = await fetch('/api/research', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as ResearchItem[];
        if (!cancelled) setResearch(data);
      } catch {
        // Keep the default fallback already in state.
      }
    }
    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return research;
}
