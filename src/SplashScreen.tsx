import React, { useEffect } from 'react';
import { StyleSheet, View, Text, StatusBar, SafeAreaView } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSequence,
    withDelay,
    Easing,
    runOnJS,
    FadeIn,
    FadeOut,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

const SplashScreen = () => {
    // Animation Values
    const helloOpacity = useSharedValue(0);
    const welcomeOpacity = useSharedValue(0);
    const mobileXOpacity = useSharedValue(0);
    const finalLogoOpacity = useSharedValue(0);
    const heroTextOpacity = useSharedValue(0);
    const subTextOpacity = useSharedValue(0);
    const buttonsOpacity = useSharedValue(0);

    // Layout Shifts (for transition from center to top)
    // We can animate the container or absolute positions. 
    // Simplified approach: Fade out intro sequence, Fade in final sequence.
    const introContainerOpacity = useSharedValue(1);

    useEffect(() => {
        // Sequence
        // 1. "HELLO!"
        helloOpacity.value = withTiming(1, { duration: 800 });

        // 2. "WELCOME TO"
        welcomeOpacity.value = withDelay(1000, withTiming(1, { duration: 800 }));

        // 3. "mobileX" (Green)
        mobileXOpacity.value = withDelay(2000, withTiming(1, { duration: 800 }));

        // 4. Transition: Fade out intro, Fade in Final
        // Wait for 4000ms total
        introContainerOpacity.value = withDelay(3500, withTiming(0, { duration: 500 }));

        finalLogoOpacity.value = withDelay(4000, withTiming(1, { duration: 800 }));
        heroTextOpacity.value = withDelay(4500, withTiming(1, { duration: 800 }));
        subTextOpacity.value = withDelay(5000, withTiming(1, { duration: 800 }));
        buttonsOpacity.value = withDelay(5500, withTiming(1, { duration: 800 }));

    }, []);

    const introStyle = useAnimatedStyle(() => {
        return {
            opacity: introContainerOpacity.value,
            display: introContainerOpacity.value === 0 ? 'none' : 'flex',
        };
    });

    const finalStyle = useAnimatedStyle(() => {
        return {
            opacity: finalLogoOpacity.value,
        };
    });

    const buttonsStyle = useAnimatedStyle(() => ({ opacity: buttonsOpacity.value }));
    const heroStyle = useAnimatedStyle(() => ({ opacity: heroTextOpacity.value }));
    const subStyle = useAnimatedStyle(() => ({ opacity: subTextOpacity.value }));

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0B1612" />

            {/* Intro Sequence Container */}
            <Animated.View style={[styles.centerContainer, introStyle]}>
                <Animated.Text style={[styles.textHello, { opacity: helloOpacity }]}>HELLO!</Animated.Text>
                <Animated.Text style={[styles.textWelcome, { opacity: welcomeOpacity }]}>WELCOME TO</Animated.Text>
                <Animated.Text style={[styles.textMobileX, { opacity: mobileXOpacity }]}>mobileX</Animated.Text>
            </Animated.View>

            {/* Final Landing Container */}
            <View style={styles.finalContainer}>
                <Animated.View style={[styles.headerLogo, finalStyle]}>
                    <Text style={styles.logoText}>mobileX</Text>
                </Animated.View>

                <View style={styles.contentContainer}>
                    <Animated.View style={heroStyle}>
                        <Text style={styles.heroTextGreen}>MOBILE.</Text>
                        <Text style={styles.heroTextWhite}>DONE</Text>
                        <Text style={styles.heroTextWhite}>DIFFERENT.</Text>
                    </Animated.View>

                    <Animated.View style={[styles.descContainer, subStyle]}>
                        <Text style={styles.descText}>
                            The only AI-powered, low-price, premium phone service available on one of America's fastest 5G networks.
                        </Text>
                        <Text style={[styles.descText, { marginTop: 10 }]}>
                            Ready to make the switch? Just follow the simple steps and start saving today!
                        </Text>
                    </Animated.View>

                    <Animated.View style={[styles.buttonsContainer, buttonsStyle]}>
                        <View style={styles.primaryButton}>
                            <Text style={styles.primaryButtonText}>Let's GO!</Text>
                        </View>
                        <View style={styles.secondaryButton}>
                            <Text style={styles.secondaryButtonText}>Got our SIM? Get activated</Text>
                        </View>
                    </Animated.View>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B1612', // Dark Green/Black
    },
    centerContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingHorizontal: 40,
        zIndex: 10,
    },
    textHello: {
        color: 'white',
        fontSize: 48,
        fontWeight: '900',
        fontFamily: 'System', // Replace with custom font if available
    },
    textWelcome: {
        // Light Green or White? Image shows Green/White variation. Let's go with White for WELCOME TO based on 2nd frame.
        color: 'white',
        fontSize: 40,
        fontWeight: '800',
        marginTop: 5,
    },
    textMobileX: {
        color: '#00FF47', // Neon Green
        fontSize: 48,
        fontWeight: '900',
        marginTop: 5,
    },

    // Final Screen
    finalContainer: {
        flex: 1,
        paddingHorizontal: 30,
        paddingTop: 60,
        justifyContent: 'space-between',
        paddingBottom: 40,
    },
    headerLogo: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoText: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center', // Center vertically
    },
    heroTextGreen: {
        color: '#00FF47',
        fontSize: 56,
        fontWeight: '900',
        lineHeight: 60,
    },
    heroTextWhite: {
        color: 'white',
        fontSize: 56,
        fontWeight: '900',
        lineHeight: 60,
    },
    descContainer: {
        marginTop: 30,
    },
    descText: {
        color: '#CCCCCC',
        fontSize: 14,
        lineHeight: 20,
    },
    buttonsContainer: {
        marginTop: 60,
        gap: 15,
    },
    primaryButton: {
        backgroundColor: '#00FF47',
        paddingVertical: 15,
        borderRadius: 0, // Sharp edges as per design
        alignItems: 'center',
    },
    primaryButtonText: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 16,
        textTransform: 'uppercase',
    },
    secondaryButton: {
        backgroundColor: 'white',
        paddingVertical: 15,
        borderRadius: 0,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: 'black',
        fontWeight: 'bold',
        fontSize: 16,
        textTransform: 'uppercase',
    },
});

export default SplashScreen;
