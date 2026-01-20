import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebaseConfig";

export const driverLogin = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};
