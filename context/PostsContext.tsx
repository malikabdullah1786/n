import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockPosts } from '@/data/mockPosts';

// Use the structure from mockPosts to define the Post type
export type Post = {
    id: string;
    platform: string;
    contentType: string;
    thumbnail: string;
    creator: string;
    summary: string;
    category: string;
    createdAt: string;
    status: string;
};

type PostsContextType = {
    posts: Post[];
    addPost: (post: Post) => void;
};

const PostsContext = createContext<PostsContextType | undefined>(undefined);

export function PostsProvider({ children }: { children: ReactNode }) {
    const [posts, setPosts] = useState<Post[]>(mockPosts);

    const addPost = (post: Post) => {
        setPosts((prevPosts) => [post, ...prevPosts]);
    };

    return (
        <PostsContext.Provider value={{ posts, addPost }}>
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
