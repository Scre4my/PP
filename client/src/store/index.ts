import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./slices/productsSlice";
import categoriesReducer from "./slices/categoriesSlice";
import ordersReducer from "./slices/ordersSlice";
import storesReducer from "./slices/storesSlice";
import cartReducer from "./slices/cartSlice";
import authReducer from "./slices/authSlice";
import { loadState, saveState } from "./persistence";

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categories: categoriesReducer,
    orders: ordersReducer,
    stores: storesReducer,
    cart: cartReducer,
    auth: authReducer,
  },
  preloadedState: preloadedState as any,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

store.subscribe(() => {
  const state = store.getState();
  saveState({
    products: { items: state.products.items },
    categories: { items: state.categories.items },
    orders: { items: state.orders.items },
    stores: { items: state.stores.items },
    cart: { items: state.cart.items },
  });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
