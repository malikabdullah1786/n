import Colors from '@/constants/Colors';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PostCardProps {
    post: {
        id: string;
        thumbnail: string;
        platform: string;
        category: string;
        summary: string;
        creator: string;
        createdAt: string;
    };
    onPress: () => void;
}

export default function PostCard({ post, onPress }: PostCardProps) {
    // Simple time ago formatter
    const getTimeAgo = (dateString: string) => {
        const now = new Date();
        const date = new Date(dateString);
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        return `${Math.floor(diffInSeconds / 86400)}d ago`;
    };

    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.card}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: post.thumbnail }} style={styles.thumbnail} resizeMode="cover" />
                <View style={styles.badges}>
                    <View style={styles.platformBadge}>
                        <Text style={styles.badgeText}>{post.platform.toUpperCase()}</Text>
                    </View>
                    {/* AI Badge */}
                    <View style={styles.aiBadge}>
                        <Text style={styles.aiBadgeText}>AI</Text>
                    </View>
                </View>
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.creator} numberOfLines={1}>{post.creator}</Text>
                    <View style={styles.categoryChip}>
                        <Text style={styles.categoryText}>{post.category}</Text>
                    </View>
                </View>

                <Text style={styles.summary} numberOfLines={2}>
                    {post.summary}
                </Text>

                <Text style={styles.time}>{getTimeAgo(post.createdAt)}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        width: 200, // Fixed width for horizontal scroll
        marginRight: 12,
    },
    imageContainer: {
        position: 'relative',
        height: 120,
        width: '100%',
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    badges: {
        position: 'absolute',
        top: 8,
        left: 8,
        right: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    platformBadge: {
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    badgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    aiBadge: {
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 4,
        paddingVertical: 2,
        borderRadius: 4,
    },
    aiBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    content: {
        padding: 12,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    creator: {
        color: Colors.text,
        fontSize: 12,
        fontWeight: '600',
        flex: 1,
        marginRight: 4,
    },
    categoryChip: {
        backgroundColor: Colors.surfaceLight,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    categoryText: {
        color: Colors.primary,
        fontSize: 10,
    },
    summary: {
        color: Colors.textSecondary,
        fontSize: 12,
        lineHeight: 16,
        marginBottom: 8,
        height: 32, // approx 2 lines
    },
    time: {
        color: Colors.textTertiary,
        fontSize: 10,
    },
});
