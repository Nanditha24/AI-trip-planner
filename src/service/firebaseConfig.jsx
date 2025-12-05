// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAi-3cXDTAwcq9j8cXdWCkb77he4kMWnUU",
  authDomain: "travel-planner-7a03a.firebaseapp.com",
  projectId: "travel-planner-7a03a",
  storageBucket: "travel-planner-7a03a.firebasestorage.app",
  messagingSenderId: "646120294455",
  appId: "1:646120294455:web:3e86d2058606e123d1d7b2",
  measurementId: "G-34E1WQWL8L"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app)
//const analytics = getAnalytics(app);