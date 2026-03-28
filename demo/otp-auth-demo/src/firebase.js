// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDqAXIJzVhZnUt0ybve_Uh0PGuHgq-Ufss",
  authDomain: "enable-authentication-9499d.firebaseapp.com",
  projectId: "enable-authentication-9499d",
  storageBucket: "enable-authentication-9499d.firebasestorage.app",
  messagingSenderId: "603037542934",
  appId: "1:603037542934:web:bee6132bde3273f1a3a337"
  // You can copy this whole object from Firebase settings
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
