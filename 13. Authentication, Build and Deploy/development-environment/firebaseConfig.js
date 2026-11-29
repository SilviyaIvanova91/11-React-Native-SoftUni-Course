// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBshDw0f_nWq_3C7wTirgRBp0JVzCMfc4g",
  authDomain: "megdana-13680.firebaseapp.com",
  projectId: "megdana-13680",
  storageBucket: "megdana-13680.firebasestorage.app",
  messagingSenderId: "998384609021",
  appId: "1:998384609021:web:d2cf31fa1a5819f8b68094"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
