// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getFirestore} from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCenk6HOKBNk5tHDXMPf1ZMskCf7LqmXs0",
  authDomain: "vite-contact-15263.firebaseapp.com",
  projectId: "vite-contact-15263",
  storageBucket: "vite-contact-15263.firebasestorage.app",
  messagingSenderId: "427631020816",
  appId: "1:427631020816:web:0bc09a5cd0177d45127395"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);