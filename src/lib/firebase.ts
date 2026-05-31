import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCFb--O0PDFfhHdqmg_QCv40Oc7F6FRff0',
  authDomain: 'workdisk-2746a.firebaseapp.com',
  projectId: 'workdisk-2746a',
  storageBucket: 'workdisk-2746a.firebasestorage.app',
  messagingSenderId: '705689839417',
  appId: '1:705689839417:web:ab797707b039e8020c6ae8',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
