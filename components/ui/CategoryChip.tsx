import Colors from '@/constants/Colors';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface CategoryChipProps {
    label: string;
    isSelected?: boolean;
    onPress: () => void;
}

export default function CategoryChip({ label, isSelected = false, onPress }: CategoryChipProps) {
    return (
        <TouchableOpacity
            style={[
                styles.chip,
                isSelected && styles.chipSelected,
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Text style={[styles.text, isSelected && styles.textSelected]}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: Colors.surfaceLight,
        borderWidth: 1,
        borderColor: Colors.border,
        marginRight: 8,
    },
    chipSelected: {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFFFFF',
    },
    text: {
        color: Colors.text, // White text by default
        fontSize: 14,
        fontWeight: '500',
    },
    textSelected: {
        color: '#000000', // Black text when selected
    },
});
