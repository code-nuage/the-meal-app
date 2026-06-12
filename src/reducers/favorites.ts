import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Meal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
  strInstructions?: string;
  strYoutube?: string;
  [key: string]: string | undefined;
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [] as Meal[],
  reducers: {
    addFavorite: (state, action: PayloadAction<Meal>) => {
      const exists = state.find(meal => meal.idMeal === action.payload.idMeal);
      if (!exists) {
        state.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      return state.filter(meal => meal.idMeal !== action.payload);
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;