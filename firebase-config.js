// Nhập các hàm Firebase từ CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCgjE9OexmcBFmw7j7k3AsbzJ4bppaq_oc",
  authDomain: "nt548-ontap.firebaseapp.com",
  projectId: "nt548-ontap",
  storageBucket: "nt548-ontap.firebasestorage.app",
  messagingSenderId: "482168614941",
  appId: "1:482168614941:web:a3e8b2e395221f7aa656f4",
  measurementId: "G-TNK6HMMWF3"
};

// Initialize Firebase
let app, auth, db, googleProvider;
try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
  console.log("Firebase initialized successfully");
} catch (error) {
  console.error("Firebase init error:", error);
}

export { auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged, collection, addDoc, getDocs, query, where, orderBy, limit, serverTimestamp };
