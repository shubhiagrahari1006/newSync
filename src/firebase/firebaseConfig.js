// Firebase core
import { initializeApp, getApps } from "firebase/app";

// Firebase services
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArBeHtOcV6h6P9jmGQbnNcvMn3zGBclBY",
  authDomain: "trackmybus-7f770.firebaseapp.com",
  databaseURL: "https://trackmybus-7f770-default-rtdb.firebaseio.com",
  projectId: "trackmybus-7f770",
  storageBucket: "trackmybus-7f770.appspot.com",
  messagingSenderId: "633264716488",
  appId: "1:633264716488:web:162f48d01de0ad3ddb83fd"
};

// ✅ Prevent re‑initialization (important for Vite / HMR)
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApps()[0];

// ✅ Debug log (to confirm file is running)
console.log("🔥 Firebase initialized successfully");

// Export Firebase services
export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;
