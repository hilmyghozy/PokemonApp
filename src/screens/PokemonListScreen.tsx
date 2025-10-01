import { StackNavigationProp } from '@react-navigation/stack';
import React from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useGetPokemonListQuery } from '../api/pokemonApi';
import { RootStackParamList } from '../navigation/RootNavigator';
import PokemonListItem from './PokemonListItem';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'PokemonList'>;
};

export default function PokemonListScreen({ navigation }: Props) {
  const { data, error, isLoading } = useGetPokemonListQuery();

  if (isLoading) {
    return <ActivityIndicator style={styles.centered} size="large" />;
  }
  if (error) {
    return <Text style={styles.centered}>Failed to load Pokemon.</Text>;
  }

  return (
    <FlatList
      data={data?.results || []}
      keyExtractor={(item) => item.name}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.item}
          onPress={() => navigation.navigate('PokemonDetail', { name: item.name })}
        >
          <PokemonListItem name={item.name} />
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    paddingHorizontal: 16,
    paddingVertical:4,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
