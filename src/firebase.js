import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC0e6NwEEH58Kz5BpWlWMO26cpbbRR4aFk",
  authDomain: "auralia-streaming-app.firebaseapp.com",
  projectId: "auralia-streaming-app",
  databaseURL: "https://auralia-streaming-app-default-rtdb.firebaseio.com/",
  messagingSenderId: "766219002670",
  appId: "1:766219002670:web:6e6ea14a24f66c7bd410bf"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();

// Function to check user session
export const checkUserSession = (setUser) => {
  onAuthStateChanged(auth, (user) => {
    setUser(user);
  });
};

// Function for Google Sign-In
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Google Sign-In Error:", error);
  }
};

// Function to Logout
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Logout Error:", error);
  }
};
