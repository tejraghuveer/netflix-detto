// Firebase Config (Compat Version)
//
// SETUP: create your own Firebase project (console.firebase.google.com),
// enable Email/Password auth, register a Web app, and paste YOUR config
// below. The real project config is intentionally not committed to this
// public repo (GitHub secret scanning flags Google API keys).
const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const firebaseConfigured = !firebaseConfig.apiKey.startsWith("YOUR_");

if (firebaseConfigured && typeof firebase !== "undefined") {
  firebase.initializeApp(firebaseConfig);
  window.auth = firebase.auth();
} else {
  // Demo mode: page still loads, login explains setup instead of crashing.
  const notConfigured = () =>
    Promise.reject(new Error("Firebase not configured. Add your own config in js/firebase-config.js (see README)."));
  window.auth = {
    currentUser: null,
    onAuthStateChanged: (cb) => { cb(null); return () => {}; },
    signInWithEmailAndPassword: notConfigured,
    createUserWithEmailAndPassword: notConfigured,
    signOut: () => Promise.resolve()
  };
  console.warn("Netflix Clone: Firebase not configured, running in demo mode.");
}
const auth = window.auth;
