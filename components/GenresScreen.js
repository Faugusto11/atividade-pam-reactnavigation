import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import movieData from '../data/movies.json';

const GenresScreen = ({ navigation }) => {
  const genres = [...new Set(movieData.map(m => m.genero))].sort();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gêneros</Text>
      <FlatList
        data={genres}
        keyExtractor={(item)=>item}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('GenreList', { genre: item })}>
            <Text style={styles.text}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({ container:{flex:1,padding:16,backgroundColor:'#fff'}, title:{fontSize:22,fontWeight:'700',marginBottom:12}, item:{padding:12,backgroundColor:'#f5f5f5',borderRadius:8,marginBottom:10}, text:{fontSize:16} });

export default GenresScreen;