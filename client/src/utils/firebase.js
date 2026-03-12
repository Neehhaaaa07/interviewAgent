
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewagent-d05d6.firebaseapp.com",
  projectId: "interviewagent-d05d6",
  storageBucket: "interviewagent-d05d6.firebasestorage.app",
  messagingSenderId: "953919357398",
  appId: "1:953919357398:web:c4c980e48f37672026e477"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}