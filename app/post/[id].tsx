import Colors from '@/constants/Colors';
import { usePosts } from '@/context/PostsContext';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, Linking, Alert } from 'react-native';

const { width } = Dimensions.get('window');

export default function PostDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { posts, deletePost } = usePosts();

    // Find post from context instead of mockPosts
    const post = posts.find(p => p.id === id);

    const [showOriginal, setShowOriginal] = useState(false);

    if (!post) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: Colors.text }}>Post not found</Text>
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
                    <Text style={{ color: Colors.primary }}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleDelete = () => {
        Alert.alert(
            "Delete Reel",
            "Are you sure you want to remove this reel from your collection?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        await deletePost(post.id);
                        router.back();
                    }
                }
            ]
        );
    };

    const handleOpenURL = async () => {
        const url = post.url;
        if (await Linking.canOpenURL(url)) {
            await Linking.openURL(url);
        } else {
            Alert.alert("Error", "Cannot open this URL.");
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header Image */}
                <View style={styles.imageContainer}>
                    <Image source={{ uri: post.thumbnail }} style={styles.image} resizeMode="cover" />
                    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={24} color="#fff" />
                    </TouchableOpacity>
                    <View style={styles.platformBadge}>
                        <Ionicons
                            name={post.platform === 'instagram' ? 'logo-instagram' : post.platform === 'tiktok' ? 'logo-tiktok' : 'logo-youtube'}
                            size={20}
                            color="#fff"
                        />
                    </View>
                </View>

                <View style={styles.content}>
                    {/* Metadata */}
                    <View style={styles.metaRow}>
                        <Text style={styles.creator}>{post.creator}</Text>
                        <Text style={styles.date}>{new Date(post.createdAt).toLocaleDateString()}</Text>
                    </View>

                    <View style={styles.categoryChip}>
                        <Text style={styles.categoryText}>{post.category}</Text>
                    </View>

                    <View style={styles.divider} />

                    {/* Summary */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>SUMMARY</Text>
                        <Text style={styles.summaryText}>{post.summary}</Text>
                    </View>

                    {/* Transcription (Collapsible) */}
                     <View style={styles.section}>
                        <TouchableOpacity
                            style={styles.accordionHeader}
                            onPress={() => setShowOriginal(!showOriginal)}
                        >
                            <Text style={styles.sectionTitle}>TRANSCRIPTION</Text>
                            <Ionicons name={showOriginal ? 'chevron-up' : 'chevron-down'} size={20} color={Colors.textSecondary} />
                        </TouchableOpacity>

                        {showOriginal && (
                            <Text style={styles.captionText}>
                                {post.transcription || "No transcription available."}
                            </Text>
                        )}
                    </View>

                    {/* Original Caption */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>CAPTION</Text>
                        <Text style={styles.captionText} numberOfLines={3}>
                            {post.caption || "No caption."}
                        </Text>
                    </View>

                    {/* Actions */}
                    <View style={styles.actions}>
                        <TouchableOpacity style={styles.actionButton} onPress={handleOpenURL}>
                            <Text style={styles.actionButtonText}>View on Instagram</Text>
                            <Ionicons name="open-outline" size={18} color={Colors.text} style={{ marginLeft: 8 }} />
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                            <Ionicons name="trash-outline" size={20} color={Colors.error} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    imageContainer: {
        height: 300,
        width: '100%',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    platformBadge: {
        position: 'absolute',
        top: 50,
        right: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 24,
        marginTop: -20,
        backgroundColor: Colors.background,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    creator: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    date: {
        color: Colors.textSecondary,
        fontSize: 12,
    },
    categoryChip: {
        backgroundColor: Colors.surfaceLight,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 24,
    },
    categoryText: {
        color: Colors.primary,
        fontSize: 12,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.surfaceLight,
        marginBottom: 24,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        color: Colors.textSecondary,
        fontSize: 12,
        fontWeight: '700',
        marginBottom: 8,
        letterSpacing: 1,
    },
    summaryText: {
        color: Colors.text,
        fontSize: 16,
        lineHeight: 24,
    },
    accordionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    captionText: {
        color: Colors.textSecondary,
        fontSize: 14,
        marginTop: 8,
        lineHeight: 20,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
    },
    actionButton: {
        flex: 1,
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    actionButtonText: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: '600',
    },
    deleteButton: {
        width: 50,
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
