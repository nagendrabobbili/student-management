warning: in the working copy of 'firebase.js', LF will be replaced by CRLF the next time Git touches it
[1mdiff --git a/firebase.js b/firebase.js[m
[1mindex de108ed..c1de3b1 100644[m
[1m--- a/firebase.js[m
[1m+++ b/firebase.js[m
[36m@@ -4,14 +4,13 @@[m [mimport { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/fireba[m
 import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";[m
 [m
 const firebaseConfig = {[m
[31m-  apiKey: "AIzaSyDaN1RNJHZExf_lVUSE3a1qk0MsQQDdmus",[m
[31m-  authDomain: "student-management-4c498.firebaseapp.com",[m
[31m-  databaseURL: "https://student-management-4c498-default-rtdb.asia-southeast1.firebasedatabase.app",[m
[31m-  projectId: "student-management-4c498",[m
[31m-  storageBucket: "student-management-4c498.firebasestorage.app",[m
[31m-  messagingSenderId: "250541681812",[m
[31m-  appId: "1:250541681812:web:2407bd9bd5218e61801881",[m
[31m-  measurementId: "G-LKYVB2Q7D3"[m
[32m+[m[32m  apiKey: "AIzaSyDdag_11aaFHuJ3kxuQI9PXqJ5fJ_A-3dM",[m
[32m+[m[32m  authDomain: "student-management-235ae.firebaseapp.com",[m
[32m+[m[32m  databaseURL: "https://student-management-235ae-default-rtdb.asia-southeast1.firebasedatabase.app",[m
[32m+[m[32m  projectId: "student-management-235ae",[m
[32m+[m[32m  storageBucket: "student-management-235ae.firebasestorage.app",[m
[32m+[m[32m  messagingSenderId: "1059330066934",[m
[32m+[m[32m  appId: "1:1059330066934:web:3843b78d5346e85fd5dfd7"[m
 };[m
 [m
 const app = initializeApp(firebaseConfig);[m
