import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeFirestore, getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const isNewApp = getApps().length === 0;

export const firebaseApp = isNewApp ? initializeApp(firebaseConfig) : getApp();

// Firestore's default WebChannel/gRPC-streaming transport gets blocked on
// some networks (notably mainland China), surfacing as
// "FirebaseError: Failed to get document because the client is offline"
// even though the REST API is reachable fine. Auto-detecting long-polling
// falls back to plain HTTP long-polling only when the streaming transport
// doesn't work, so it costs nothing on networks where streaming is fine.
export const db = isNewApp
  ? initializeFirestore(firebaseApp, {
      experimentalAutoDetectLongPolling: true,
    })
  : getFirestore(firebaseApp);

export const auth = getAuth(firebaseApp);
