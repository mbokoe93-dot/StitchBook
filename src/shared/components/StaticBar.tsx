
import React from "react";
import { Text, View } from "react-native";
import { styles } from "../styles/staticBar.styles";

interface StaticBarProps {
  title: string;
  contentText: string;
  profileContent: string;
  showOnlineDot?: boolean;
}

export default function StaticBar({
  title,
  contentText,
  profileContent,
  showOnlineDot = false,
}: StaticBarProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.contentText}>{contentText}</Text>
      </View>

      <View style={styles.iconCircle}>
        <Text style={styles.nameInitial}>{profileContent}</Text>

        {showOnlineDot && <View style={styles.onlineDot} />}
      </View>
    </View>
  );
}
