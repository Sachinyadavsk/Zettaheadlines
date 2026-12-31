
import React from 'react';
import {
    View,
    StyleSheet,
    useWindowDimensions,
    Linking,
} from 'react-native';
import RenderHTML from 'react-native-render-html';

export default function HtmlContent({ html }) {
    const { width } = useWindowDimensions();

    const content = html?.trim() || '<p>No content available.</p>';

    return (
        <View style={styles.container}>
            <RenderHTML
                contentWidth={Math.max(width - 40, 280)}
                source={{ html: content }}
                baseStyle={styles.baseText}
                tagsStyles={{
                    body: {
                        color: '#333333',
                        fontSize: 16,
                        lineHeight: 26,
                    },
                    p: {
                        marginTop: 0,
                        marginBottom: 16,
                        lineHeight: 26,
                    },
                    h1: {
                        fontSize: 28,
                        lineHeight: 36,
                        fontWeight: '800',
                        color: '#202020',
                        marginBottom: 12,
                    },
                    h2: {
                        fontSize: 24,
                        lineHeight: 32,
                        fontWeight: '700',
                        color: '#202020',
                        marginBottom: 10,
                    },
                    h3: {
                        fontSize: 20,
                        lineHeight: 28,
                        fontWeight: '700',
                        color: '#202020',
                        marginBottom: 8,
                    },
                    a: {
                        color: '#D92332',
                        textDecorationLine: 'underline',
                    },
                    blockquote: {
                        borderLeftWidth: 4,
                        borderLeftColor: '#D92332',
                        paddingLeft: 12,
                        color: '#555555',
                    },
                    th: {
                        padding: 8,
                        borderWidth: 1,
                        borderColor: '#DDDDDD',
                        fontWeight: '700',
                    },
                    td: {
                        padding: 8,
                        borderWidth: 1,
                        borderColor: '#DDDDDD',
                    },
                    img: {
                        maxWidth: width - 40,
                    },
                }}
                renderersProps={{
                    a: {
                        onPress: (_event, href) => {
                            if (href) {
                                Linking.openURL(href).catch(() => {});
                            }
                        },
                    },
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        minWidth: 0,
    },
    baseText: {
        color: '#333333',
        fontSize: 16,
        lineHeight: 26,
    },
});
