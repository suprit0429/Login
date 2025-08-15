// src/firebase.js

// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";


// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBHzC_jN106HmByqP-R7rSmeqfQx3mlTYw",
  authDomain: "login-2cd28.firebaseapp.com",
  projectId: "login-2cd28",
  storageBucket: "login-2cd28.firebasestorage.app",
  messagingSenderId: "764385617273",
  appId: "1:764385617273:web:788870dbd81f8776837ba8",
  measurementId: "G-SF70H3RBJR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Authentication and export
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();