import React from "react";
import { styles } from "../styles/onboardingStyles.styles";
import { Text, View, ScrollView, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import { FontAwesome5 } from '@expo/vector-icons'
import GetStarted from "@/shared/components/GetStarted";


export default function OnboardingScreen(): React.JSX.Element {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.ScrollView} showsHorizontalScrollIndicator>

                {/* the logo session*/}

                <View style={styles.logoSession}>

                    <View style={styles.logoArea}>
                        <View style={styles.logo}>
                            <FontAwesome5 name="user" color="#ffffff" size={18}/>
                        </View>
                        <Text style={styles.logoText}>StitchBook</Text>
                    </View>

                    <TouchableOpacity>
                        <Text style={styles.opaText}>Skip</Text>
                    </TouchableOpacity>


                </View>

                <View style={styles.bigCircleArea}>
                    <Image source={require("@/assets/images/stitchbook-onboarding.svg")}
                    style={styles.onboardingImage}
                    contentFit="contain"/>
                </View>

                {/* Get Started Area 8*/}

                <View style={styles.getControl}>
                    <GetStarted title="YOUR DICITAL ATELIER"
                    contentText={`Every Measurement. \nperfectly kept.`}
                    context={`keep client profile, measurement, and fitting \nnote beautifull organized.`}></GetStarted>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}