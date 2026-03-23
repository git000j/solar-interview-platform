import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCM5pbG1k024zlVfsqisWF-k4KldCKymGk",
  authDomain: "solar-interview.firebaseapp.com",
  projectId: "solar-interview",
  storageBucket: "solar-interview.firebasestorage.app",
  messagingSenderId: "41860788106",
  appId: "1:41860788106:web:57d736defa733ebb1fa273"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
