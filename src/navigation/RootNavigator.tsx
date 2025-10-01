import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import PokemonDetailScreen from '../screens/PokemonDetailScreen';
import PokemonListScreen from '../screens/PokemonListScreen';

export type RootStackParamList = {
  PokemonList: undefined;
  PokemonDetail: { name: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="PokemonList" component={PokemonListScreen} options={{ title: 'Pokemon List' }} />
        <Stack.Screen
          name="PokemonDetail"
          component={PokemonDetailScreen}
          options={({ route }) => ({
            title: route.params.name.charAt(0).toUpperCase() + route.params.name.slice(1),
            headerBackTitle: ' Back',
            headerBackTitleVisible: true,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
