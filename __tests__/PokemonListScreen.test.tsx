import { render } from '@testing-library/react-native';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../src/store';

import PokemonListScreen from '../src/screens/PokemonListScreen';
// Mock navigation prop for StackNavigationProp
const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  setOptions: jest.fn(),
  addListener: jest.fn(),
  removeListener: jest.fn(),
  isFocused: jest.fn(),
  canGoBack: jest.fn(),
  getParent: jest.fn(),
  getState: jest.fn(),
  dispatch: jest.fn(),
  dangerouslyGetParent: jest.fn(),
  dangerouslyGetState: jest.fn(),
};

jest.mock('../src/api/pokemonApi', () => {
  const actual = jest.requireActual('../src/api/pokemonApi');
  return {
    ...actual,
    useGetPokemonListQuery: () => ({
      data: {
        results: [
          { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
          { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' },
        ],
      },
      isLoading: false,
      error: null,
    }),
  };
});

describe('PokemonListScreen', () => {
  it('renders a list of Pokemon', () => {
    const { getByText } = render(
      <Provider store={store}>
        <PokemonListScreen navigation={mockNavigation as any} />
      </Provider>
    );
    expect(getByText('bulbasaur')).toBeTruthy();
    expect(getByText('ivysaur')).toBeTruthy();
  });
});
