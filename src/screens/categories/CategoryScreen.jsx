import React, { useCallback, useEffect, useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet,
    StatusBar,
} from 'react-native';

import { api } from '../../api/client';
import LoadingView from '../../components/LoadingView';
import BackArrow from '../../components/BackArrow';
import GridListsLayout from '../../components/GridListsLayout';

const CategoryScreen = ({ route, navigation }) => {
    const { category, categoryId } = route.params || {};
    const [posts, setPosts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState('');

    const loadPosts = useCallback(async (nextPage = 1) => {
        if (nextPage === 1) setLoading(true);
        else setLoadingMore(true);
        setError('');

        try {
            const params = {
                page: String(nextPage),
                limit: '10',
            };

            if (categoryId != null) {
                params.category_id = String(categoryId);
            }

            const result = await api.postsPage(params);
            const items = Array.isArray(result.data) ? result.data : [];
            setPosts(old => nextPage === 1 ? items : [...old, ...items]);
            setPage(nextPage);
            setTotalPages(Number(result.meta?.total_pages || 1));
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }, [categoryId]);

    useEffect(() => {
        loadPosts(1);
    }, [loadPosts]);

    const openArticle = post => {
        if (!post?.slug) return;

        navigation.navigate('Article', {
            slug: post.slug,
            title: post.title,
        });
    };

    if (loading) return <LoadingView />;

    return (
        <View style={styles.screen}>
            <BackArrow title={category} />
            <StatusBar
                barStyle="dark-content"
                backgroundColor="#324977"
            />
           
            {error ? (
                <View style={styles.message}>
                    <Text style={styles.error}>{error}</Text>
                    <Pressable onPress={() => loadPosts(1)}>
                        <Text style={styles.retry}>Retry</Text>
                    </Pressable>
                </View>
            ) : (
                <FlatList
                    data={posts}
                    keyExtractor={item => String(item.id)}
                    renderItem={({ item }) => (
                       
                        <GridListsLayout groupItem={item} />
                    )}
                    ListEmptyComponent={
                        <Text style={styles.empty}>No news found in this category.</Text>
                    }
                    ListFooterComponent={
                        page < totalPages ? (
                            <Pressable
                                disabled={loadingMore}
                                style={styles.moreButton}
                                onPress={() => loadPosts(page + 1)}
                            >
                                <Text style={styles.moreText}>
                                    {loadingMore ? 'Loading...' : 'Load More'}
                                </Text>
                            </Pressable>
                        ) : null
                    }
                />
            )}
        </View>
    );
}

export default CategoryScreen

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F7F7F9',
    },
    message: {
        padding: 20,
        alignItems: 'center',
    },
    error: {
        color: '#B42318',
        textAlign: 'center',
    },
    retry: {
        marginTop: 10,
        color: '#D92332',
        fontWeight: '700',
    },
    empty: {
        padding: 24,
        textAlign: 'center',
        color: '#777777',
    },

    moreButton: {
        marginTop: 8,
        marginBottom: 54,
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#D92332',
        minHeight: 48,
    },
    moreText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});