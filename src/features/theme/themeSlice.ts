import { applyTheme } from '@/utils';
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Theme type
export type Theme = 'dark' | 'light' | 'system';

type ThemeState = {
  theme: Theme;
};

const initializeTheme = (): Theme => {
  const theme = (localStorage.getItem('theme') as Theme) || 'default';
  applyTheme(theme);
  return theme;
};

const initialState: ThemeState = {
  theme: initializeTheme(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
      applyTheme(action.payload);
      localStorage.setItem('theme', action.payload);
    },
  },
});

// Actions
export const { setTheme } = themeSlice.actions;

// Reducer
export default themeSlice.reducer;
