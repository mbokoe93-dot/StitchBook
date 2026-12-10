
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  type Auth,
  getAuth,
  initializeAuth,
} from "firebase/auth";

// Firebase 12 React Native export has a TypeScript declaration issue.
// @ts-expect-error - Export exists in Firebase's React Native entry point.
import { getReactNativePersistence } from "firebase/auth";

import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

export function getFirebaseServices() {
  const missingConfig = Object.entries(firebaseConfig)
    .filter(([, value]) => !value?.trim())
    .map(([key]) => key);

  if (missingConfig.length > 0) {
    throw new Error(
      `Missing Firebase configuration: ${missingConfig.join(", ")}. ` +
        "Set the EXPO_PUBLIC_FIREBASE_* values in your .env file.",
    );
  }

  const firebaseApp =
    getApps().length > 0
      ? getApp()
      : initializeApp(firebaseConfig);

  let auth: Auth;

  if (Platform.OS === "web") {
    auth = getAuth(firebaseApp);
  } else {
    try {
      auth = initializeAuth(firebaseApp, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "auth/already-initialized"
      ) {
        auth = getAuth(firebaseApp);
      } else {
        throw error;
      }
    }
  }

  return {
    auth,
    db: getFirestore(firebaseApp),
  };
}
