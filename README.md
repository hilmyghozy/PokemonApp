
# PokemonApp

A React Native app that lists Pokemon from the PokeAPI, with persistent storage, detail view, and robust test coverage. Built using Redux Toolkit, RTK Query, and React Navigation.

## Features
- List Pokemon from a configurable API
- View details for each Pokemon
- Persistent storage of fetched data
- Navigation between list and detail screens
- Unit and integration tests (60%+ coverage)
- Configurable BASE API URL via `.env`

## Getting Started

### Prerequisites
- Node.js >= 16
- Yarn
- React Native CLI
- Xcode (for iOS) or Android Studio (for Android)

### Installation
1. Clone the repository:
	 ```sh
	 git clone https://github.com/hilmyghozy/PokemonApp
	 cd PokemonApp
	 ```
2. Install dependencies:
	 ```sh
	 yarn install
	 ```
3. Set the API base URL (optional):
	 Edit `.env`:
	 ```env
	 POKEMON_API_URL=https://pokeapi.co/api/v2/
	 ```

### Running the App
- Start Metro bundler:
	```sh
	yarn start
	```
- Run on Android:
	```sh
	yarn android
	```
- Run on iOS:
	```sh
	yarn ios
	```

### Testing
- Run all tests with coverage:
	```sh
	yarn test --coverage
	```
- Ensure coverage is at least 60% for acceptance.

## Project Structure
- `src/api/` — RTK Query API slice
- `src/store/` — Redux store setup
- `src/screens/` — List and detail screens
- `src/navigation/` — Navigation setup
- `src/types/` — TypeScript types

## Code Quality
- Clean, maintainable, and well-separated code
- Uses Redux Toolkit best practices
- All API URLs are configurable via `.env`

## Troubleshooting
- If you encounter issues with environment variables, ensure you have restarted Metro after editing `.env`.
- For iOS, run `cd ios && pod install` after installing dependencies.

---

For any issues, please contact the Tech Lead or open an issue in the repository.
