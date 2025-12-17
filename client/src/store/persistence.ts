const STORAGE_KEY = 'markethub_state';

interface PersistedState {
  products: { items: unknown[] };
  categories: { items: unknown[] };
  orders: { items: unknown[] };
  stores: { items: unknown[] };
  cart: { items: unknown[] };
}

export function loadState(): Partial<PersistedState> | undefined {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.warn('Failed to load state from localStorage:', err);
    return undefined;
  }
}

export function saveState(state: PersistedState): void {
  try {
    const serializedState = JSON.stringify({
      products: { items: state.products.items },
      categories: { items: state.categories.items },
      orders: { items: state.orders.items },
      stores: { items: state.stores.items },
      cart: { items: state.cart.items },
    });
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
    console.warn('Failed to save state to localStorage:', err);
  }
}

export function clearPersistedState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.warn('Failed to clear persisted state:', err);
  }
}
