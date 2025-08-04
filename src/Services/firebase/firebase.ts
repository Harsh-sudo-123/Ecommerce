import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
   apiKey: "AIzaSyDpTa1wjzsRdfjaIE74vx1PHMQZuJ9b_jY",
  authDomain: "ecommerce-3c970.firebaseapp.com",
  projectId: "ecommerce-3c970",
  storageBucket: "ecommerce-3c970.firebasestorage.app",
  messagingSenderId: "106704861208",
  appId: "1:106704861208:web:e885b81f73bd0d92f32b6d",
  measurementId: "G-23RG7TZCE8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export default app;
