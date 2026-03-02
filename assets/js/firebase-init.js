import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAenD3d4YM4YGCifSSsb9ipglX3gCncrrU",
  authDomain: "ad-story-c5901.firebaseapp.com",
  projectId: "ad-story-c5901",
  storageBucket: "ad-story-c5901.firebasestorage.app",
  messagingSenderId: "771096029320",
  appId: "1:771096029320:web:1e88fed30d43137762d73d",
  measurementId: "G-724TJ9VWD2"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };