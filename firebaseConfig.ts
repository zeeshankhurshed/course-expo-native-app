import { getApp, getApps, initializeApp } from "firebase/app";
// @ts-ignore - getReactNativePersistence exists in the RN bundle at runtime,
// but is missing from firebase/auth's public TypeScript definitions
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Auth,
  getAuth,
  // @ts-ignore
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBGA9B9goamPSjDPACzXLihEt0S8u_CumU",
  authDomain: "course-app-99e1d.firebaseapp.com",
  projectId: "course-app-99e1d",
  storageBucket: "course-app-99e1d.firebasestorage.app",
  messagingSenderId: "386742380332",
  appId: "1:386742380332:web:b7428e043e73672c97ee89",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  // Already initialized (e.g. due to Fast Refresh) — just grab the existing instance
  auth = getAuth(app);
}

export { auth };
export const db = getFirestore(app);
export default app;
