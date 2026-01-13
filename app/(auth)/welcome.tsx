import GradientButton from '@/components/ui/GradientButton';
import Colors from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#1A1A1A', '#000000']}
                style={styles.background}
            />

            <View style={styles.content}>
                <View style={styles.logoContainer}>
                    <Image source={require('@/assets/images/logo.png')} style={styles.logo} resizeMode="contain" />

                    <Text style={styles.title}>Backscroll</Text>
                    <Text style={styles.subtitle}>AI Summaries & Vault</Text>
                </View>

                <View style={styles.buttons}>
                    <GradientButton
                        title="Sign up"
                        onPress={() => router.push('/(auth)/signup')}
                        style={styles.button}
                    />
                    <GradientButton
                        title="Sign in"
                        variant="secondary"
                        onPress={() => router.push('/(auth)/login')}
                        style={styles.button}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingBottom: 48,
        paddingTop: 100, // Adjust top spacing
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: '20%', // ~40% from top as per spec (visually adjusted)
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 24,
    },
    logoPlaceholder: {
        width: 100,
        height: 100,
        marginBottom: 24,
    },
    logoCircle: {
        width: '100%',
        height: '100%',
        borderRadius: 30, // Squircleish
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 60,
        fontWeight: 'bold',
        color: '#000', // Or white depending on contrast
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
    },
    buttons: {
        gap: 16,
        marginBottom: 32,
    },
    button: {
        // Buttons are full width handled by component
    }
});
