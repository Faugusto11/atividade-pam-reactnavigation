import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MovieCard = ({ movie, onPress, isFavorite, onToggleFavorite }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress && onPress(movie)}>
      {movie.url_capa ? (
        <Image source={{ uri: movie.url_capa }} style={styles.image} />
      ) : null}
      <View style={styles.info}>
        <Text style={styles.title}>{movie.titulo}</Text>
        <Text style={styles.meta}>{movie.genero} • {movie.ano_lancamento}</Text>
      </View>
      {onToggleFavorite && (
        <TouchableOpacity style={styles.favorite} onPress={() => onToggleFavorite(movie)}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color={isFavorite ? '#e11' : '#666'} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 10,
  },
  image: {
    width: 60,
    height: 90,
    borderRadius: 4,
    marginRight: 12,
    backgroundColor: '#ddd',
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    color: '#666',
    marginTop: 4,
  },
  favorite: {
    padding: 6,
  },
});

export default MovieCard;