import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Meal } from './favorites';

interface RecipesState {
  items: Meal[];
  loading: boolean;
  error: string | null;
  currentRecipe: Meal | null;
}

const initialState: RecipesState = {
  items: [],
  loading: false,
  error: null,
  currentRecipe: null,
};

const recipesSlice = createSlice({
  name: 'recipes',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setRecipes: (state, action: PayloadAction<Meal[]>) => {
      state.items = action.payload;
      state.error = null;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.items = [];
    },
    setCurrentRecipe: (state, action: PayloadAction<Meal | null>) => {
      state.currentRecipe = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setLoading,
  setRecipes,
  setError,
  setCurrentRecipe,
  clearError,
} = recipesSlice.actions;
export default recipesSlice.reducer;
