// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAHMPjiNl8KM-uQXggx7KMk-_9oXkS3nwM",
  authDomain: "finance-tracker-bc33d.firebaseapp.com",
  projectId: "finance-tracker-bc33d",
  storageBucket: "finance-tracker-bc33d.firebasestorage.app",
  messagingSenderId: "1027276205675",
  appId: "1:1027276205675:web:fb245a7ad99dc72e524b2e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
