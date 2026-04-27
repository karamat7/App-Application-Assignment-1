import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './screens/HomeScreen';
import ExerciseDetailScreen from './screens/ExerciseDetailScreen';
import AddExerciseScreen from './screens/AddExerciseScreen';
import CompletedScreen from './screens/CompletedScreen';
import QuotesScreen from './screens/QuotesScreen';

import { CompletedProvider } from './context/CompletedContext';
import CategoriesScreen from './screens/CategoriesScreen';
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack for Exercises (Home + Details + Add)
function ExerciseStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Exercise List" component={HomeScreen} />
      <Stack.Screen name="Details" component={ExerciseDetailScreen} />
      <Stack.Screen name="Add Exercise" component={AddExerciseScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <CompletedProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Exercises" component={ExerciseStack} />
          <Tab.Screen name="Categories" component={CategoriesScreen} />
          <Tab.Screen name="Completed" component={CompletedScreen} />
          <Tab.Screen name="Quotes" component={QuotesScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </CompletedProvider>
  );
}
