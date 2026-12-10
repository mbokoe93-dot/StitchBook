import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import CustomTextInput from "../components/CustomTextInput";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router } from "expo-router";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { styles } from "../styles/loginstyles.styles";
import Logo from "@/shared/components/Logo";
import CustomButton from "@/shared/components/CustomButton";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { getFirebaseServices } from "@/shared/config/firebase";
import { getAuthErrorMessage } from "../utils/authErrorMessage";

export default function LoginScreen(): React.JSX.Element {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSignIn = async () => {
    const normalizedEmail = email.trim();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!normalizedEmail || !password) {
      setErrorMessage("Enter your email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { auth } = getFirebaseServices();
      await signInWithEmailAndPassword(auth, normalizedEmail, password);
      router.replace("/homeScreen");
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePasswordReset = async () => {
    const normalizedEmail = email.trim();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!normalizedEmail) {
      setErrorMessage("Enter your email address first.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { auth } = getFirebaseServices();
      await sendPasswordResetEmail(auth, normalizedEmail);
      setSuccessMessage("Password reset email sent. Check your inbox.");
    } catch (error) {
      setErrorMessage(getAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollView}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.logoSession}>
          <Link href="/onboardingRoute" asChild>
            <TouchableOpacity style={styles.loginIconCircle}>
              <FontAwesome5 name="arrow-left" color="grey" size={20} />
            </TouchableOpacity>
          </Link>

          <View style={styles.logoControl}>
            <Logo />
          </View>
        </View>

        <View style={styles.pencilContainer}>
          <Ionicons name="pencil-outline" size={30} color="#7A3E3E" />
        </View>

        <Text style={styles.atText}>WELCOME BACK</Text>

        <Text style={styles.boldText}>{`Sign in to your\natelier.`}</Text>
        <Text style={styles.clientText}>
          Your clients and measrments are waiting.
        </Text>

        {/* the textInput session*/}

        <View style={styles.textInputSession}>
          <View style={styles.textInputArea}>
            <Text style={styles.textInput}>Email Address</Text>
            <CustomTextInput
              hintText="you@atelier.com"
              iconName="envelope"
              iconColor="grey"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              textContentType="emailAddress"
            />
          </View>
          <View style={styles.textInputArea}>
            <Text style={styles.textInput}>Password</Text>
            <CustomTextInput
              hintText="Enter your password"
              iconName="lock"
              iconColor="grey"
              secureTextEntry={!passwordVisible}
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              autoComplete="current-password"
              textContentType="password"
              onToggleSecureTextEntry={() =>
                setPasswordVisible((visible) => !visible)
              }
            />
          </View>
          <View style={styles.checkBoxArea}>
          <TouchableOpacity
            accessibilityRole="button"
            disabled={isSubmitting}
            onPress={handlePasswordReset}
          >
            <Text style={styles.forgotText}>
              {isSubmitting ? "Please wait..." : "Forgot Password?"}
            </Text>
          </TouchableOpacity>
          </View>
        </View>

        {errorMessage ? (
          <Text style={styles.errorText} accessibilityRole="alert">
            {errorMessage}
          </Text>
        ) : null}
        {successMessage ? (
          <Text style={styles.successText} accessibilityRole="alert">
            {successMessage}
          </Text>
        ) : null}
        <CustomButton
          title={isSubmitting ? "Signing in..." : "Sign In"}
          icon={isSubmitting ? undefined : "arrow-right"}
          onPress={handleSignIn}
          disabled={isSubmitting}
        />
        <View style={styles.createAccount}>
            <Text style={styles.stitchText}>New to StitchBook?</Text>
            
            <Link href="/signUpScreen" asChild>
            <TouchableOpacity>
                <Text style={styles.createText}>Create account</Text>
              </TouchableOpacity>
            </Link>
            
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

