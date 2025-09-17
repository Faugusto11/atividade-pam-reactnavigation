import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import movieData from '../data/movies.json';
import MovieCard from './MovieCard';

const NewReleasesScreen = ({ navigation }) => {
  const currentYear = new Date().getFullYear();
  const lastTwoYears = currentYear - 2;

  // Primeiro, filtra os filmes que são do ano atual ou do ano passado
  const recentMovies = movieData.filter(movie => {
    const movieYear = parseInt(movie.ano_lancamento);
    return movieYear >= lastTwoYears;
  });

  // Depois, ordena a lista filtrada por ano de lançamento
  const sorted = [...recentMovies].sort((a, b) => parseInt(b.ano_lancamento) - parseInt(a.ano_lancamento));

  const goToDetails = (movie) => navigation.navigate('MovieDetails', { movie });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lançamentos</Text>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={() => goToDetails(item)} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12
  }
});

export default NewReleasesScreen;