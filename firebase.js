import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCM-eyPsceaMPDC8UhwF5y_TqDsRAXU55w",
  authDomain: "dashboard-c261b.firebaseapp.com",
  projectId: "dashboard-c261b",
  storageBucket: "dashboard-c261b.firebasestorage.app",
  messagingSenderId: "1061631857190",
  appId: "1:1061631857190:web:87044b9fbf71e80ec18ce7",
  measurementId: "G-FKG5YZ6K41"
}


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
