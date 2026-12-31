
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';


// Custom Drawer
import CustomDrawerContent from './CustomDrawerContent';

// Main Screens
import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import SavedScreen from '../screens/SavedScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

// Authentication Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// Other Screens

import ArticleDetailsScreen from '../screens/ArticleDetailsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import BackHeader from '../components/BackHeader';
import CategoryScreen from '../screens/categories/CategoryScreen';
import ShortcutsScreen from '../screens/ShortcutsScreen';
import FeaturedScreen from '../screens/FeaturedScreen';
import ArticleScreen from '../screens/ArticleScreen';

// Create Navigators
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// BOTTOM TAB NAVIGATION

const BottomTabNavigation = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route, navigation }) => ({
        headerShown: true,

        header: () => (
          <BackHeader
            navigation={navigation.getParent() || navigation}
            title={route.name === 'Home' ? 'ZETTA HEADLINES' : route.name}
            showMenu={true}
            showBack={false}
            showNotifications={true}
          />
        ),

        tabBarActiveTintColor: '#bf1b1b',
        tabBarInactiveTintColor: '#080b0f',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },

        tabBarStyle: {
          height: 58 + insets.bottom,
          paddingTop: 7,
          paddingBottom: Math.max(insets.bottom, 8),
          backgroundColor: '#FFFFFF',
          borderTopWidth: StyleSheet.hairlineWidth,
          borderTopColor: '#FFFFFF',
          elevation: Platform.OS === 'android' ? 8 : 0,
        },

        tabBarIconStyle: {
          paddingVertical: 2,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          title: 'Saved',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bookmark-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// DRAWER NAVIGATION

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      initialRouteName="ZETTA HEADLINES"
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}

      screenOptions={{
        headerShown: true,
        drawerType: 'front',
        drawerStyle: {
          width: '78%',
          backgroundColor: '#FFFFFF',
        },
        overlayColor: 'rgba(0,0,0,0.6)',
        swipeEnabled: true,
      }}
    >
      <Drawer.Screen
        name="ZETTA HEADLINES"
        component={BottomTabNavigation}
        options={{
          headerShown: false,
        }}
      />

      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          header: ({ navigation }) => (
            <BackHeader
              navigation={navigation}
              title="Settings"
              showMenu={true}
              showBack={false}
            />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

// ROOT STACK NAVIGATION

const AppNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="Main"
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Main App */}
      <Stack.Screen name="Main" component={DrawerNavigation} />
      {/* Authentication */}
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      {/* News Details */}
      <Stack.Screen name="ArticleDetails" component={ArticleDetailsScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Shortcuts" component={ShortcutsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Featured" component={FeaturedScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Article" component={ArticleScreen} options={{ headerShown: false }} />


    </Stack.Navigator>
  );
};

export default AppNavigation;
