import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import Logo from "@/shared/components/Logo";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/signUp.styles";
import { Link } from "expo-router";
import { FontAwesome5 } from "@expo/vector-icons";
import CustomTextInput from "../components/CustomTextInput";
import { Checkbox } from "../components/CheckBook";
import CustomButton from "@/shared/components/CustomButton";
import { initialSignUpFormData } from "../data/data";

export default function SignUpScreen(): React.JSX.Element {
  
  const [formData, setFormData] = useState(initialSignUpFormData);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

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
        />
        <Text style={styles.textInput}>Business Name</Text>
        <CustomTextInput
          hintText="Enter your business name"
          value={formData.businessName}
          onChangeText={(businessName) =>
            setFormData((current) => ({ ...current, businessName }))
          }
        />
        <Text style={styles.textInput}>Email Address</Text>
        <CustomTextInput
          hintText="you@atelier.com"
          value={formData.email}
          onChangeText={(email) =>
            setFormData((current) => ({ ...current, email }))
          }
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

        <Link href="/homeScreen" asChild>
          <CustomButton title="Create My Account" />
        </Link>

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