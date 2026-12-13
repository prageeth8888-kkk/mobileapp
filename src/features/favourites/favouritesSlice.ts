import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CountrySummary } from '../countries/types';

// We keep the name, flag and region too, so the Favourites tab can show
// cards without calling the API again.
type FavouritesState = { items: CountrySummary[] };

const initialState: FavouritesState = { items: [] };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<CountrySummary>) {
      const exists = state.items.some((c) => c.code === action.payload.code);
      state.items = exists
        ? state.items.filter((c) => c.code !== action.payload.code)
        : [...state.items, action.payload];
    },
    setFavourites(state, action: PayloadAction<CountrySummary[]>) {
      state.items = action.payload;
    },
  },
});

export const { toggleFavourite, setFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;
