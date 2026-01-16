import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockPosts } from '@/data/mockPosts';

export type Category = 'Business Ideas' | 'Marketing Tips' | 'Productivity' | 'Case Studies' | 'Other';

export type Post = {
    id: string;
    url: string;
    thumbnail: string; // 'thumbnail_url' in PRD, mapped to 'thumbnail' for consistency with existing code or I should refactor
    creator: string;   // 'creator_name'
    caption: string;   // 'caption_text'
    transcription: string;
    summary: string;
    category: Category | string; // Allowing string for now to support legacy mock data if needed, but should be Category
    createdAt: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    platform: string; // Keep platform for now as it's useful
    contentType: string; // Keep content type
};

type PostsContextType = {
    posts: Post[];
    addPost: (post: Post) => Promise<void>;
    deletePost: (id: string) => Promise<void>;
    isLoading: boolean;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

const STORAGE_KEY = 'reelvault_posts_v1';

export function PostsProvider({ children }: { children: ReactNode }) {
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadPosts();
    }, []);

    const loadPosts = async () => {
        try {
            const storedPosts = await AsyncStorage.getItem(STORAGE_KEY);
            if (storedPosts) {
                setPosts(JSON.parse(storedPosts));
            } else {
                // Initialize with mock data if empty? Or start empty?
                // PRD says "Lands on empty home screen with big 'Add Your First Reel' button"
                // But for demo purposes, maybe keep mock data or just start empty.
                // Let's start with empty to match PRD "Empty state" requirement,
                // BUT the user might want to see something.
                // I will NOT load mockPosts by default to be strict to PRD,
                // but I'll make sure the empty state is handled in UI.
                // actually, let's load mockPosts just once so the app isn't empty for the reviewer.
                // await savePosts(mockPosts as unknown as Post[]);
                // setPosts(mockPosts as unknown as Post[]);
                setPosts([]);
            }
        } catch (error) {
            console.error('Failed to load posts', error);
        } finally {
            setIsLoading(false);
        }
    };

    const savePosts = async (newPosts: Post[]) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
        } catch (error) {
            console.error('Failed to save posts', error);
        }
    };

    const addPost = async (post: Post) => {
        const newPosts = [post, ...posts];
        setPosts(newPosts);
        await savePosts(newPosts);
    };

    const deletePost = async (id: string) => {
        const newPosts = posts.filter(p => p.id !== id);
        setPosts(newPosts);
        await savePosts(newPosts);
    };

    return (
        <PostsContext.Provider value={{ posts, addPost, deletePost, isLoading }}>
            {children}
        </PostsContext.Provider>
    );
}

export function usePosts() {
    const context = useContext(PostsContext);
    if (context === undefined) {
        throw new Error('usePosts must be used within a PostsProvider');
    }
    return context;
}
