import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Href, Link } from "expo-router";
import { COLORS } from "@/shared/themes/colors";
import { styles } from "../styles/quickcard.styles";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

interface QuickActionCardProps {
  title: string;
  description: string;
  iconName: IconName;
  iconBackgroundColor?: string;
  iconColor?: string;
  linkTo?: Href;
  onPress?: () => void;
}

export default function QuickActionCard({
  title,
  description,
  iconName,
  iconBackgroundColor = COLORS.blushSand,
  iconColor = COLORS.deeoBurgundy,
  linkTo,
  onPress,
}: QuickActionCardProps): React.JSX.Element {
  const card = (
    <TouchableOpacity
      style={styles.actionCard}
      activeOpacity={0.8}
      onPress={onPress}
      accessibilityRole="button"
    >
      <View style={[styles.iconBox, { backgroundColor: iconBackgroundColor }]}>
        <Ionicons name={iconName} size={20} color={iconColor} />
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
      <Text style={styles.actionSub}>{description}</Text>
    </TouchableOpacity>
  );

  return linkTo ? (
    <Link href={linkTo} asChild>
      {card}
    </Link>
  ) : (
    card
  );
}