import { render } from '@testing-library/react-native';
import React from 'react';
import { Provider } from 'react-redux';
import PokemonDetailScreen from '../src/screens/PokemonDetailScreen';
import { store } from '../src/store';

jest.mock('../src/api/pokemonApi', () => {
  const actual = jest.requireActual('../src/api/pokemonApi');
  return {
    ...actual,
    useGetPokemonByNameQuery: () => ({
      data: {
        id: 1,
        name: 'bulbasaur',
        sprites: { front_default: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png' },
        types: [
          { slot: 1, type: { name: 'grass', url: '' } },
          { slot: 2, type: { name: 'poison', url: '' } },
        ],
        height: 7,
        weight: 69,
        abilities: [
          { ability: { name: 'overgrow', url: '' }, is_hidden: false, slot: 1 },
        ],
      },
      isLoading: false,
      error: null,
    }),
  };
});

describe('PokemonDetailScreen', () => {
  it('renders Pokemon details', () => {
    const route = { params: { name: 'bulbasaur' } } as any;
    const { getByText } = render(
      <Provider store={store}>
        <PokemonDetailScreen route={route} />
      </Provider>
    );
    expect(getByText('bulbasaur')).toBeTruthy();
    expect(getByText('ID: 1')).toBeTruthy();
    expect(getByText('Height: 7')).toBeTruthy();
    expect(getByText('Weight: 69')).toBeTruthy();
    expect(getByText('Types: grass, poison')).toBeTruthy();
    expect(getByText('Abilities: overgrow')).toBeTruthy();
  });
});
