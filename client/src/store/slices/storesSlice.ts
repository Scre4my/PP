import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Store } from "@shared/schema";

interface StoresState {
  items: Store[];
  currentStore: Store | null;
  loading: boolean;
  error: string | null;
}

const initialState: StoresState = {
  items: [],
  currentStore: null,
  loading: false,
  error: null,
};

const storesSlice = createSlice({
  name: "stores",
  initialState,
  reducers: {
    setStores: (state, action: PayloadAction<Store[]>) => {
      state.items = action.payload;
      state.loading = false;
    },
    setCurrentStore: (state, action: PayloadAction<Store | null>) => {
      state.currentStore = action.payload;
    },
    updateStoreStatus: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const store = state.items.find((s) => s.id === action.payload.id);
      if (store) {
        store.status = action.payload.status;
      }
    },
    updateStoreStats: (state, action: PayloadAction<{ id: string; revenue?: string; ordersCount?: number; productsCount?: number }>) => {
      const store = state.items.find((s) => s.id === action.payload.id);
      if (store) {
        if (action.payload.revenue !== undefined) store.revenue = action.payload.revenue;
        if (action.payload.ordersCount !== undefined) store.ordersCount = action.payload.ordersCount;
        if (action.payload.productsCount !== undefined) store.productsCount = action.payload.productsCount;
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setStores,
  setCurrentStore,
  updateStoreStatus,
  updateStoreStats,
  setLoading,
  setError,
} = storesSlice.actions;

export default storesSlice.reducer;
