import GradientButton from '@/components/ui/GradientButton';
import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddPostModal() {
    const router = useRouter();
    const [url, setUrl] = useState('');

    const handleAdd = () => {
        if (url) {
            // Navigate to processing
            router.back(); // Close modal first? Or replace?
            // Better to replace or push on top.
            // If we close modal, the background is home, then we show processing.
            router.dismiss();
            router.push('/processing');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Add New Post</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                    <Ionicons name="close" size={24} color={Colors.text} />
                </TouchableOpacity>
            </View>

            <Text style={styles.subtitle}>Paste a link from Instagram, TikTok, or YouTube to summarize/save it.</Text>

            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Paste URL here..."
                    placeholderTextColor={Colors.textTertiary}
                    value={url}
                    onChangeText={setUrl}
                    autoCapitalize="none"
                    selectionColor={Colors.primary}
                />
                <TouchableOpacity style={styles.pasteIcon}>
                    <Ionicons name="clipboard-outline" size={20} color={Colors.textSecondary} />
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <GradientButton
                    title="Add Post"
                    onPress={handleAdd}
                    disabled={!url}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.surface,
        padding: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
    },
    closeButton: {
        padding: 8,
        backgroundColor: Colors.surfaceLight,
        borderRadius: 20,
    },
    subtitle: {
        color: Colors.textSecondary,
        marginBottom: 24,
        lineHeight: 22,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surfaceLight,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        height: 56,
        marginBottom: 40,
    },
    input: {
        flex: 1,
        color: Colors.text,
        fontSize: 16,
        height: '100%',
    },
    pasteIcon: {
        padding: 8,
    },
    footer: {
        marginTop: 'auto',
        marginBottom: 20,
    }
});
