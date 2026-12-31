
import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

import {
  useNavigation,
  DrawerActions,
} from '@react-navigation/native';

const BackHeader = ({
  title,
  subtitle,
  onBack,

  navigation: navigationProp,

  showMenu = false,
  showBack = true,
  showNotifications = true,

  notificationsTotal = 50,
}) => {
  const defaultNavigation = useNavigation();

  const navigation = navigationProp || defaultNavigation;

  // Back Button
  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  // Drawer Menu
  const handleMenu = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  // Notifications
  const handleNotification = () => {
    navigation.navigate('Notifications');
  };

  return (
    <View style={styles.header}>

      {/* Left Button */}
      {showMenu ? (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleMenu}
          activeOpacity={0.7}
        >
          <Ionicons
            name="menu"
            size={25}
            color="#951313"
          />
        </TouchableOpacity>
      ) : showBack ? (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleBack}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#951313"
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.iconPlaceholder} />
      )}

      {/* Title */}
      <View style={styles.headerText}>
        <Text
          style={styles.title}
          numberOfLines={1}
        >
          {title}
        </Text>

        {subtitle ? (
          <Text
            style={styles.subtitle}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {/* Notification Button */}
      {showNotifications ? (
        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleNotification}
          activeOpacity={0.7}
        >
          <Ionicons
            name="notifications-outline"
            size={23}
            color="#951313"
          />

          {notificationsTotal > 0 && (
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>
                {notificationsTotal > 99
                  ? '99+'
                  : notificationsTotal}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      ) : (
        <View style={styles.iconPlaceholder} />
      )}

    </View>
  );
};

export default BackHeader;

const styles = StyleSheet.create({

  header: {
    minHeight: 100,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 35,
    backgroundColor: '#FFFFFF',
  },

  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconPlaceholder: {
    width: 42,
    height: 42,
  },

  headerText: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
    justifyContent: 'center',
    alignItems:'center'
  },

  title: {
    color: '#030000',
    fontSize: 19,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#F5DADA',
    fontSize: 12,
    marginTop: 3,
  },

  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: '#FF3333',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

});
