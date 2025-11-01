import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { scheduleReminder } from '../utils/reminders';
import { saveDocument, getDocument } from '../utils/storage';

const DocumentDetailsScreen = ({ route, navigation }) => {
  // const { document } = route.params; // In the future, we'll pass the document object here

  // Dummy data for now
  const document = {
    title: 'Passport',
    category: 'ID',
    addedDate: '15 May 2024',
    expiryDate: '25 Dec 2024',
    image: require('../assets/images/screen.png'), // Placeholder image
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{document.title}</Text>
        <Icon name="ellipsis-vertical" size={24} color="#FFFFFF" />
      </View>
      <Image source={document.image} style={styles.image} />
      <View style={styles.detailsContainer}>
        <Text style={styles.detailLabel}>Category</Text>
        <Text style={styles.detailValue}>{document.category}</Text>
        <Text style={styles.detailLabel}>Added Date</Text>
        <Text style={styles.detailValue}>{document.addedDate}</Text>
        <Text style={styles.detailLabel}>Expiry Date</Text>
        <Text style={styles.detailValue}>{document.expiryDate}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button}>
          <Icon name="create-outline" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#FF3B30' }]}>
          <Icon name="trash-outline" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Delete</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => scheduleReminder(document)}>
          <Icon name="notifications-outline" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Set Reminder</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => saveDocument({ ...document, id: 1 })}>
          <Icon name="save-outline" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Save Document</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => getDocument(1).then(doc => console.log(doc))}>
          <Icon name="download-outline" size={24} color="#FFFFFF" />
          <Text style={styles.buttonText}>Get Document</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  detailsContainer: {
    padding: 16,
  },
  detailLabel: {
    color: '#A9A9A9',
    fontSize: 14,
    marginBottom: 4,
  },
  detailValue: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6C63FF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default DocumentDetailsScreen;
