
import React from 'react';
import {
    ScrollView,
    Text,
    Pressable,
    StyleSheet,
} from 'react-native';

export default function CategoryTabs({
    categories = [],
    selectedId,
    onSelect,
}) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            <Pressable
                onPress={() => onSelect(null)}
                style={[styles.tab, selectedId == null && styles.activeTab]}
            >
                <Text style={[styles.label, selectedId == null && styles.activeLabel]}>
                    All
                </Text>
            </Pressable>

            {categories.map(category => {
                const active = String(selectedId) === String(category.id);

                return (
                    <Pressable
                        key={String(category.id)}
                        onPress={() => onSelect(category.id)}
                        style={[styles.tab, active && styles.activeTab]}
                    >
                        <Text style={[styles.label, active && styles.activeLabel]}>
                            {category.name}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        paddingVertical: 12,
    },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 9,
        marginRight: 8,
        backgroundColor: '#F0F1F3',
        borderRadius: 24,
    },
    activeTab: {
        backgroundColor: '#D92332',
    },
    label: {
        fontSize: 13,
        color: '#333333',
        fontWeight: '600',
    },
    activeLabel: {
        color: '#FFFFFF',
    },
});
