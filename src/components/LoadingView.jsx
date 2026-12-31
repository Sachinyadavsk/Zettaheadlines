
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';

export default function LoadingView({ message = 'Loading news...' }) {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#D92332" />
            <Text style={styles.text}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        marginTop: 12,
        color: '#666',
        fontSize: 14,
    },
});
