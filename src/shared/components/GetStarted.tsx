import React from "react";
import { COLORS } from "../themes/colors";
import { styles } from "@/onboarding/styles/onboardingStyles.styles";
import { View, Text } from "react-native";
import { Link } from "expo-router";
import CustomButton from "./CustomButton";

interface GetStartedProps{
    title?: string
    contentText?: string
    context?: string
}

export default function GetStarted({title, contentText, context}: GetStartedProps) : React.JSX.Element{
    return(
        <View style={styles.getStartedArea}>
            <Text style={styles.getstartedTitle}>{title}</Text>
            <Text style={styles.getstartedText}>{contentText}</Text>
            <Text style={styles.getstartedContext}>{context}</Text>
            <Link href="/loginRoute" asChild>
                <CustomButton title="Get Started" color={COLORS.oxblood} icon="arrow-right" iconColor="#ffffff"/>
            </Link>
        </View>
    )
}