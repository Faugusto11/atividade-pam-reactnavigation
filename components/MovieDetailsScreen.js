import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const MovieDetailsScreen = ({ route, navigation }) => {
  const { movie } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  const loadStatus = useCallback(async () => {
    try {
      const s = await AsyncStorage.getItem('favorites');
      if (s) {
        const arr = JSON.parse(s);
        setIsFavorite(arr.includes(movie.id));
      } else setIsFavorite(false);
    } catch (e) {
      console.error(e);
    }
  }, [movie.id]);

  useFocusEffect(
    useCallback(() => { loadStatus(); }, [loadStatus])
  );

  const toggleFavorite = async () => {
    try {
      const s = await AsyncStorage.getItem('favorites');
      let arr = s ? JSON.parse(s) : [];
      if (arr.includes(movie.id)) arr = arr.filter(id => id !== movie.id);
      else arr.push(movie.id);
      await AsyncStorage.setItem('favorites', JSON.stringify(arr));
      setIsFavorite(arr.includes(movie.id));
    } catch (e) { Alert.alert('Erro','Não foi possível alterar favorito'); console.error(e); }
  };

  return (
    <ScrollView style={styles.container}>
      {movie.url_capa ? <Image source={{ uri: movie.url_capa }} style={styles.image} /> : null}
      <View style={styles.header}>
        <Text style={styles.title}>{movie.titulo}</Text>
        <TouchableOpacity onPress={toggleFavorite} style={styles.favorite}>
          <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={26} color={isFavorite ? '#e11' : '#666'} />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>Gênero</Text>
        <Text style={styles.value}>{movie.genero}</Text>

        <Text style={styles.label}>Ano</Text>
        <Text style={styles.value}>{movie.ano_lancamento}</Text>

        <Text style={styles.label}>Popularidade</Text>
        <Text style={styles.value}>{movie.popularidade}</Text>

        <Text style={styles.label}>Sinopse</Text>
        <Text style={styles.value}>{movie.sinopse}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#fff'},
  image:{width:'100%',height:220,backgroundColor:'#ddd'},
  header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',padding:12},
  title:{fontSize:20,fontWeight:'700',flex:1,marginRight:8},
  favorite:{padding:6},
  content:{padding:12},
  label:{fontWeight:'600',color:'#666',marginTop:12},
  value:{fontSize:16,marginTop:6,lineHeight:22}
});

export default MovieDetailsScreen;