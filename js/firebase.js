// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyANd3ihjOnlM37g-RaC5BZD3liRJpJDrDA",
  authDomain: "lojaonline-9e333.firebaseapp.com",
  projectId: "lojaonline-9e333",
  storageBucket: "lojaonline-9e333.appspot.com",   // <--- CORRIGIDO AQUI!!!
  messagingSenderId: "707713564130",
  appId: "1:707713564130:web:476df56534351594e58dbb",
  measurementId: "G-PTNHW2EP46"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

