import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Keyboard, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Message = {
    id: string;
    text: string;
    isUser: boolean;
};

export default function AISearchScreen() {
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSend = () => {
        if (!query.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: query,
            isUser: true,
        };

        setMessages(prev => [...prev, userMsg]);
        setQuery('');
        setLoading(true);
        Keyboard.dismiss();

        // Simulate AI response
        setTimeout(() => {
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: `I found some interesting content related to "${userMsg.text}". Check your feed for more details!`,
                isUser: false,
            };
            setMessages(prev => [...prev, aiMsg]);
            setLoading(false);
        }, 1500);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.content}>
                        {messages.length === 0 ? (
                            <View style={styles.emptyState}>
                                <View style={styles.logoContainer}>
                                    <Image
                                        source={require('@/assets/images/logo.png')}
                                        style={styles.logo}
                                        resizeMode="contain"
                                    />
                                </View>
                                <Text style={styles.title}>Search your knowledge base with plain text</Text>
                            </View>
                        ) : (
                            <ScrollView style={styles.messageList} contentContainerStyle={styles.messageListContent}>
                                {messages.map((msg) => (
                                    <View key={msg.id} style={[
                                        styles.messageBubble,
                                        msg.isUser ? styles.userBubble : styles.aiBubble
                                    ]}>
                                        <Text style={styles.messageText}>{msg.text}</Text>
                                    </View>
                                ))}
                                {loading && (
                                    <View style={[styles.messageBubble, styles.aiBubble]}>
                                        <Text style={styles.messageText}>Thinking...</Text>
                                    </View>
                                )}
                            </ScrollView>
                        )}

                        <View style={styles.searchContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Ask anything..."
                                placeholderTextColor={Colors.textTertiary}
                                multiline
                                value={query}
                                onChangeText={setQuery}
                            />
                            <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={loading}>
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
        width: '100%',
    },
    emptyState: {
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
        width: 80,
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
    messageList: {
        flex: 1,
        width: '100%',
        paddingHorizontal: 20,
    },
    messageListContent: {
        paddingVertical: 20,
    },
    messageBubble: {
        padding: 16,
        borderRadius: 20,
        marginBottom: 12,
        maxWidth: '85%',
    },
    userBubble: {
        backgroundColor: Colors.surfaceLight,
        alignSelf: 'flex-end',
        borderBottomRightRadius: 4,
    },
    aiBubble: {
        backgroundColor: Colors.primary + '20', // transparent primary
        alignSelf: 'flex-start',
        borderBottomLeftRadius: 4,
        borderColor: Colors.primary,
        borderWidth: 1,
    },
    messageText: {
        color: Colors.text,
        fontSize: 16,
        lineHeight: 22,
    },
    searchContainer: {
        marginHorizontal: 20,
        marginBottom: 20,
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
