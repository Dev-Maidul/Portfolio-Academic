'use client';

import { useEffect, useState } from 'react';
import { defaultResearch, type ResearchItem } from '@/data/research';
import { getResearch } from '@/lib/contentStore';

export function useResearch(): ResearchItem[] {
  const [research, setResearch] = useState<ResearchItem[]>(defaultResearch);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const data = await getResearch();
      if (!cancelled) setResearch(data);
    }
    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return research;
}
