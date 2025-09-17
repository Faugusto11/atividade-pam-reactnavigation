import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import movieData from '../data/movies.json';
import MovieCard from './MovieCard';

const FavoritesScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);

  const load = useCallback(async () => {
    try {
      const s = await AsyncStorage.getItem('favorites');
      if (s) {
        const ids = JSON.parse(s);
        const movies = movieData.filter(m => ids.includes(m.id));
        setFavorites(movies);
      } else setFavorites([]);
    } catch (e) { console.error(e); Alert.alert('Erro','Não foi possível carregar favoritos'); }
  }, []);

  useFocusEffect(
    useCallback(() => { load(); }, [load])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favoritos</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item)=>item.id}
        renderItem={({item}) => (
          <MovieCard movie={item} onPress={(m)=>navigation.navigate('MovieDetails',{movie:m})} isFavorite={true} onToggleFavorite={async (m)=>{
            try {
              const s = await AsyncStorage.getItem('favorites');
              let arr = s?JSON.parse(s):[];
              arr = arr.filter(id=>id!==m.id);
              await AsyncStorage.setItem('favorites', JSON.stringify(arr));
              load();
            } catch (e) { console.error(e); }
          }} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Você ainda não favoritou nenhum filme.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({ container:{flex:1,padding:16,backgroundColor:'#fff'}, title:{fontSize:22,fontWeight:'700',marginBottom:12}, empty:{textAlign:'center',marginTop:32,color:'#666'} });

export default FavoritesScreen;