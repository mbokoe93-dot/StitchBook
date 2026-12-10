import React from "react";
import { FontAwesome5 } from "@expo/vector-icons";
import {
    StyleProp,
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { COLORS } from "../themes/colors";
import { styles } from "../styles/customButtonStyle.styles";

type IconName = React.ComponentProps<typeof FontAwesome5>["name"];

interface CustomButtonProps {
    title: string;
    color?: string;
    icon?: IconName;
    iconColor?: string;
    onPress?: () => void;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
};

export default function CustomButton({
    title,
    color = COLORS.oxblood,
    icon,
    iconColor = "#ffffff",
    onPress,
    disabled = false,
    style,
    textStyle,
}: CustomButtonProps): React.JSX.Element {
    return (
        <TouchableOpacity
        style={[styles.coustomButtonstyle, { backgroundColor: color}, disabled && { opacity: 0.6 }, style]}
        activeOpacity={disabled ? 1 : 0.8}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}>
            <View style={styles.costomview}>
                <Text style={[styles.customButtonText, textStyle]}>{title}</Text>

                {icon ? <FontAwesome5 name={icon} color={iconColor} size={18} /> : null}
            </View>
        </TouchableOpacity>
    );
}