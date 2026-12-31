
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    FlatList,
    StyleSheet,
    Keyboard,
} from 'react-native';

import { api } from '../api/client';
import NewsCard from '../components/NewsCard';


export default function SearchScreen({ navigation }) {
    const [query, setQuery] = useState('');
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState('');

    async function searchNews() {
        const term = query.trim();

        if (term.length < 2) {
            setError('Enter at least 2 characters to search.');
            setPosts([]);
            return;
        }

        Keyboard.dismiss();
        setLoading(true);
        setError('');
        setSearched(true);

        try {
            const data = await api.search(term);
            setPosts(Array.isArray(data) ? data : []);
        } catch (e) {
            setError(e.message);
            setPosts([]);
        } finally {
            setLoading(false);
        }
    }

    function openArticle(post) {
        if (!post?.slug) return;

        navigation.navigate('Article', {
            slug: post.slug,
            title: post.title,
        });
    }

    return (
        <View style={styles.screen}>
            <View style={styles.searchRow}>
                
                <TextInput
                    value={query}
                    onChangeText={setQuery}
                    placeholder="Search news..."
                    placeholderTextColor="#888888"
                    style={styles.input}
                    returnKeyType="search"
                    onSubmitEditing={searchNews}
                />

                <Pressable style={styles.button} onPress={searchNews}>
                    <Text style={styles.buttonText}>Search</Text>
                </Pressable>
            </View>

            {loading && <Text style={styles.status}>Searching...</Text>}
            {!!error && <Text style={styles.error}>{error}</Text>}

            {!loading && !error && searched && posts.length === 0 && (
                <Text style={styles.status}>No matching articles found.</Text>
            )}

            <FlatList
                data={posts}
                keyExtractor={item => String(item.id)}
                renderItem={({ item }) => (
                    <NewsCard post={item} onPress={() => openArticle(item)} />
                )}
                keyboardShouldPersistTaps="handled"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F7F7F9',
    },
    searchRow: {
        flexDirection: 'row',
        padding: 14,
        gap: 8,
    },
    input: {
        flex: 1,
        height: 48,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 12,
        color: '#202020',
        borderWidth: 1,
        borderColor: '#DDDDDD',
    },
    button: {
        backgroundColor: '#D92332',
        paddingHorizontal: 16,
        borderRadius: 10,
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    status: {
        padding: 20,
        color: '#666666',
        textAlign: 'center',
    },
    error: {
        paddingHorizontal: 16,
        paddingBottom: 10,
        color: '#B42318',
    },
});
