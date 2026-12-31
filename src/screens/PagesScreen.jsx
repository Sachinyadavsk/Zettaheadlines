
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Pressable,
    ScrollView,
    StyleSheet,
} from 'react-native';

import { api } from '../api/client';
import LoadingView from '../components/LoadingView';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HtmlContent from '../components/HtmlContent';


export default function PagesScreen() {
    const [pages, setPages] = useState([]);
    const [selectedPage, setSelectedPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    useEffect(() => {
        let active = true;

        api.pages()
            .then(data => {
                if (active) setPages(Array.isArray(data) ? data : []);
            })
            .catch(e => {
                if (active) setError(e.message);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    async function openPage(page) {
        setError('');

        try {
            const data = await api.pages(page.slug);
            setSelectedPage(data);
        } catch (e) {
            setError(e.message);
        }
    }

    if (loading) return <LoadingView message="Loading pages..." />;

    if (selectedPage) {
        return (
            <ScrollView style={styles.screen}>
                {/* <Pressable onPress={() => setSelectedPage(null)}>
                    <Text style={styles.back}>‹ All Pages</Text>
                </Pressable> */}
                <Pressable
                    onPress={() => {
                        if (navigation.canGoBack()) {
                            navigation.goBack();
                        } else {
                            navigation.navigate('Home');
                        }
                    }}
                    style={[styles.backButton, { marginTop: Math.max(insets.top, 8) }]}
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                >
                    <Text style={styles.backButtonText}>← Back</Text>
                </Pressable>

                <Text style={styles.title}>{selectedPage.title}</Text>
                <Text style={styles.content}>
                    <HtmlContent html={selectedPage.content || ''} />
                </Text>
            </ScrollView>
        );
    }

    return (
        <View style={styles.screen}>
            <Text style={styles.title}>Website Pages</Text>

            {!!error && <Text style={styles.error}>{error}</Text>}

            <FlatList
                data={pages}
                keyExtractor={item => String(item.id)}
                renderItem={({ item }) => (
                    <Pressable style={styles.pageRow} onPress={() => openPage(item)}>
                        <Text style={styles.pageTitle}>{item.title}</Text>
                        <Text style={styles.arrow}>›</Text>
                    </Pressable>
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>No pages available.</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 16,
    },
    title: {
        fontSize: 23,
        fontWeight: '800',
        color: '#202020',
        marginVertical: 14,
    },
    pageRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 17,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
    },
    pageTitle: {
        fontSize: 16,
        color: '#333333',
        flex: 1,
    },
    arrow: {
        fontSize: 24,
        color: '#888888',
    },
    back: {
        color: '#D92332',
        fontSize: 16,
        fontWeight: '700',
        marginTop: 6,
    },
    content: {
        color: '#333333',
        fontSize: 16,
        lineHeight: 26,
    },
    empty: {
        textAlign: 'center',
        color: '#777777',
        padding: 20,
    },
    error: {
        color: '#B42318',
        paddingVertical: 10,
    },
    backButton: {
        alignSelf: 'flex-start',
        marginHorizontal: 16,
        marginBottom: 12,
        paddingVertical: 10,
        paddingHorizontal: 16,
        backgroundColor: '#D92332',
        borderRadius: 8,
    },

    backButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});
