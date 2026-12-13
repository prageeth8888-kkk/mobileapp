# Passport

A small React Native app (Expo + TypeScript). Users log in, browse countries, open a country's details and save favourites.

## Setup

1. Install [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Get a free API key from [restcountries.com/sign-up](https://restcountries.com/sign-up). Copy `.env.example` to `.env.local` and paste your key:
   ```
   EXPO_PUBLIC_RESTCOUNTRIES_KEY=your-key-here
   ```
4. Start the app and scan the QR code with Expo Go (Android) or the Camera app (iPhone):
   ```bash
   npx expo start
   ```
5. Log in with the demo account **emilys / emilyspass**.

To try it in a browser instead, press `w` after `npx expo start` (or run `npx expo start --web`). The API blocks browser requests from localhost, so on web the dev server forwards country requests to the API (see `metro.config.js`). On web the token is kept in `localStorage`, because SecureStore only exists on phones. Web is for local testing only.

Other commands:

```bash
npm test        # run the Jest tests
npm run lint    # run ESLint
```

> The REST Countries v3.1 API has been shut down, so the app uses the new **v5** API, which needs a free key.
> DummyJSON does not really save new users, so an account made on the Register screen cannot log in. Use the demo account.

## Why RTK Query

- **Less code.** One `createApi` call gives me hooks like `useGetCountriesQuery` with `data`, `isLoading`, `error` and `refetch` already built in. I don't write `useEffect`, loading flags or error state by hand.
- **Caching.** The country list is downloaded once and cached. Going back to the list, or opening the same country again soon after, doesn't call the API again.
- **It fits Redux.** The favourites slice and the API live in the same store, so there is one place for all app state.

## How the infinite scroll works

The app downloads all the countries (about 250) when the Home screen opens, then shows them **20 at a time**:

1. The screen first shows the first 20 countries.
2. When you scroll near the bottom, `FlatList` calls `onEndReached`, which adds the next 20 with `addNextPage()` (in `src/features/countries/pagination.ts`).
3. `addNextPage()` checks each country's code against the ones already shown, so a country is **never added twice**, even if `onEndReached` fires several times.
4. A "Loading more..." footer shows while there are more countries to add.
5. Pull to refresh downloads the list again and goes back to the first 20.

## Screenshots

| Login | Home | Details | Favourites |
| ----- | ---- | ------- | ---------- |
| _add screenshot_ | _add screenshot_ | _add screenshot_ | _add screenshot_ |

## Key decisions

1. **The token goes in SecureStore, favourites in AsyncStorage.** The token is a secret, so it goes in the phone's encrypted Keychain/Keystore. Favourites are not secret, so plain AsyncStorage is fine.
2. **Details only receives the country code.** The screen fetches the rest itself, so it always shows fresh data and the navigation params stay small and typed.
3. **Paging happens on the phone, in a pure function.** The free API plan returns at most 100 countries per request, so the app loads everything once and pages through it locally. Keeping that logic in `addNextPage()` makes it easy to unit-test.

## Project structure

```
src/
  components/      Button, FormInput, StatusView (shared UI)
  features/
    auth/          Login, Register, logout, token storage
    countries/     API, list, details, pagination
    favourites/    favourites slice, storage, Favourites screen
  navigation/      auth stack, tabs, Home stack, route types
  store/           Redux store and typed hooks
  theme/           colours, spacing, font sizes
```
