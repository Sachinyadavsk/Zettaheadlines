import React, { useState } from 'react';
import { View, Text, StyleSheet, StatusBar, ScrollView, Modal, TouchableOpacity } from 'react-native';
import BackHeader from '../components/BackHeader';
import Ionicons from '@react-native-vector-icons/ionicons';
import GridLists from '../components/gridLists';

const HomeScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#324977"
      />
      <View style={styles.groupmorecontainer}>
        <View style={styles.groupmore}>
          <View style={styles.groupcicle}>
            <Ionicons name='add-outline' color="#720a0a" size={21} />
            <Text style={styles.grouptext}>ZHL+</Text>
          </View>
          <View style={styles.groupcicle}>
            <Ionicons name='game-controller-outline' color="#720a0a" size={21} />
            <Text style={styles.grouptext}>Games</Text>
          </View>
          <View style={styles.groupcicle}>
            <Ionicons name='trending-up-outline' color="#720a0a" size={21} />
            <Text style={styles.grouptext}>Markets</Text>
          </View>
          <View style={styles.groupcicle}>
            <Ionicons name='play-circle-outline' color="#720a0a" size={21} />
            <Text style={styles.grouptext}>Shorts</Text>
          </View>
          <View style={styles.groupcicle}>
            <TouchableOpacity onPress={() => setModalVisible(true)}>
              <Ionicons name='grid-outline' color="#720a0a" size={21} />
              <Text style={styles.grouptext}>More</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>

      <View>
        <ScrollView showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <View>
            <GridLists />
          </View>
        </ScrollView>
      </View>

      {/* Popup Modal */}
      <Modal
        animationType="fade" // Options: 'none', 'slide', 'fade'
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)} // Handles Android hardware back button
      >
        <View style={styles.overlay}>
          {/* Popup Card */}
          <View style={styles.modalBox}>
            <View style={styles.modelrow}>
              <Text style={styles.title}>More on ZHL</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name='close-outline' color="#000000" size={25} />
              </TouchableOpacity>
            </View>

            <View style={styles.groupmorecontainer}>
              <View style={styles.groupmore}>
                <View style={styles.groupcicle}>
                  <Ionicons name='add-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>ZHL+</Text>
                </View>
                <View style={styles.groupcicle}>
                  <Ionicons name='game-controller-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>Games</Text>
                </View>
                <View style={styles.groupcicle}>
                  <Ionicons name='trending-up-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>Markets</Text>
                </View>
                <View style={styles.groupcicle}>
                  <Ionicons name='play-circle-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>Shorts</Text>
                </View>
                <View style={styles.groupcicle}>
                  <Ionicons name='cart-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>Shop</Text>
                </View>
              </View>

              <View style={styles.groupmore}>
                <View style={styles.groupcicle}>
                  <Ionicons name='fitness-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>Fitness</Text>
                </View>
                <View style={styles.groupcicle}>
                  <Ionicons name='nutrition-outline' color="#720a0a" size={21} />
                  <Text style={styles.grouptext}>Nutrition</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingBottom: 35,
  },
  groupmorecontainer: {
    backgroundColor: '#d3babaff',
  },
  groupmore: {
    flexDirection: 'row',
    paddingHorizontal: 38,
    paddingVertical: 12,
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#FFFFFF',
  },
  groupcicle: {
    height: 50,
    width: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    justifyContent: "center",
    alignItems: 'center',
  },
  grouptext: {
    fontSize: 13,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  // model
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(76, 73, 73, 0.14)', // Dims the background
    justifyContent: 'center',
    alignItems: 'center',
    top: '33%',
  },
  modelrow: {
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  modalBox: {
    width: '100%',
    bottom: 10,
    backgroundColor: '#d3babaff',
    borderRadius: 30,
    padding: 20,
    elevation: 5, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});

export default HomeScreen;