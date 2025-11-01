import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import WelcomeScreen from './screens/WelcomeScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import AddDocumentScreen from './screens/AddDocumentScreen';
import DocumentDetailsScreen from './screens/DocumentDetailsScreen';
import ReminderSettingsScreen from './screens/ReminderSettingsScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="AddDocument" component={AddDocumentScreen} />
        <Stack.Screen name="DocumentDetails" component={DocumentDetailsScreen} />
        <Stack.Screen name="ReminderSettings" component={ReminderSettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
