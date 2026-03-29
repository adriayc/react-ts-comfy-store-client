import { createSlice } from '@reduxjs/toolkit';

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
