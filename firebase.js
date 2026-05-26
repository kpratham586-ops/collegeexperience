// FIREBASE CORE
import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

// FIRESTORE
import {
getFirestore,
collection,
addDoc,
getDocs,
getDoc,
setDoc,
updateDoc,
deleteDoc,
doc,
serverTimestamp,
increment
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// AUTH
import {
getAuth,
onAuthStateChanged,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
GoogleAuthProvider,
signInWithPopup,
updateProfile
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// STORAGE
import {
getStorage,
ref,
uploadBytes,
getDownloadURL
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// FIREBASE CONFIG
const firebaseConfig = {

apiKey: "AIzaSyCLpJj3XMtgar5qjC7t3w_fE2YEqtRtEwg",

authDomain: "collegeexperience-f4ae9.firebaseapp.com",

projectId: "collegeexperience-f4ae9",

storageBucket: "collegeexperience-f4ae9.firebasestorage.app",

messagingSenderId: "352656059179",

appId: "1:352656059179:web:b0bf6455d097e326dbb36e"

};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);

// DATABASE
const db = getFirestore(app);

// AUTH
const auth = getAuth(app);

// STORAGE
const storage = getStorage(app);

// GOOGLE PROVIDER
const googleProvider = new GoogleAuthProvider();

// EXPORT EVERYTHING
export {

db,
auth,
storage,
googleProvider,

// FIRESTORE
collection,
addDoc,
getDocs,
getDoc,
setDoc,
updateDoc,
deleteDoc,
doc,
serverTimestamp,
increment,

// AUTH
onAuthStateChanged,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
signInWithPopup,
updateProfile,

// STORAGE
ref,
uploadBytes,
getDownloadURL

};