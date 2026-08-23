import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { defaultProjects, type Project } from '@/data/projects';

const COLLECTION = 'projects';

export async function getProjects(): Promise<Project[]> {
  const snapshot = await getDocs(collection(db, COLLECTION));
  if (snapshot.empty) return defaultProjects;

  const projects = snapshot.docs.map(
    d => ({ ...(d.data() as Omit<Project, '_id'>), _id: d.id }) as Project,
  );
  return projects.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));
}

export async function getProjectById(
  id: string,
): Promise<Project | undefined> {
  const snap = await getDoc(doc(db, COLLECTION, id));
  if (!snap.exists()) {
    return defaultProjects.find(p => p._id === id);
  }
  return { ...(snap.data() as Omit<Project, '_id'>), _id: snap.id };
}

export async function createProject(
  project: Omit<Project, '_id'>,
): Promise<Project> {
  const ref = await addDoc(collection(db, COLLECTION), project);
  return { ...project, _id: ref.id };
}

export async function updateProject(
  id: string,
  updates: Partial<Omit<Project, '_id'>>,
): Promise<Project> {
  await updateDoc(doc(db, COLLECTION, id), updates);
  const updated = await getProjectById(id);
  return updated as Project;
}

export async function deleteProject(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}

export async function reorderProjects(orderedIds: string[]): Promise<void> {
  const batch = writeBatch(db);
  orderedIds.forEach((id, index) => {
    batch.update(doc(db, COLLECTION, id), { order: index });
  });
  await batch.commit();
}
