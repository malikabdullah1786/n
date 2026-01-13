import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Colors from '@/constants/Colors';
import { mockPosts } from '@/data/mockPosts';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { Dimensions, Image, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function ProcessingScreen() {
    const router = useRouter();

    useEffect(() => {
        // Navigate home after 3 seconds
        const timer = setTimeout(() => {
            router.dismissAll();
            router.replace('/(tabs)');
        }, 3000);
        return () => clearTimeout(timer);
    }, []);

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
