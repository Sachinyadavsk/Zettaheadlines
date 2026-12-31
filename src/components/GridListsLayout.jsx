
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';
const PLACEHOLDER = 'https://placehold.co/600x400/png?text=ZettaHeadline';

const GridListsLayout = ({ groupItem }) => {
    const navigation = useNavigation();
    const imageUrl = groupItem?.image_big || PLACEHOLDER;

    return (
        <View style={styles.container}>
            <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                    navigation.navigate('Article', {
                        slug: groupItem.slug,
                    });
                }}
            >
                <View style={styles.contents}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>{groupItem?.category_name || 'No Category'}</Text>
                        <Ionicons name="bookmark-outline" color="#000000" size={18} />
                    </View>

                    {/* News Content */}
                    <View style={styles.layoutContent}>
                        <View style={styles.desLayout}>
                            <Text style={styles.description} numberOfLines={4}>
                                {groupItem.title || 'No Description'}
                            </Text>
                        </View>

                        <View style={styles.imageLayout}>
                            <Image
                                source={{ uri: imageUrl }}
                                style={styles.image}
                                resizeMode="cover"
                            />
                        </View>
                    </View>
                </View>
            </TouchableOpacity>

        </View>
    );
};

export default GridListsLayout;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingVertical: 5,
    },
    contents: {
        borderColor: "#f2f0f0",
        borderTopWidth: 1,
        borderRadius: 20,
        paddingVertical: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 6,
    },

    title: {
        fontSize: 17,
        fontWeight: '400',
    },

    layoutContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: 20,
        gap: 12,
    },

    desLayout: {
        flex: 1,
    },

    description: {
        fontSize: 14,
        color: '#444444',
        lineHeight: 21,
    },

    imageLayout: {
        width: 100,
        height: 80,
        borderRadius: 8,
        overflow: 'hidden',
    },

    image: {
        width: '100%',
        height: '100%',
    },
});
