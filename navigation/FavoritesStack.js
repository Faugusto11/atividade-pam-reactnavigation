import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FavoritesScreen from '../components/FavoritesScreen';
import MovieDetailsScreen from '../components/MovieDetailsScreen';

const Stack = createNativeStackNavigator();

const FavoritesStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="FavoritesMain" component={FavoritesScreen} options={{ title: 'Meus Favoritos' }} />
    <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: 'Detalhes' }} />
  </Stack.Navigator>
);

export default FavoritesStack;
