import { RouteProp } from '@react-navigation/native';
import React from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useGetPokemonByNameQuery } from '../api/pokemonApi';
import { RootStackParamList } from '../navigation/RootNavigator';

type Props = {
  route: RouteProp<RootStackParamList, 'PokemonDetail'>;
};

export default function PokemonDetailScreen({ route }: Props) {
  const { name } = route.params;
  const { data, error, isLoading } = useGetPokemonByNameQuery(name);

  if (isLoading) {
    return <ActivityIndicator style={styles.centered} size="large" />;
  }
  if (error || !data) {
    return <Text style={styles.centered}>Failed to load details.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
        <Image source={{ uri: data.sprites.front_default }} style={styles.image} />
        <View style={styles.row}><Text style={styles.label}>ID:</Text><Text style={styles.value}>{data.id}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Height:</Text><Text style={styles.value}>{data.height}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Weight:</Text><Text style={styles.value}>{data.weight}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Types:</Text><Text style={styles.value}>{data.types.map((t: { type: { name: string } }) => t.type.name).join(', ')}</Text></View>
        <View style={styles.row}><Text style={styles.label}>Abilities:</Text><Text style={styles.value}>{data.abilities.map((a: { ability: { name: string } }) => a.ability.name).join(', ')}</Text></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  image: {
    width: 160,
    height: 160,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingVertical: 16,
  },
  label: {
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'left',
  },
  value: {
    flex: 1,
    textAlign: 'right',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
