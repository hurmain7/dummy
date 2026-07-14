import {createReducer} from '@reduxjs/toolkit';
import {
  ADD_CATEGORY_FAIL,
  ADD_CATEGORY_REQUEST,
  ADD_CATEGORY_SUCCESS,
  ADD_PRODUCT_FAIL,
  ADD_PRODUCT_REQUEST,
  ADD_PRODUCT_SUCCESS,
  CLEAR_AUTH_ERROR,
  CLEAR_AUTH_MESSAGE,
  DELETE_CATEGORY_FAIL,
  DELETE_CATEGORY_REQUEST,
  DELETE_CATEGORY_SUCCESS,
  DELETE_PRODUCT_FAIL,
  DELETE_PRODUCT_IMAGE_FAIL,
  DELETE_PRODUCT_IMAGE_REQUEST,
  DELETE_PRODUCT_IMAGE_SUCCESS,
  DELETE_PRODUCT_REQUEST,
  DELETE_PRODUCT_SUCCESS,
  FORGET_PASSWORD_FAIL,
  FORGET_PASSWORD_REQUEST,
  FORGET_PASSWORD_SUCCESS,
  PLACE_ORDER_FAIL,
  PLACE_ORDER_REQUEST,
  PLACE_ORDER_SUCCESS,
  PROCESS_ORDER_FAIL,
  PROCESS_ORDER_REQUEST,
  PROCESS_ORDER_SUCCESS,
  RESET_PASSWORD_FAIL,
  RESET_PASSWORD_REQUEST,
  RESET_PASSWORD_SUCCESS,
  UPDATE_PASSWORD_FAIL,
  UPDATE_PASSWORD_REQUEST,
  UPDATE_PASSWORD_SUCCESS,
  UPDATE_PIC_FAIL,
  UPDATE_PIC_REQUEST,
  UPDATE_PIC_SUCCESS,
  UPDATE_PRODUCT_FAIL,
  UPDATE_PRODUCT_IMAGE_FAIL,
  UPDATE_PRODUCT_IMAGE_REQUEST,
  UPDATE_PRODUCT_IMAGE_SUCCESS,
  UPDATE_PRODUCT_REQUEST,
  UPDATE_PRODUCT_SUCCESS,
  UPDATE_PROFILE_FAIL,
  UPDATE_PROFILE_REQUEST,
  UPDATE_PROFILE_SUCCESS,
} from '../action-types';

export const otherReducer = createReducer({}, builder => {
  builder
    .addCase(UPDATE_PASSWORD_REQUEST, state => {
      state.loading = true;
    })
    .addCase(UPDATE_PROFILE_REQUEST, state => {
      state.loading = true;
    })
    .addCase(UPDATE_PIC_REQUEST, state => {
      state.loading = true;
    })
    .addCase(PLACE_ORDER_REQUEST, state => {
      state.loading = true;
    })
    .addCase(PROCESS_ORDER_REQUEST, state => {
      state.loading = true;
    })
    .addCase(ADD_CATEGORY_REQUEST, state => {
      state.loading = true;
    })
    .addCase(DELETE_CATEGORY_REQUEST, state => {
      state.loading = true;
    })
    .addCase(ADD_PRODUCT_REQUEST, state => {
      state.loading = true;
    })
    .addCase(UPDATE_PRODUCT_REQUEST, state => {
      state.loading = true;
    })
    .addCase(UPDATE_PRODUCT_IMAGE_REQUEST, state => {
      state.loading = true;
    })
    .addCase(DELETE_PRODUCT_IMAGE_REQUEST, state => {
      state.loading = true;
    })
    .addCase(DELETE_PRODUCT_REQUEST, state => {
      state.loading = true;
    })
    .addCase(FORGET_PASSWORD_REQUEST, state => {
      state.loading = true;
    })
    .addCase(RESET_PASSWORD_REQUEST, state => {
      state.loading = true;
    })
    .addCase(UPDATE_PASSWORD_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(UPDATE_PROFILE_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(UPDATE_PIC_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(PLACE_ORDER_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(PROCESS_ORDER_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(ADD_CATEGORY_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(DELETE_CATEGORY_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(ADD_PRODUCT_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(UPDATE_PRODUCT_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(UPDATE_PRODUCT_IMAGE_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(DELETE_PRODUCT_IMAGE_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(DELETE_PRODUCT_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(FORGET_PASSWORD_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(RESET_PASSWORD_SUCCESS, (state, action) => {
      state.loading = false;
      state.message = action.payload;
    })
    .addCase(UPDATE_PASSWORD_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(UPDATE_PROFILE_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(UPDATE_PIC_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(PLACE_ORDER_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(PROCESS_ORDER_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(ADD_CATEGORY_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(DELETE_CATEGORY_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(ADD_PRODUCT_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(UPDATE_PRODUCT_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(UPDATE_PRODUCT_IMAGE_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(DELETE_PRODUCT_IMAGE_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(DELETE_PRODUCT_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(FORGET_PASSWORD_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    })
    .addCase(RESET_PASSWORD_FAIL, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

  builder.addCase(CLEAR_AUTH_ERROR, state => {
    state.error = null;
  });
  builder.addCase(CLEAR_AUTH_MESSAGE, state => {
    state.message = null;
  });
});
