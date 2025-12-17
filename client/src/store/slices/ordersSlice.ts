import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Order, OrderItem } from "@shared/schema";

interface OrderWithItems extends Order {
  items: OrderItem[];
}

interface OrdersState {
  items: OrderWithItems[];
  loading: boolean;
  error: string | null;
  statusFilter: string | null;
}

const initialState: OrdersState = {
  items: [],
  loading: false,
  error: null,
  statusFilter: null,
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setOrders: (state, action: PayloadAction<OrderWithItems[]>) => {
      state.items = action.payload;
      state.loading = false;
    },
    addOrder: (state, action: PayloadAction<OrderWithItems>) => {
      state.items.unshift(action.payload);
    },
    updateOrderStatus: (state, action: PayloadAction<{ id: string; status: string }>) => {
      const order = state.items.find((o) => o.id === action.payload.id);
      if (order) {
        order.status = action.payload.status;
      }
    },
    setStatusFilter: (state, action: PayloadAction<string | null>) => {
      state.statusFilter = action.payload;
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
  setOrders,
  addOrder,
  updateOrderStatus,
  setStatusFilter,
  setLoading,
  setError,
} = ordersSlice.actions;

export default ordersSlice.reducer;
