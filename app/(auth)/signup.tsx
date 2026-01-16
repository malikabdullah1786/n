import GradientButton from '@/components/ui/GradientButton';
import Input from '@/components/ui/Input';
import Colors from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

export default function SignupScreen() {
    const router = useRouter();
    const { signUp } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSignup = async () => {
        // Mock validation
        if (!email || !password || !confirmPassword) {
            setError('Please fill in all fields');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setError('');
        setLoading(true);

        try {
            await signUp(email);
        } catch (e) {
            setError('Failed to sign up');
            setLoading(false);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Sign Up</Text>
                    <Text style={styles.headerSubtitle}>Create your account</Text>
                </View>

                <View style={styles.form}>
                    <Input
                        label="Email address"
                        placeholder="Enter your email"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={setEmail}
                        error={error ? ' ' : undefined}
                    />
                    <Input
                        label="Password"
                        placeholder="Create a password"
                        isPassword
                        value={password}
                        onChangeText={setPassword}
                        error={error ? ' ' : undefined}
                    />
                    <Input
                        label="Confirm Password"
                        placeholder="Confirm your password"
                        isPassword
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        error={error ? error : undefined}
                    />

                    <GradientButton
                        title="Create Account"
                        onPress={handleSignup}
                        loading={loading}
                        style={styles.signupButton}
                        variant="primary"
                    />

                    <View style={styles.divider}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>OR</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    <View style={styles.socialButtons}>
                        <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#000' }]}>
                            <Ionicons name="logo-apple" size={20} color="#fff" />
                            <Text style={[styles.socialButtonText, { color: '#fff' }]}>Sign up with Apple</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.socialButton, { backgroundColor: '#fff' }]}>
                            <Ionicons name="logo-google" size={20} color="#000" />
                            <Text style={[styles.socialButtonText, { color: '#000' }]}>Sign up with Google</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Already have an account? </Text>
                    <TouchableOpacity onPress={() => router.push('/login')}>
                        <Text style={styles.footerLink}>Sign in</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: Colors.background,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: Colors.text,
    },
    headerSubtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginTop: 4,
    },
    form: {
        width: '100%',
    },
    signupButton: {
        marginTop: 8,
        marginBottom: 32,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    dividerText: {
        color: Colors.textTertiary,
        paddingHorizontal: 16,
        fontSize: 12,
    },
    socialButtons: {
        gap: 16,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    socialButtonText: {
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 8,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 40,
    },
    footerText: {
        color: Colors.textSecondary,
        fontSize: 14,
    },
    footerLink: {
        color: Colors.primary,
        fontSize: 14,
        fontWeight: '600',
    }
});
