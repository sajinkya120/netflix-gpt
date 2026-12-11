// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDVlolI1iy8z_v8rcnoSjKHYuRDV7fA2AU",
  authDomain: "netflixgpt-17f35.firebaseapp.com",
  projectId: "netflixgpt-17f35",
  storageBucket: "netflixgpt-17f35.firebasestorage.app",
  messagingSenderId: "792693312904",
  appId: "1:792693312904:web:d0aa35337353e0d7d47e3d",
  measurementId: "G-TFZ1JQ4KC9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
