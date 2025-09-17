import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GenresScreen from '../components/GenresScreen';
import GenreListScreen from '../components/GenreListScreen';
import MovieDetailsScreen from '../components/MovieDetailsScreen';

const Stack = createNativeStackNavigator();

const GenresStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="GenresMain" component={GenresScreen} options={{ title: 'Lista de gêneros' }} />
    <Stack.Screen name="GenreList" component={GenreListScreen} options={({route})=>({ title: `Filmes - ${route.params.genre}` })} />
    <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: 'Detalhes' }} />
  </Stack.Navigator>
);

export default GenresStack;