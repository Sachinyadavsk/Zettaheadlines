
import React, { useEffect, useState } from 'react';

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';

const BackArrow = ({
    title,
    onBack,
}) => {

    const navigation = useNavigation();
    // Back Navigation
    const handleBack = () => {
        if (onBack) {
            onBack();
        } else if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('Home');
        }
    };

    
    return (
        <View style={styles.header}>
            {/* Back Button */}
            <TouchableOpacity style={styles.backButton} onPress={handleBack} activeOpacity={0.7}>
                <Ionicons name="arrow-back" size={21} color="#000000" />
            </TouchableOpacity>

            {/* Header Title */}
            <View style={styles.headerText}>
                <Text style={styles.title} numberOfLines={1}> {title}</Text>
            </View>
        </View>
    );

};

export default BackArrow;

// Styles
const styles = StyleSheet.create({
    header: {
        minHeight: 100,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 18,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F3F1',
        elevation: 2,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.04,
        shadowRadius: 4,
    },
    // Back Button
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 14,
        // backgroundColor: '#000000',
        alignItems: 'center',
        justifyContent: 'center',
        // marginRight: 13,
        marginTop: 40,
    },
    // Header Text
    headerText: {
        flex: 1,
        justifyContent: 'center',
        alignItems:'center',
        marginTop: 40
    },
    title: {
        color: '#000000',
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: 0.2,
    },
});