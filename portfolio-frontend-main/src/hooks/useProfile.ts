'use client';

import { useEffect, useState } from 'react';
import { defaultProfile, type ProfileData } from '@/data/profile';

export function useProfile(): ProfileData {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        // Fetched via our own /api route (server-side Firestore read) rather
        // than the Firestore client SDK directly — some visitor networks
        // block firestore.googleapis.com outright (seen from mainland
        // China), which the client SDK can't route around even with
        // long-polling. Our own domain is always reachable to the visitor
        // since they're already loading the page from it.
        const res = await fetch('/api/profile', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as ProfileData;
        if (!cancelled) setProfile({ ...defaultProfile, ...data });
      } catch {
        // Keep the default fallback already in state.
      }
    }
    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return profile;
}
