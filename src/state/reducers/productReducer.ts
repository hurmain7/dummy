import {createReducer} from '@reduxjs/toolkit';
import {
  CLEAR_AUTH_ERROR,
  CLEAR_AUTH_MESSAGE,
  GET_ADMIN_PRODUCT_FAIL,
  GET_ADMIN_PRODUCT_REQUEST,
  GET_ADMIN_PRODUCT_SUCCESS,
  GET_ALL_PRODUCTS_FAIL,
  GET_ALL_PRODUCTS_REQUEST,
  GET_ALL_PRODUCTS_SUCCESS,
  GET_PRODUCT_DETAILS_FAIL,
  GET_PRODUCT_DETAILS_REQUEST,
  GET_PRODUCT_DETAILS_SUCCESS,
} from '../action-types';

export const productReducer = createReducer(
  {
    products: [],
    product: {},
  },
  builder => {
    builder
      .addCase(GET_ALL_PRODUCTS_REQUEST, state => {
        state.loading = true;
      })
      .addCase(GET_ADMIN_PRODUCT_REQUEST, state => {
        state.loading = true;
      })
      .addCase(GET_PRODUCT_DETAILS_REQUEST, state => {
        state.loading = true;
      })
      .addCase(GET_ALL_PRODUCTS_SUCCESS, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(GET_ADMIN_PRODUCT_SUCCESS, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
        state.inStock = action.payload.inStock;
        state.outOfStock = action.payload.outOfStock;
      })
      .addCase(GET_PRODUCT_DETAILS_SUCCESS, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })

      .addCase(GET_ALL_PRODUCTS_FAIL, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GET_ADMIN_PRODUCT_FAIL, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(GET_PRODUCT_DETAILS_FAIL, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder.addCase(CLEAR_AUTH_ERROR, state => {
      state.error = null;
    });
    builder.addCase(CLEAR_AUTH_MESSAGE, state => {
      state.message = null;
    });
  },
);
