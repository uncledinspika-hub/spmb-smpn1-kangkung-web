import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "const firebaseConfig = {
  apiKey: "AIzaSyXXXX",
  authDomain: "spmb.firebaseapp.com",
  projectId: "spmb",
  storageBucket: "spmb.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456:web:abcd"
};",
  authDomain: "ISI_AUTHDOMAIN",
  projectId: "ISI_PROJECTID",
  storageBucket: "ISI_STORAGE",
  messagingSenderId: "ISI_SENDERID",
  appId: "ISI_APPID"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);