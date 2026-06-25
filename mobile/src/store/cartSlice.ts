import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  restaurantId: string | null;
  totalAmount: number;
}

const initialState: CartState = {
  items: [],
  restaurantId: null,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ item: CartItem; restaurantId: string }>) => {
      const { item, restaurantId } = action.payload;
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        state.items = [];
      }
      state.restaurantId = restaurantId;
      const match = state.items.find(i => i.id === item.id);
      if (match) {
        match.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
      state.totalAmount = state.items.reduce((acc, i) => acc + (i.price * i.quantity), 0);
    },
    clearCart: () => initialState
  }
});

export const { addToCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;