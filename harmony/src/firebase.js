// src/firebase.js

// 🚀 Import Firebase core + services
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";         // 🔐 For login/register
import { getFirestore } from "firebase/firestore"; // 🗂️ For storing user/demo class/etc. data

// ✅ Firebase project configuration (from your console)
const firebaseConfig = {
  apiKey: "AIzaSyDYxc1UeYOqya3HIJeyPTqdpHxvyJ9b0y8",
  authDomain: "harmonymusic-f76ca.firebaseapp.com",
  projectId: "harmonymusic-f76ca",
  storageBucket: "harmonymusic-f76ca.appspot.com", // ✅ Corrected this line
  messagingSenderId: "562364033695",
  appId: "1:562364033695:web:70b8cf68e2cf4e05cf90aa"
};

// 🎬 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔐 Auth and 🗂️ Firestore exports
export const auth = getAuth(app);
export const db = getFirestore(app);
