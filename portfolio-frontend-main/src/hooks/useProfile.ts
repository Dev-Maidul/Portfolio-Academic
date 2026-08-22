'use client';

import { useEffect, useState } from 'react';
import { defaultProfile, type ProfileData } from '@/data/profile';
import { getProfile } from '@/lib/contentStore';

export function useProfile(): ProfileData {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const data = await getProfile();
      if (!cancelled) setProfile(data);
    }
    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return profile;
}
