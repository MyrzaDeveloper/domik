// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBzSIMWsaQkF6Qu54I0lGwtPRDbko2wdTA",
  authDomain: "domik3-148fd.firebaseapp.com",
  projectId: "domik3-148fd",
  storageBucket: "domik3-148fd.firebasestorage.app",
  messagingSenderId: "877492161353",
  appId: "1:877492161353:web:7208888ee8d6ea016a6898",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
