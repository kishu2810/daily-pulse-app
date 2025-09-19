// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyB5Ki0nibOIA2cT1HqkxH20p7CYl2pbZw8",
    authDomain: "dailypulseapp-2b80f.firebaseapp.com",
    projectId: "dailypulseapp-2b80f",
    storageBucket: "dailypulseapp-2b80f.firebasestorage.app",
    messagingSenderId: "442833665097",
    appId: "1:442833665097:web:6d2b7724a0ead527eb1398"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// firebase auth
export const auth = initializeAuth(app)
// firestore
export const db = getFirestore(app)
