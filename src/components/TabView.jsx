
import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import GridListsLayout from './GridListsLayout';

const newsData = [
    {
        id: '1',
        title: 'News',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis consequatur placeat quibusdam quos aut nemo expedita?',
        image: require('../assets/blogs/interview.png'),
    },
    {
        id: '2',
        title: 'Technology',
        description: 'Discover the latest technology updates and innovations happening around the world.',
        image: require('../assets/blogs/interview.png'),
    },
    {
        id: '3',
        title: 'Business',
        description: 'Read the latest business news, market updates and industry insights.',
        image: require('../assets/blogs/interview.png'),
    },
    {
        id: '4',
        title: 'Business',
        description: 'Read the latest business news, market updates and industry insights.',
        image: require('../assets/blogs/interview.png'),
    },
    {
        id: '5',
        title: 'Business',
        description: 'Read the latest business news, market updates and industry insights.',
        image: require('../assets/blogs/interview.png'),
    },
];

const TopTab = () => (
    <View>
        <ScrollView showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
        >
            {newsData.map((item) => (
                <View>
                    <GridListsLayout key={item.id} groupItem={item} />
                </View>
            ))}
        </ScrollView>
    </View>
);

const WorldTab = () => (
    <View style={styles.content}>
        <Text>World News Content</Text>
    </View>
);

const SportsTab = () => (
    <View style={styles.content}>
        <Text>Sports News Content</Text>
    </View>
);

const EntertainmentTab = () => (
    <View style={styles.content}>
        <Text>Entertainment News Content</Text>
    </View>
);

const BusinessTab = () => (
    <View style={styles.content}>
        <Text>Business News Content</Text>
    </View>
);

const TechnologyTab = () => (
    <View style={styles.content}>
        <Text>Technology News Content</Text>
    </View>
);

const AstrologyTab = () => (
    <View style={styles.content}>
        <Text>Astrology News Content</Text>
    </View>
);
const PoliticalTab = () => (
    <View style={styles.content}>
        <Text>Political News Content</Text>
    </View>
);
const EducationTab = () => (
    <View style={styles.content}>
        <Text>Education News Content</Text>
    </View>
);

const TabView = () => {

    const [activeTab, setActiveTab] = useState('News');
    const tabs = [
        { id: '1', name: 'Top', component: TopTab },
        { id: '2', name: 'World', component: WorldTab },
        { id: '3', name: 'Sports', component: SportsTab },
        { id: '4', name: 'Entertainment', component: EntertainmentTab },
        { id: '5', name: 'Business', component: BusinessTab },
        { id: '6', name: 'Technology', component: TechnologyTab },
        { id: '7', name: 'Astrology', component: AstrologyTab },
        { id: '8', name: 'Political', component: PoliticalTab },
        { id: '9', name: 'Education', component: EducationTab },
    ];

    const ActiveComponent = tabs.find(
        tab => tab.name === activeTab
    )?.component;

    return (
        <View style={styles.container}>
            {/* Horizontal Scrollable Tab Header */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.tabHeader}
                contentContainerStyle={styles.tabHeaderContent}
            >
                {tabs.map((tab) => (
                    <TouchableOpacity
                        key={tab.id}
                        style={[styles.tabButton, activeTab === tab.name && styles.activeTab]}
                        onPress={() => setActiveTab(tab.name)}
                    >
                        <Text
                            style={[styles.tabText, activeTab === tab.name && styles.activeTabText]}
                        >
                            {tab.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Tab Content */}
            <ScrollView
                style={styles.tabContent}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.tabContentContainer}
            >
                {ActiveComponent && <ActiveComponent />}
            </ScrollView>

        </View>
    );
};

export default TabView;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fef6f6',
        paddingHorizontal:4,
    },
    tabHeader: {
        flexGrow: 0,
        // borderBottomWidth: 1,
        // borderBottomColor: '#EEEEEE',
    },
    tabHeaderContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    tabButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginTop: 9,
        marginBottom: 9,
        alignItems: 'center',
    },
    activeTab: {
        borderBottomWidth: 2,
        backgroundColor: '#600c0c',
        borderRadius: 10,
    },
    tabText: {
        fontSize: 14,
        color: '#777777',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    tabContent: {
        flex: 1,
    },
    tabContentContainer: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    content: {
        paddingBottom: 35,
    },
});
