
import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Easing,
    StatusBar,
} from 'react-native';

export default function SplashScreen() {
    const scale = useRef(new Animated.Value(0.75)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const progress = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scale, {
                toValue: 1,
                friction: 6,
                tension: 45,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 1,
                duration: 700,
                useNativeDriver: true,
            }),
            Animated.timing(progress, {
                toValue: 1,
                duration: 1800,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: false,
            }),
        ]).start();
    }, [opacity, progress, scale]);

    const progressWidth = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={styles.container}>
            <StatusBar
                backgroundColor="#FFFFFF"
                barStyle="dark-content"
            />

            <View style={styles.content}>
                <Animated.View
                    style={[
                        styles.logo,
                        {
                            opacity,
                            transform: [{ scale }],
                        },
                    ]}
                >
                    <Text style={styles.logoZ}>Z</Text>
                </Animated.View>

                <Animated.View style={{ opacity }}>
                    <Text style={styles.title}>
                        Zetta<Text style={styles.highlight}>Headline</Text>
                    </Text>

                    <Text style={styles.subtitle}>
                        YOUR WORLD. YOUR NEWS.
                    </Text>
                </Animated.View>

                <View style={styles.progressBackground}>
                    <Animated.View
                        style={[
                            styles.progressBar,
                            { width: progressWidth },
                        ]}
                    />
                </View>

                <Text style={styles.loading}>Preparing your news...</Text>
            </View>

            <Text style={styles.footer}>NEWS • STORIES • UPDATES</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },
    content: {
        width: '100%',
        maxWidth: 380,
        alignItems: 'center',
    },
    logo: {
        width: 100,
        height: 100,
        borderRadius: 28,
        backgroundColor: '#D92332',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        elevation: 8,
    },
    logoZ: {
        color: '#FFFFFF',
        fontSize: 66,
        fontWeight: '900',
        lineHeight: 78,
    },
    title: {
        color: '#202020',
        fontSize: 30,
        fontWeight: '900',
        textAlign: 'center',
    },
    highlight: {
        color: '#D92332',
    },
    subtitle: {
        color: '#777777',
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 3,
        textAlign: 'center',
        marginTop: 10,
    },
    progressBackground: {
        width: 190,
        height: 5,
        borderRadius: 5,
        backgroundColor: '#F2D9DC',
        overflow: 'hidden',
        marginTop: 42,
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#D92332',
        borderRadius: 5,
    },
    loading: {
        color: '#777777',
        fontSize: 12,
        marginTop: 14,
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        color: '#999999',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 2,
    },
});
