import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../components/HomeScreen';
import NewReleasesScreen from '../components/NewReleasesScreen';
import SearchScreen from '../components/SearchScreen';
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MovieDetailsScreen from '../components/MovieDetailsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const createStack = (Component, name) => {
  return () => (
    <Stack.Navigator>
      <Stack.Screen name={name} component={Component} options={{ headerShown: false }} />
      <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
};

const HomeStack = createStack(HomeScreen, 'HomeMain');
const ReleasesStack = createStack(NewReleasesScreen, 'ReleasesMain');
const SearchStack = createStack(SearchScreen, 'SearchMain');

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={({route})=>({
      tabBarIcon: ({color,size})=>{
        let icon = 'home-outline';
        if (route.name === 'Populares') icon = 'home-outline';
        if (route.name === 'Lançamentos') icon = 'star-outline';
        if (route.name === 'Pesquisar') icon = 'search-outline';
        return <Ionicons name={icon} size={size} color={color} />;
      }
    })}>
      <Tab.Screen name="Populares" component={HomeStack} options={{ headerShown:false }} />
      <Tab.Screen name="Lançamentos" component={ReleasesStack} options={{ headerShown:false }} />
      <Tab.Screen name="Pesquisar" component={SearchStack} options={{ headerShown:false }} />
    </Tab.Navigator>
  );
};

export default TabNavigator;