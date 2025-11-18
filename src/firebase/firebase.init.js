// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC19eNgIm59pMALq_dz16sEStUuH2vc5Wg",
  authDomain: "coffee-auth-a4398.firebaseapp.com",
  projectId: "coffee-auth-a4398",
  storageBucket: "coffee-auth-a4398.firebasestorage.app",
  messagingSenderId: "579532637912",
  appId: "1:579532637912:web:090dbed9bcfce63893b9ad",
  measurementId: "G-8C5CX00CMJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);