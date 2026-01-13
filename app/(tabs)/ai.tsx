import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AISearchScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.content}>
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('@/assets/images/logo.png')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                        </View>

                        <Text style={styles.title}>Search your knowledge base with plain text</Text>

                        <View style={styles.searchContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Ask anything..."
                                placeholderTextColor={Colors.textTertiary}
                                multiline
                            />
                            <TouchableOpacity style={styles.sendButton}>
                                <Ionicons name="arrow-up" size={20} color="#000" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    logoContainer: {
        marginBottom: 32,
        alignItems: 'center',
    },
    logo: {
        width: 80, // Small logo as requested
        height: 80,
    },
    title: {
        color: Colors.textSecondary,
        fontSize: 20,
        textAlign: 'center',
        marginBottom: 48,
        lineHeight: 28,
        maxWidth: '80%',
    },
    searchContainer: {
        width: '100%',
        backgroundColor: Colors.surfaceLight,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'flex-end',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    input: {
        flex: 1,
        color: Colors.text,
        fontSize: 16,
        maxHeight: 100,
        paddingTop: 8, // Center text vertically if single line
        paddingBottom: 8,
        marginRight: 8,
    },
    sendButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.primary, // Orange circle
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 4,
    },
});
