import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: 'cart slice',
};

const userSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
});

// Actions
// export const {} = userSlice.actions;

// Reducer
export default userSlice.reducer;
