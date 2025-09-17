import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import movieData from '../data/movies.json';
import MovieCard from './MovieCard';

const GenreListScreen = ({ route, navigation }) => {
  const { genre } = route.params;
  const movies = movieData.filter(m => m.genero === genre);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filmes: {genre}</Text>
      <FlatList
        data={movies}
        keyExtractor={(item)=>item.id}
        renderItem={({item}) => (
          <MovieCard movie={item} onPress={(m) => navigation.navigate('MovieDetails', { movie: m })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum filme neste gênero.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({ container:{flex:1,padding:16,backgroundColor:'#fff'}, title:{fontSize:20,fontWeight:'700',marginBottom:12}, empty:{textAlign:'center',marginTop:20,color:'#666'} });

export default GenreListScreen;