import React from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import { useGetPokemonByNameQuery } from '../api/pokemonApi';

export default function PokemonListItem({ name }: { name: string }) {
  const { data, isLoading } = useGetPokemonByNameQuery(name);

  if (isLoading || !data) return (
    <View style={styles.item}><ActivityIndicator size="small" /></View>
  );

  return (
    <View style={styles.item}>
      <Image source={{ uri: data.sprites.front_default }} style={styles.image} />
      <Text style={styles.text}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { flexDirection: 'row', alignItems: 'center', padding: 0 },
  image: { width: 60, height: 60, marginRight: 12 },
  text: { fontSize: 16, textTransform: 'capitalize'  },
});
