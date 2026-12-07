import React from "react";
import {
    StyleProp,
    TextStyle,
    TextInput,
    TextInputProps,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { styles } from "../styles/customText.styles";

interface CustomTextInputProps extends Omit<TextInputProps, "placeholder" | "secureTextEntry" | "style"> {
    hintText?: string
    iconName?: React.ComponentProps<typeof FontAwesome5>["name"]
    iconColor?: string
    secureTextEntry?: boolean
    onToggleSecureTextEntry?: () => void
    value?: string
    onChangeText?: (value: string) => void
    containerStyle?: StyleProp<ViewStyle>
    inputStyle?: StyleProp<TextStyle>
}

export default function CustomTextInput({
    hintText,
    iconName,
    iconColor,
    secureTextEntry,
    onToggleSecureTextEntry,
    containerStyle,
    inputStyle,
    ...textInputProps
} :CustomTextInputProps): React.JSX.Element {
    return(
        <View style={[styles.customTextIn, containerStyle]}>
            {iconName ? (
                <FontAwesome5 name={iconName} color={iconColor} size={16}/>
            ) : null}
            <TextInput
                placeholder={hintText}
                placeholderTextColor="grey"
                secureTextEntry={secureTextEntry}
                style={[styles.textInput, inputStyle]}
                {...textInputProps}
            />
            {onToggleSecureTextEntry ? (
                <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={secureTextEntry ? "Show password" : "Hide password"}
                    onPress={onToggleSecureTextEntry}
                    hitSlop={8}
                >
                    <FontAwesome5
                        name={secureTextEntry ? "eye" : "eye-slash"}
                        color="grey"
                        size={16}
                    />
                </TouchableOpacity>
            ) : null}
        </View>
    )
}