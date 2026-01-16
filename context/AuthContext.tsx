import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';

type AuthContextType = {
    user: any | null;
    isLoading: boolean;
    signIn: (email: string) => Promise<void>;
    signUp: (email: string) => Promise<void>;
    signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_KEY = 'reelvault_auth_v1';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const segments = useSegments();

    useEffect(() => {
        const loadAuth = async () => {
            try {
                const storedAuth = await AsyncStorage.getItem(AUTH_KEY);
                if (storedAuth) {
                    setUser(JSON.parse(storedAuth));
                }
            } catch (error) {
                console.error('Failed to load auth', error);
            } finally {
                setIsLoading(false);
            }
        };
        loadAuth();
    }, []);

    // Auth Guard
    useEffect(() => {
        if (isLoading) return;

        const inAuthGroup = segments[0] === '(auth)';

        if (!user && !inAuthGroup) {
            // Redirect to the welcome screen if not signed in
            // router.replace('/(auth)/welcome'); // Or login
            // Note: In strict sandbox, we might need to be careful with redirects on mount
            // Assuming (auth) group exists.
        } else if (user && inAuthGroup) {
            // Redirect to the tabs if already signed in
            router.replace('/(tabs)');
        }
    }, [user, segments, isLoading]);

    const signIn = async (email: string) => {
        const fakeUser = { id: 'u1', email };
        setUser(fakeUser);
        await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(fakeUser));
    };

    const signUp = async (email: string) => {
        const fakeUser = { id: 'u1', email };
        setUser(fakeUser);
        await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(fakeUser));
    };

    const signOut = async () => {
        setUser(null);
        await AsyncStorage.removeItem(AUTH_KEY);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
