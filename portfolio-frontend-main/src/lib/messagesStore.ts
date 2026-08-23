import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

const COLLECTION = 'messages';

export type Message = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'Read' | 'Unread';
  createdAt: string;
};

export async function createMessage(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}): Promise<void> {
  await addDoc(collection(db, COLLECTION), {
    ...data,
    status: 'Unread',
    createdAt: serverTimestamp(),
  });
}

export async function getMessages(): Promise<Message[]> {
  const snapshot = await getDocs(
    query(collection(db, COLLECTION), orderBy('createdAt', 'desc')),
  );

  return snapshot.docs.map(d => {
    const data = d.data();
    return {
      id: d.id,
      name: data.name ?? '',
      email: data.email ?? '',
      phone: data.phone ?? '',
      message: data.message ?? '',
      status: data.status ?? 'Unread',
      createdAt: data.createdAt?.toDate
        ? data.createdAt.toDate().toISOString().slice(0, 10)
        : '',
    };
  });
}

export async function markAsRead(id: string): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), { status: 'Read' });
}

export async function deleteMessage(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id));
}
