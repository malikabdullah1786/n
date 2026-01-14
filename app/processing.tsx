import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Colors from '@/constants/Colors';
import { usePosts } from '@/context/PostsContext';
import { mockPosts } from '@/data/mockPosts';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function ProcessingScreen() {
    const router = useRouter();
    const { url } = useLocalSearchParams<{ url: string }>();
    const { addPost } = usePosts();

    useEffect(() => {
        // Navigate home after 3 seconds
        const timer = setTimeout(() => {
            const newPost = {
                id: Math.random().toString(36).substring(7),
                platform: url?.includes('tiktok') ? 'tiktok' : url?.includes('youtube') ? 'youtube' : 'instagram',
                contentType: 'video',
                thumbnail: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`,
                creator: 'New Creator',
                summary: `Summary for ${url || 'unknown link'}. This is a generated summary for the newly added content.`,
                category: 'New Content',
                createdAt: new Date().toISOString(),
                status: 'completed',
            };
            addPost(newPost);

            router.dismissAll();
            router.replace('/(tabs)');
        }, 3000);
        return () => clearTimeout(timer);
    }, [url]);

    return (
        <View style={styles.container}>
            {/* Background Grid - Dimmed */}
            <View style={styles.grid}>
                {mockPosts.slice(0, 6).map((post) => (
                    <View key={post.id} style={styles.gridItem}>
                        <Image source={{ uri: post.thumbnail }} style={styles.gridImage} resizeMode="cover" />
                    </View>
                ))}
            </View>

            {/* Overlay - Using absolute overlay with slight transparency instead of BlurView if BlurView fails or is heavy */}
            <View style={styles.overlay} />

            {/* Or use BlurView for glassmorphism */}
            {/* <BlurView intensity={20} style={StyleSheet.absoluteFill} tint="dark" /> */}

            <View style={styles.content}>
                <LoadingSpinner size={80} />
                <Text style={styles.title}>Processing your post...</Text>
                <Text style={styles.subtitle}>Transcribing audio and generating summary...</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        position: 'absolute',
        top: 100,
        opacity: 0.3,
    },
    gridItem: {
        width: width / 2 - 2,
        height: 200,
        margin: 1,
    },
    gridImage: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.7)',
    },
    content: {
        alignItems: 'center',
        padding: 24,
    },
    title: {
        color: Colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 24,
    },
    subtitle: {
        color: Colors.textSecondary,
        fontSize: 14,
        marginTop: 8,
        textAlign: 'center',
    },
});
