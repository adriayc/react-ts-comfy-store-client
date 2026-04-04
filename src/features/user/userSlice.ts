import { toast } from 'sonner';
// RTK
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type User = {
  username: string;
  jwt: string;
};

type UserState = {
  user: User | null;
};

const getUserFromLocalState = (): User | null => {
  const user = localStorage.getItem('user');
  if (!user) return null;
  return JSON.parse(user);
};

const initialState: UserState = {
  user: getUserFromLocalState(),
};

const userSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    loginUser: (state, action: PayloadAction<User>) => {
      const user = action.payload;
      state.user = user;
      localStorage.setItem('user', JSON.stringify(user)); // Set 'user' to LS
      if (user.username === 'demo user') {
        toast('Welcome Guest User');
        return;
      }
      toast('Login successful');
    },
    logoutUser: (state) => {
      state.user = null;
      localStorage.removeItem('user'); // Remove 'user' to LS
    },
  },
});

// Actions
export const { loginUser, logoutUser } = userSlice.actions;

// Reducer
export default userSlice.reducer;
