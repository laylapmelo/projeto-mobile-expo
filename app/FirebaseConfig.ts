import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBi6Hf1lL0p7rVx4us6eLPUZndwxOMkx6A",
  authDomain: "lavilladaalegria-ba365.firebaseapp.com",
  projectId: "lavilladaalegria-ba365",
  storageBucket: "lavilladaalegria-ba365.firebasestorage.app",
  messagingSenderId: "583494257059",
  appId: "1:583494257059:web:ff0fff26a541a5b862f216",
  measurementId: "G-2JEC0N4EQB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app);


export {
  app,
  auth,
  db
};