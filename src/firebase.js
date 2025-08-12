// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCkAvxCiwxG0y9sZdii-xblBPpqGq9X6yw",
  authDomain: "mvhotell.firebaseapp.com",
  projectId: "mvhotell",
  storageBucket: "mvhotell.firebasestorage.app",
  messagingSenderId: "619448654073",
  appId: "1:619448654073:web:622de43e208e88019f2a28",
  measurementId: "G-9K5EGJCY0Y",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
