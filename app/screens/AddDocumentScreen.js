import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { extractText } from '../utils/ocr';

// Dummy screens for the tab navigator
const HomeScreen = () => <View style={styles.container}><Text style={styles.tabText}>Home Screen</Text></View>;
const SearchScreen = () => <View style={styles.container}><Text style={styles.tabText}>Search Screen</Text></View>;
const ProfileScreen = () => <View style={styles.container}><Text style={styles.tabText}>Profile Screen</Text></View>;

const Tab = createBottomTabNavigator();

const AddDocumentScreen = () => {
  const handleCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Sorry, we need camera permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      const text = await extractText(result.uri);
      console.log('Extracted text:', text);
    }
  };

  const handleGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission denied', 'Sorry, we need camera roll permissions to make this work!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      const text = await extractText(result.uri);
      console.log('Extracted text:', text);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ready to Scan</Text>
      <Text style={styles.subtitle}>Choose your preferred method to add a new document to your secure vault.</Text>
      <View style={styles.captureCircle}>
        <Icon name="document-text-outline" size={64} color="#FFFFFF" />
        <Text style={styles.captureText}>CAPTURE OR UPLOAD</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleCamera}>
        <Icon name="camera-outline" size={24} color="#FFFFFF" />
        .
        <Text style={styles.buttonText}>Use Camera</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={handleGallery}>
        <Icon name="image-outline" size={24} color="#FFFFFF" />
        <Text style={styles.buttonText}>Upload from Gallery</Text>
      </TouchableOpacity>
      <Text style={styles.secureText}>Your documents are securely encrypted.</Text>
    </View>
  );
};

const AddDocumentNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: '#121212', borderTopColor: '#121212' },
        tabBarActiveTintColor: '#6C63FF',
        tabBarInactiveTintColor: '#A9A9A9',
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="home-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Search" component={SearchScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="search-outline" color={color} size={size} /> }} />
      <Tab.Screen name="Add" component={AddDocumentScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="add-circle" color={color} size={size} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color, size }) => <Icon name="person-outline" color={color} size={size} /> }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#A9A9A9',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  captureCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#6C63FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  captureText: {
    color: '#FFFFFF',
    marginTop: 8,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C63FF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginBottom: 16,
    width: '80%',
  },
  buttonText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 16,
  },
  secureText: {
    color: '#A9A9A9',
    marginTop: 16,
  },
  tabText: {
    color: '#FFFFFF',
  },
});

export default AddDocumentNavigator;
