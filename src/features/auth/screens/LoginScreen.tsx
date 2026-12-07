import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import CustomTextInput from "../components/CustomTextInput";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link } from "expo-router";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { styles } from "../styles/loginstyles.styles";
import Logo from "@/shared/components/Logo";
import { Checkbox } from "../components/CheckBook";
import DividerLine from "../components/DividerLine";
import CustomButton from "@/shared/components/CustomButton";
import SocialButton from "../components/SocialButton";

export default function LoginScreen(): React.JSX.Element {
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  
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
            />
          </View>
          <View style={styles.textInputArea}>
            <Text style={styles.textInput}>Password</Text>
            <CustomTextInput
              hintText="Enter your password"
              iconName="lock"
              iconColor="grey"
              secureTextEntry={!passwordVisible}
              onToggleSecureTextEntry={() =>
                setPasswordVisible((visible) => !visible)
              }
            />
          </View>
          <View style={styles.checkBoxArea}>
            <Checkbox
            label="Remember me"
            checked={rememberMe}
            onChange={setRememberMe}
          />

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
          </View>
        </View>

        <Link href="/homeScreen" asChild>
         <CustomButton title="Sign In" icon="arrow-right"/>
        </Link>
        <DividerLine/>
        <SocialButton/>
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

