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
    style?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
};

export default function CustomButton({
    title,
    color = COLORS.oxblood,
    icon,
    iconColor = "#ffffff",
    onPress,
    style,
    textStyle,
}: CustomButtonProps): React.JSX.Element {
    return (
        <TouchableOpacity
        style={[styles.coustomButtonstyle, { backgroundColor: color}, style]}
        activeOpacity={0.8}
        accessibilityRole="button"
        onPress={onPress}>
            <View style={styles.costomview}>
                <Text style={[styles.customButtonText, textStyle]}>{title}</Text>

                {icon ? <FontAwesome5 name={icon} color={iconColor} size={18} /> : null}
            </View>
        </TouchableOpacity>
    );
}