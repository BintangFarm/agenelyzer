import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace these with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJ_FgBdTm6GTn8AsbpYlsMSWfT9vE5Exs",
  authDomain: "agenelyzer.firebaseapp.com",
  projectId: "agenelyzer",
  storageBucket: "agenelyzer.firebasestorage.app",
  messagingSenderId: "795692972730",
  appId: "1:795692972730:web:f707a13badd64f6035e083",
  measurementId: "G-CN87T6FC9J"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
