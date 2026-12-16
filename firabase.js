import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAmmJ9tvat5LOxjQ-iEBkUCkFwM4HM76Pc",
  authDomain: "wtrnhs-sf9-portal.firebaseapp.com",
  projectId: "wtrnhs-sf9-portal",
  storageBucket: "wtrnhs-sf9-portal.firebasestorage.app",
  messagingSenderId: "692698809462",
  appId: "1:692698809462:web:71e3a5ed91dba6b9bfcb57",
  measurementId: "G-QBX5JXWSKJ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
