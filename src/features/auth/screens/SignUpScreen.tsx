import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import Logo from "@/shared/components/Logo";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/signUp.styles";
import { Link, router } from "expo-router";
import { FontAwesome5 } from "@expo/vector-icons";
import CustomTextInput from "../components/CustomTextInput";
import { Checkbox } from "../components/CheckBook";
import CustomButton from "@/shared/components/CustomButton";
import { initialSignUpFormData } from "../data/data";
import {
  createUserWithEmailAndPassword,
  deleteUser,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { getFirebaseServices } from "@/shared/config/firebase";
import { getAuthErrorMessage } from "../utils/authErrorMessage";

export default function SignUpScreen(): React.JSX.Element {
  const [formData, setFormData] = useState(initialSignUpFormData);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignUp = async () => {
    const fullName = formData.fullName.trim();
    const businessName = formData.businessName.trim();
    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    setErrorMessage(null);

    if (!fullName || !businessName || !email || !password) {
      setErrorMessage("Complete all fields to create your account.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Your password must be at least 6 characters.");
      return;
    }

    if (!acceptedTerms) {
      setErrorMessage("Accept the terms to create an account.");
      return;
    }

    setIsSubmitting(true);
    let accountCreated = false;

    try {
      const { auth, db } = getFirebaseServices();
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      accountCreated = true;

      await updateProfile(credential.user, { displayName: fullName });
      await setDoc(doc(db, "users", credential.user.uid), {
        fullName,
        businessName,
        email: credential.user.email ?? email,
        createdAt: serverTimestamp(),
      });

      router.replace("/homeScreen");
    } catch (error) {
      const message = getAuthErrorMessage(error);
      if (accountCreated) {
        const { auth } = getFirebaseServices();
        try {
          if (auth.currentUser) await deleteUser(auth.currentUser);
        } catch (rollbackError) {
          setErrorMessage(
            `Your account was created, but its profile could not be saved: ${message} ` +
              `The account could not be rolled back: ${getAuthErrorMessage(rollbackError)}`,
          );
          return;
        }
        setErrorMessage(`Account setup failed and was rolled back: ${message}`);
      } else {
        setErrorMessage(message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
      >
        <View style={styles.logoSession}>
          <Link href="/loginRoute" asChild>
            <TouchableOpacity style={styles.loginIconCircle}>
              <FontAwesome5 name="arrow-left" color="grey" size={20} />
            </TouchableOpacity>
          </Link>

          <View style={styles.logoControl}>
            <Logo />
          </View>
        </View>

        <Text style={styles.atText}>CREATE YOUR ATELIER</Text>

        <Text style={styles.boldText}>{`Begin your craft\njourney.`}</Text>
        <Text style={styles.clientText}>
          Set up your workspace and keep every detail in one place
        </Text>

        <Text style={styles.textInput}>Full Name</Text>
        <CustomTextInput
          hintText="Enter your full name"
          value={formData.fullName}
          onChangeText={(fullName) =>
            setFormData((current) => ({ ...current, fullName }))
          }
          autoCapitalize="words"
          autoComplete="name"
        />
        <Text style={styles.textInput}>Business Name</Text>
        <CustomTextInput
          hintText="Enter your business name"
          value={formData.businessName}
          onChangeText={(businessName) =>
            setFormData((current) => ({ ...current, businessName }))
          }
          autoCapitalize="words"
        />
        <Text style={styles.textInput}>Email Address</Text>
        <CustomTextInput
          hintText="you@atelier.com"
          value={formData.email}
          onChangeText={(email) =>
            setFormData((current) => ({ ...current, email }))
          }
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          textContentType="emailAddress"
        />
        <Text style={styles.textInput}>Password</Text>
        <CustomTextInput
          hintText="Create a password"
          iconName="lock"
          iconColor="grey"
          secureTextEntry={!passwordVisible}
          onToggleSecureTextEntry={() =>
            setPasswordVisible((visible) => !visible)
          }
          autoCapitalize="none"
          autoComplete="new-password"
          textContentType="newPassword"
          value={formData.password}
          onChangeText={(password) =>
            setFormData((current) => ({ ...current, password }))
          }
        />
        <Checkbox
          label="I agree to the Terms of service and privacy policy"
          checked={acceptedTerms}
          onChange={setAcceptedTerms}
        />

        {errorMessage ? (
          <Text style={styles.errorText} accessibilityRole="alert">
            {errorMessage}
          </Text>
        ) : null}
        <CustomButton
          title={isSubmitting ? "Creating account..." : "Create My Account"}
          onPress={handleSignUp}
          disabled={isSubmitting}
        />

        <View style={styles.createAccount}>
          <Text>Already have an account?</Text>
          <Link href="/loginRoute" asChild>
            <TouchableOpacity>
              <Text style={styles.textInput2}>Sign In</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}