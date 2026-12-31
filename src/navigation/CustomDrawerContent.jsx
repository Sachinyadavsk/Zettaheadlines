
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';


import { DrawerContentScrollView } from '@react-navigation/drawer';
import Ionicons from '@react-native-vector-icons/ionicons';

const sections = [
  { id: '1', title: 'India', icon: 'flag-outline', route: 'India' },
  { id: '9', title: 'World', icon: 'globe-outline', route: 'World' },
  { id: '1', title: 'Sports', icon: 'football-outline', route: 'Sports' },
  { id: '8', title: 'Entertainment', icon: 'film-outline', route: 'Entertainment' },
  { id: '2', title: 'Business', icon: 'cash-outline', route: 'Business' },
  { id: '7', title: 'Technology', icon: 'hardware-chip-outline', route: 'Technology' },
  { id: '20', title: 'Astrology', icon: 'moon-outline', route: 'Astrology' },
  { id: '19', title: 'Political', icon: 'play-circle-outline', route: 'Political' },
  { id: '3', title: 'Lifestyle', icon: 'heart-outline', route: 'Lifestyle' },
  { id: '21', title: 'Education', icon: 'school-outline', route: 'Education' },
  { id: '1', title: 'Infographics', icon: 'analytics-outline', route: 'Infographics' },
  { id: '1', title: 'Science', icon: 'flask-outline', route: 'Science' },
  { id: '1', title: 'Markets', icon: 'trending-up-outline', route: 'Markets' },
  { id: '1', title: 'Games', icon: 'game-controller-outline', route: 'Games' },
  { id: '1', title: 'Humour', icon: 'happy-outline', route: 'Humour' },

];

const sectionstwo = [
  { title: 'ePaper', icon: 'newspaper-outline', route: 'Epaper' },
  { title: 'Bookmarkd', icon: 'bookmark-outline', route: 'Bookmarks' },
];

const sectionsthree = [
  { title: 'Fashion & Beauty Awards', route: 'Fashion' },
  { title: 'Major League Baseball', route: 'Baseball' },
  { title: 'Young Ink', route: 'Young' },
  { title: 'GN Awards', route: 'Awards' },
];


const CustomDrawerContent = ({ navigation }) => {

  const navigateTo = (route) => {
    navigation.navigate(route);
  };

  return (
    <View style={styles.container}>

      <DrawerContentScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Login Card */}
        <View style={styles.loginCard}>
          <TouchableOpacity
            style={styles.loginHeader}
            onPress={() => navigateTo('Login')}
          >
            <View style={styles.avatar}>
              <Ionicons name="person" size={42} color="#dc8b7b" />
            </View>
            <Text style={styles.loginHeading}>
              Sign in to save your reading
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signInButton}
            onPress={() => navigateTo('Login')}
          >
            <Text style={styles.signInText}>Sign In</Text>
            <Ionicons name="arrow-forward" size={23} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Sections 1 */}
        <View style={styles.sectionsCard}>
          <Text style={styles.sectionHeading}>Sections</Text>
          {sections.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => {
                navigation.navigate('Category', {
                  categoryId: item.id,
                  category: item.route,
                });
                navigation.closeDrawer();
              }}
            >
              <Ionicons name={item.icon} size={20} color="#222" />
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sections 2 */}
        <View style={styles.sectionsCardtwo}>
          <Text style={styles.sectionHeading}>Your Shortcuts</Text>
          {sectionstwo.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => {
                navigation.navigate('Shortcuts', {
                  category: item.route,
                });
                navigation.closeDrawer();
              }}
            >
              <Ionicons name={item.icon} size={25} color="#222" />
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sections 3 */}
        <View style={styles.sectionsCardthree}>
          <Text style={styles.sectionHeading}>Featured</Text>
          {sectionsthree.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => {
                navigation.navigate('Featured', {
                  category: item.route,
                });
                navigation.closeDrawer();
              }}
            >
              <Text style={styles.menuText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

      </DrawerContentScrollView>

      {/* Fixed Bottom Toolbar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.contactButton}
          onPress={() => navigateTo('Contact')}
        >
          <Text style={styles.contactText}>Talk to us</Text>
          <Ionicons name="mail-outline" size={23} color="#111" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.circleButton}
          onPress={() => navigateTo('Search')}
        >
          <Ionicons name="search-outline" size={25} color="#111" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.circleButton}
          onPress={() => navigateTo('Settings')}
        >
          <Ionicons name="settings-outline" size={25} color="#111" />
        </TouchableOpacity>
      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffebe2',
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 15,
  },

  loginCard: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 20,
    marginBottom: 18,
  },

  loginHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  avatar: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: '#ffe4d8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },

  loginHeading: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#111',
    lineHeight: 28,
  },

  signInButton: {
    height: 65,
    backgroundColor: '#171717',
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  signInText: {
    color: '#fff',
    fontSize: 21,
    fontWeight: 'bold',
  },

  sectionsCard: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 15,
  },

  sectionsCardtwo: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 15,
    marginTop: 12
  },

  sectionsCardthree: {
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 15,
    marginTop: 12
  },

  sectionHeading: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 15,
  },

  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 50,
  },

  menuText: {
    fontSize: 18,
    color: '#111',
    marginLeft: 17,
    fontWeight: '500',
  },

  bottomBar: {
    height: 100,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 2,
    marginBottom: 25,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },

  contactButton: {
    height: 52,
    paddingHorizontal: 17,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: '#eee',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  contactText: {
    fontSize: 17,
    color: '#111',
  },

  circleButton: {
    width: 52,
    height: 52,
    borderRadius: 35,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default CustomDrawerContent;
