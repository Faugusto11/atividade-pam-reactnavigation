import React, { useState } from 'react';
import { View, TextInput, FlatList, Text, StyleSheet } from 'react-native';
import movieData from '../data/movies.json';
import MovieCard from './MovieCard';

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');

  const filtered = movieData.filter(m => m.titulo.toLowerCase().includes(query.toLowerCase()));

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Pesquisar filmes..."
        style={styles.input}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item)=>item.id}
        renderItem={({item}) => (
          <MovieCard movie={item} onPress={(m)=>navigation.navigate('MovieDetails',{movie:m})} />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({ container:{flex:1,padding:16}, input:{height:40,borderWidth:1,borderColor:'#ddd',borderRadius:8,paddingHorizontal:12,marginBottom:12} });

export default SearchScreen;