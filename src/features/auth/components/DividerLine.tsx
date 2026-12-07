import React from "react";
import { Text, View } from "react-native";
import { styles } from "../styles/dividerLine.styles";

export default function DividerLine(): React.JSX.Element {
  return (
    <View style={styles.dividerContainer}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerText}>OR</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}