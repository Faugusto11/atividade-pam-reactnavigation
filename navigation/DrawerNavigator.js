import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import TabNavigator from './TabNavigator';
import GenresStack from './GenresStack';
import FavoritesStack from './FavoritesStack';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: true }}>
      <Drawer.Screen name="Home" component={TabNavigator} options={{ drawerIcon: ({color,size}) => <Ionicons name="home-outline" size={size} color={color} /> }} />
      <Drawer.Screen name="Gêneros" component={GenresStack} options={{ drawerIcon: ({color,size}) => <Ionicons name="film-outline" size={size} color={color} /> }} />
  <Drawer.Screen name="Favoritos" component={FavoritesStack} options={{ drawerIcon: ({color,size}) => <Ionicons name="heart-outline" size={size} color={color} /> }} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;