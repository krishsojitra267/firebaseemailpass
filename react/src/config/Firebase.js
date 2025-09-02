// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYwpLdnXS-sPriSK6EU3ozbOqIN1cY71w",
  authDomain: "krish-1bdf0.firebaseapp.com",
  projectId: "krish-1bdf0",
  storageBucket: "krish-1bdf0.firebasestorage.app",
  messagingSenderId: "250876669007",
  appId: "1:250876669007:web:7bb0b04d7dba944f218e3a",
  measurementId: "G-GEGJKHV7Z6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth();
const provider = new GoogleAuthProvider();


export { auth, provider };