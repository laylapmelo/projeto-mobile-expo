// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA1jcjcC-a4iDUolL0LNb2tZ1o8d_jXyTY",
  authDomain: "editor-de-fotos-c41bf.firebaseapp.com",
  projectId: "editor-de-fotos-c41bf",
  storageBucket: "editor-de-fotos-c41bf.firebasestorage.app",
  messagingSenderId: "963235499277",
  appId: "1:963235499277:web:40db4568f8bc87f2eff444",
  measurementId: "G-4JB6ZVKFGT"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db};