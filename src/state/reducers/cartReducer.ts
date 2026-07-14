import {createReducer} from '@reduxjs/toolkit';
import {ADD_TO_CART, CLEAR_CART, REMOVE_FROM_CART} from '../action-types';

export const cartReducer = createReducer(
  {
    cartItems: [],
  },
  builder => {
    builder
      .addCase(ADD_TO_CART, (state, action) => {
        const item = action.payload;
        const isExist = state.cartItems.find(i => i.product === item.product);
        if (isExist) {
          state.cartItems = state.cartItems.filter(i => (i.product === isExist.product ? item : i));

          for (let i = 0; i < state.cartItems.length; i++) {
            if (state.cartItems[i].product === isExist.product) state.cartItems[i] = item;
          }
        } else state.cartItems.push(item);
      })
      .addCase(REMOVE_FROM_CART, (state, action) => {
        const id = action.payload;
        state.cartItems = state.cartItems.filter(i => i.product !== id);
      })
      .addCase(CLEAR_CART, state => {
        state.cartItems = [];
      });
  },
);
