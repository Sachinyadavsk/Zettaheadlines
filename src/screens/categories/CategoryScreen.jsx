import { FlatList, StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import BackArrow from '../../components/BackArrow';

const CategoryScreen = ({ route }) => {
    const { category } = route.params || {};
    const articles = [
        {
            id: '1',
            title: `${category} - Latest News`,
        },
        {
            id: '2',
            title: `${category} - Trending Updates`,
        },
        {
            id: '3',
            title: `${category} - Popular Stories`,
        },
    ];
    return (
        <View style={styles.container}>
            <BackArrow title={category} />
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#324977"
            />
            <View style={styles.content}>
                <Text style={styles.heading}>{category}</Text>
                <FlatList
                    data={articles}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Text style={styles.articleTitle}>
                                {item.title}
                            </Text>
                        </View>
                    )}
                />
            </View>
        </View>
    )
}

export default CategoryScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        backgroundColor: '#fff',
        padding: 15,
    },
    heading: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#951313',
        marginBottom: 15,
    },
    card: {
        padding: 15,
        marginBottom: 12,
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
    },
    articleTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#222',
    },
})