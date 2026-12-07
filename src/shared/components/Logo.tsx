import React from "react";
import { View, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { styles } from "../styles/loginstyles.styles";

export default function Logo(): React.JSX.Element {
  return (
    <View style={styles.logoArea}>
      <View style={styles.logo}>
        <FontAwesome5 name="user" color="#ffffff" size={18} />
      </View>
      <Text style={styles.logoText}>StitchBook</Text>
    </View>
  );
}