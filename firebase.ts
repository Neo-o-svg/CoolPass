import { initializeApp } from "firebase/app";

const firebaseConfig = {
apiKey: import.meta.env.VITE_FIREBASE_API_KEY, 
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: "coolpass-5258f.firebasestorage.app",
  messagingSenderId: "659985613246",
  appId: "1:659985613246:web:52c68f08fa1824346c39ef"
};


const app = initializeApp(firebaseConfig);