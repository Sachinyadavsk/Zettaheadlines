
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    StyleSheet,
} from 'react-native';

import { api } from '../api/client';
import LoadingView from '../components/LoadingView';
import { formatDate } from '../utils/formatDate';
import HtmlContent from '../components/HtmlContent';


export default function ArticleScreen({ route }) {
    const { slug, title: initialTitle } = route.params || {};

    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        async function loadArticle() {
            setLoading(true);
            setError('');

            try {
                if (!slug) throw new Error('Article slug is missing.');

                const data = await api.article(slug);
                if (active) setPost(data);
            } catch (e) {
                if (active) setError(e.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        loadArticle();

        return () => {
            active = false;
        };
    }, [slug]);

    if (loading) return <LoadingView message="Loading article..." />;

    if (error || !post) {
        return (
            <View style={styles.message}>
                <Text style={styles.error}>{error || 'Article not found.'}</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.screen}>
            {!!post.image_big && (
                <Image
                    source={{ uri: post.image_big }}
                    style={styles.image}
                    resizeMode="cover"
                />
            )}

            <View style={styles.content}>
                {!!post.category_name && (
                    <Text style={styles.category}>{post.category_name}</Text>
                )}

                <Text style={styles.title}>
                    {post.title || initialTitle || 'Article'}
                </Text>

                {!!post.created_at && (
                    <Text style={styles.date}>{formatDate(post.created_at)}</Text>
                )}

                {!!post.description && (
                    <Text style={styles.body}>
                        <HtmlContent html={post?.description} />
                    </Text>

                )}

                {!!post.video_path && (
                    <Text style={styles.note}>
                        Video available: {post.video_path}
                    </Text>
                )}

                {!!post.audio_file && (
                    <Text style={styles.note}>
                        Audio available: {post.audio_file}
                    </Text>
                )}
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    image: {
        width: '100%',
        height: 250,
        backgroundColor: '#EEEEEE',
    },
    content: {
        padding: 18,
    },
    category: {
        color: '#D92332',
        fontWeight: '700',
        marginBottom: 8,
    },
    title: {
        fontSize: 25,
        lineHeight: 33,
        fontWeight: '800',
        color: '#202020',
    },
    date: {
        marginTop: 10,
        marginBottom: 18,
        color: '#777777',
        fontSize: 13,
    },
    body: {
        fontSize: 16,
        lineHeight: 27,
        color: '#333333',
    },
    note: {
        marginTop: 14,
        color: '#555555',
    },
    message: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },
    error: {
        textAlign: 'center',
        color: '#B42318',
    },
});
