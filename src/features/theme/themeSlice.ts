import { createSlice } from '@reduxjs/toolkit';

// Theme type
export type Theme = 'dark' | 'light' | 'system';

const initialState = {
  name: 'theme slice',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {},
});

// Actions
// export const {} = themeSlice.actions;

// Reducer
export default themeSlice.reducer;
