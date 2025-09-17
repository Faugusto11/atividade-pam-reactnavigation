import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import movieData from '../data/movies.json';
import MovieCard from './MovieCard';

const HomeScreen = ({ navigation }) => {
  const sorted = [...movieData].sort((a,b) => b.popularidade - a.popularidade);

  const goToDetails = (movie) => {
    navigation.navigate('MovieDetails', { movie });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Populares</Text>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          <MovieCard movie={item} onPress={goToDetails} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex:1, padding:16 },
  title: { fontSize:22, fontWeight:'700', marginBottom:12 }
});

export default HomeScreen;