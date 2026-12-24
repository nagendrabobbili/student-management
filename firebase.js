// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDdag_11aaFHuJ3kxuQI9PXqJ5fJ_A-3dM",
  authDomain: "student-management-235ae.firebaseapp.com",
  databaseURL: "https://student-management-235ae-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "student-management-235ae",
  storageBucket: "student-management-235ae.firebasestorage.app",
  messagingSenderId: "1059330066934",
  appId: "1:1059330066934:web:3843b78d5346e85fd5dfd7"
};

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

export { db };