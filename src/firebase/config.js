import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDT81GjVwiMFLpPy--lddXTio6jujrl0v0",
  authDomain: "coderhouse-102330.firebaseapp.com",
  projectId: "coderhouse-102330",
  storageBucket: "coderhouse-102330.firebasestorage.app",
  messagingSenderId: "597612456367",
  appId: "1:597612456367:web:43a6a980be036f9461a75a",
  measurementId: "G-NJN6KNCVPE"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);