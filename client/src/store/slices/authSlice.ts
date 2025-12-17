import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { User, UserRole } from "@shared/schema";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  currentRole: UserRole;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  currentRole: "customer",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.currentRole = action.payload.role as UserRole;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.currentRole = "customer";
    },
    setRole: (state, action: PayloadAction<UserRole>) => {
      state.currentRole = action.payload;
    },
  },
});

export const { login, logout, setRole } = authSlice.actions;

export default authSlice.reducer;
