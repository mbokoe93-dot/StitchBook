import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/social.styles";
import { View, Text, TouchableOpacity } from "react-native";

export default function SocialButton(): React.JSX.Element {
  return (
    <TouchableOpacity style={styles.socialButton}>
        <View style={styles.googleArea}>
        <Ionicons name="logo-google" size={16} color="red"></Ionicons>
        <Text style={styles.googleText}>Contine with Google</Text>
        </View>
    </TouchableOpacity>
  );
}