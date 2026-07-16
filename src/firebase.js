import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDcEEvtydAZdC7v6etZeKdrjiuns5LPpho",
  authDomain: "checkmatex-c9cc9.firebaseapp.com",
  databaseURL: "https://checkmatex-c9cc9-default-rtdb.firebaseio.com",
  projectId: "checkmatex-c9cc9",
  storageBucket: "checkmatex-c9cc9.firebasestorage.app",
  messagingSenderId: "414069332519",
  appId: "1:414069332519:web:ff0b55065516ca01830c02"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
