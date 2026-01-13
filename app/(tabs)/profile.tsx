import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
    const router = useRouter();

    const handleLogout = () => {
        router.replace('/welcome');
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                {/* Profile Header */}
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <Image source={{ uri: 'https://picsum.photos/200/200?random=user' }} style={styles.avatar} />
                    </View>
                    <Text style={styles.name}>Demo User</Text>
                    <Text style={styles.email}>user@example.com</Text>
                    <TouchableOpacity style={styles.editButton}>
                        <Text style={styles.editButtonText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Stats */}
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>124</Text>
                        <Text style={styles.statLabel}>Saved</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>12</Text>
                        <Text style={styles.statLabel}>This Week</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Ionicons name="logo-instagram" size={20} color={Colors.primary} style={{ marginBottom: 4 }} />
                        <Text style={styles.statLabel}>Top Platform</Text>
                    </View>
                </View>

                {/* Settings Links */}
                <View style={styles.section}>
                    <SettingsItem icon="list" label="Manage Categories" />
                    <SettingsItem icon="star" label="Subscription" value="Free" />
                    <SettingsItem icon="help-circle" label="Help & Support" />
                    <SettingsItem icon="log-out" label="Logout" isDestructive onPress={handleLogout} />
                </View>
            </ScrollView>
        </View>
    );
}

function SettingsItem({ icon, label, value, isDestructive, onPress }: { icon: any, label: string, value?: string, isDestructive?: boolean, onPress?: () => void }) {
    return (
        <TouchableOpacity style={styles.settingsItem} onPress={onPress}>
            <View style={styles.settingsLeft}>
                <Ionicons name={icon} size={22} color={isDestructive ? Colors.error : Colors.textSecondary} />
                <Text style={[styles.settingsLabel, isDestructive && styles.destructiveText]}>{label}</Text>
            </View>
            <View style={styles.settingsRight}>
                {value && <Text style={styles.settingsValue}>{value}</Text>}
                {!value && !isDestructive && <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />}
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        paddingTop: 60,
    },
    content: {
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: Colors.surfaceLight,
        overflow: 'hidden',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    name: {
        color: Colors.text,
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    email: {
        color: Colors.textSecondary,
        fontSize: 14,
        marginBottom: 16,
    },
    editButton: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: Colors.surfaceLight,
    },
    editButtonText: {
        color: Colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: Colors.surface,
        marginHorizontal: 24,
        paddingVertical: 20,
        borderRadius: 16,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: Colors.surfaceLight,
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statDivider: {
        width: 1,
        backgroundColor: Colors.surfaceLight,
        marginVertical: 4,
    },
    statNumber: {
        color: Colors.text,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    statLabel: {
        color: Colors.textSecondary,
        fontSize: 12,
    },
    section: {
        paddingHorizontal: 24,
    },
    settingsItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.surfaceLight,
    },
    settingsLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingsLabel: {
        color: Colors.text,
        fontSize: 16,
        marginLeft: 12,
    },
    destructiveText: {
        color: Colors.error,
    },
    settingsRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingsValue: {
        color: Colors.primary,
        fontSize: 14,
        fontWeight: '600',
    }
});
