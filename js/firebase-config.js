// Firebase Config (Compat Version)
const firebaseConfig = {
  apiKey: "AIzaSyDPSGrLirlUCHAXHl3OBqAfu2w_2Nw0ALM",
  authDomain: "netflix-clone-8c661.firebaseapp.com",
  projectId: "netflix-clone-8c661",
  storageBucket: "netflix-clone-8c661.firebasestorage.app",
  messagingSenderId: "796863590008",
  appId: "1:796863590008:web:7780646d0bc0208226478d",
  measurementId: "G-XMZDR6N7W4"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Create auth reference
const auth = firebase.auth();
