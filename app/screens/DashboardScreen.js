import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const DashboardScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Welcome back, Alex Doe</Text>
        <View style={styles.headerIcons}>
          <Icon name="search-outline" size={24} color="#FFFFFF" />
          <Icon name="notifications-outline" size={24} color="#FFFFFF" />
        </View>
      </View>
      <ScrollView>
        <View style={styles.cardContainer}>
          <View style={[styles.card, { backgroundColor: '#333333' }]}>
            <Icon name="time-outline" size={24} color="#FFFFFF" />
            <Text style={styles.cardTitle}>Recently Added</Text>
            <Text style={styles.cardSubtitle}>3 documents</Text>
          </View>
          <View style={[styles.card, { backgroundColor: '#FFC107' }]}>
            <Icon name="alert-circle-outline" size={24} color="#000000" />
            <Text style={[styles.cardTitle, { color: '#000000' }]}>Expiring Soon</Text>
            <Text style={[styles.cardSubtitle, { color: '#000000' }]}>1 document</Text>
          </View>
        </View>
        <TextInput
          style={styles.searchInput}
          placeholder="Search your documents..."
          placeholderTextColor="#A9A9A9"
        />
        <Text style={styles.sectionTitle}>Categories</Text>
        {/* Dummy Document List */}
        <View style={styles.documentItem}>
          <Icon name="document-text-outline" size={24} color="#FFFFFF" />
          <View style={styles.documentInfo}>
            <Text style={styles.documentTitle}>Passport</Text>
            <Text style={styles.documentSubtitle}>Expires: 25 Dec 2024</Text>
          </View>
          <Icon name="ellipsis-vertical" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.documentItem}>
          <Icon name="receipt-outline" size={24} color="#FFFFFF" />
          <View style={styles.documentInfo}>
            <Text style={styles.documentTitle}>Electricity Bill - May</Text>
            <Text style={styles.documentSubtitle}>Added: 15 May 2024</Text>
          </View>
          <Icon name="ellipsis-vertical" size={24} color="#FFFFFF" />
        </View>
      </ScrollView>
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
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
  },
  card: {
    width: '45%',
    padding: 16,
    borderRadius: 8,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  cardSubtitle: {
    color: '#A9A9A9',
    fontSize: 14,
  },
  searchInput: {
    backgroundColor: '#1E1E1E',
    color: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    margin: 16,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    margin: 16,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  documentInfo: {
    flex: 1,
    marginLeft: 16,
  },
  documentTitle: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  documentSubtitle: {
    color: '#A9A9A9',
    fontSize: 14,
  },
});

export default DashboardScreen;
