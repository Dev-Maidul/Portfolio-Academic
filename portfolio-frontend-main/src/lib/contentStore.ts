import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { defaultProfile, type ProfileData } from '@/data/profile';
import { defaultResearch, type ResearchItem } from '@/data/research';

const CONTENT_COLLECTION = 'content';
const PROFILE_DOC = 'profile';
const RESEARCH_DOC = 'research';

export async function getProfile(): Promise<ProfileData> {
  const snap = await getDoc(doc(db, CONTENT_COLLECTION, PROFILE_DOC));
  if (!snap.exists()) return defaultProfile;
  return { ...defaultProfile, ...(snap.data() as Partial<ProfileData>) };
}

export async function updateProfile(
  updates: Partial<ProfileData>,
): Promise<void> {
  await setDoc(doc(db, CONTENT_COLLECTION, PROFILE_DOC), updates, {
    merge: true,
  });
}

export async function getResearch(): Promise<ResearchItem[]> {
  const snap = await getDoc(doc(db, CONTENT_COLLECTION, RESEARCH_DOC));
  if (!snap.exists()) return defaultResearch;
  const data = snap.data() as { items?: ResearchItem[] };
  return data.items ?? defaultResearch;
}

export async function updateResearch(items: ResearchItem[]): Promise<void> {
  await setDoc(doc(db, CONTENT_COLLECTION, RESEARCH_DOC), { items });
}
