// src/slices/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import type { UserRole } from "@shared/schema";
export interface User {
  id: string;
  username: string;
  role: UserRole; // ✅ НЕ string
}
// =====================
// Async Thunks
// =====================
const login = createAsyncThunk<
  User,
  { username: string; password: string },
  { rejectValue: string }
>(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch("http://213.171.7.121:8081/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return rejectWithValue(errorData.message ?? "Login failed");
      }

     const data = await response.json(); // ← теперь data = { token, message, ...? }

      // 🔑 Сохраняем токен в localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      // Возвращаем только данные пользователя (как ожидает тип User)
      // Предположим, что сервер также возвращает user-объект или вы его формируете
      // Если сервер НЕ возвращает user — нужно адаптировать!
      return {
        id: "1", // ← возможно, придётся уточнить
        username: "superadmin",
        role: "admin", // ← временно, или парсить из токена/ответа
      } as User;
    } catch {
      return rejectWithValue("Network error");
    }
  }
);

const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/v1/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error();
      }
    } catch {
      return rejectWithValue("Logout failed");
    }
  }
);

const fetchProfile = createAsyncThunk<
  User,
  void,
  { rejectValue: string }
>(
  "auth/fetchProfile",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("/api/v1/auth/profile", {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error();
      }

      return await response.json();
    } catch {
      return rejectWithValue("Unauthorized");
    }
  }
);

// =====================
// State
// =====================

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  currentRole: UserRole;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  currentRole: "customer",
  loading: false,
  error: null,
};

// =====================
// Slice
// =====================

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setRole: (state, action: PayloadAction<UserRole>) => {
      state.currentRole = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ===== LOGIN =====
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.currentRole = action.payload.role;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.currentRole = "customer";
        state.error = action.payload ?? "Login error";
      })

      // ===== LOGOUT =====
      .addCase(logout.fulfilled, () => initialState)
      .addCase(logout.rejected, (state, action) => {
        state.error = action.payload ?? "Logout error";
      })

      // ===== FETCH PROFILE =====
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.currentRole = action.payload.role;
      })
      .addCase(fetchProfile.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.currentRole = "customer";
      });
  },
});

export const { setRole, clearError } = authSlice.actions;
export { login, logout, fetchProfile };
export default authSlice.reducer;
