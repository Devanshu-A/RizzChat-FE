// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDsfdBsDynW7b0pEx3qEPTf2X7zGjdLO7Q",
  authDomain: "auth0203.firebaseapp.com",
  projectId: "auth0203",
  storageBucket: "auth0203.firebasestorage.app",
  messagingSenderId: "328223446936",
  appId: "1:328223446936:web:b4aca8855f9fbf253cbded",
  measurementId: "G-NZWV699QR6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;
