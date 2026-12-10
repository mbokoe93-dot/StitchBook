import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ActivityIndicator, Text, View } from "react-native";
import {
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { Redirect, Slot, useSegments } from "expo-router";
import { getFirebaseServices } from "@/shared/config/firebase";
import { AppDataProvider } from "@/shared/data/AppDataContext";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AppProviders.");
  }
  return context;
}

function AuthenticatedRoutes(): React.JSX.Element {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const isPublicRoute = ["index", "onboardingRoute", "loginRoute", "signUpScreen"].includes(
    segments[0] ?? "",
  );

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!user && !isPublicRoute) {
    return <Redirect href="/loginRoute" />;
  }

  if (user && isPublicRoute) {
    return <Redirect href="/homeScreen" />;
  }

  return <Slot />;
}

export default function AppProviders(): React.JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      try {
        const { auth } = getFirebaseServices();
        unsubscribe = onAuthStateChanged(
          auth,
          (nextUser) => {
            setUser(nextUser);
            setLoading(false);
            setError(null);
          },
          (authError) => {
            setError(authError.message);
            setLoading(false);
          },
        );
      } catch (authError) {
        setError(
          authError instanceof Error
            ? authError.message
            : "Firebase authentication could not be initialized.",
        );
        setLoading(false);
      }
    });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const value = useMemo(() => ({ user, loading, error }), [user, loading, error]);

  if (error && !user) {
    return (
      <AuthContext.Provider value={value}>
        <View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
          <Text accessibilityRole="alert">{error}</Text>
        </View>
      </AuthContext.Provider>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {user ? (
        <AppDataProvider key={user.uid} user={user}>
          <AuthenticatedRoutes />
        </AppDataProvider>
      ) : (
        <AuthenticatedRoutes />
      )}
    </AuthContext.Provider>
  );
}
