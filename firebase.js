
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB8eU9HbBL1B2WGl0Z0arMhK278ARPEX5k",
  authDomain: "satyam-tredar-pannel.firebaseapp.com",
  projectId: "satyam-tredar-pannel",
  storageBucket: "satyam-tredar-pannel.firebasestorage.app",
  messagingSenderId: "608943194977",
  appId: "1:608943194977:web:651625cc704c1df4353b20"
};

const app = initializeApp(firebaseConfig);

export {
  getAuth,
  getFirestore,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
};

export const auth = getAuth(app);
export const db = getFirestore(app);
