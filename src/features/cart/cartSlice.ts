import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: 'cart slice',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
});

// Actions
// export const {} = cartSlice.actions;

// Reducer
export default cartSlice.reducer;
