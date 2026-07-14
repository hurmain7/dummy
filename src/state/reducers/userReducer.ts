import {createReducer} from '@reduxjs/toolkit';
import {
  CLEAR_AUTH_ERROR,
  CLEAR_AUTH_MESSAGE,
  LOAD_USER_FAIL,
  LOAD_USER_REQUEST,
  LOAD_USER_SUCCESS,
  LOGIN_FAIL,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT_FAIL,
  LOGOUT_REQUEST,
  LOGOUT_SUCCESS,
  SIGNUP_FAIL,
  SIGNUP_REQUEST,
  SIGNUP_SUCCESS,
} from '../action-types';

type State = {
  loading: boolean;
  isAuthenticated: boolean;
  error: null;
  message: string;
  user: null;
};

const initialState: State = {
  loading: false,
  isAuthenticated: false,
  error: null,
  message: '',
  user: null,
};

export const userReducer = createReducer({}, builder => {
  builder
    .addCase(LOGIN_REQUEST, (state = initialState, action) => {
      state.loading = true;
    })
    .addCase(LOAD_USER_REQUEST, state => {
      state.loading = true;
    })
    .addCase(LOGOUT_REQUEST, state => {
      state.loading = true;
    })
    .addCase(SIGNUP_REQUEST, state => {
      state.loading = true;
    });
  builder
    .addCase(LOGIN_SUCCESS, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.message = action.payload;
    })
    .addCase(LOAD_USER_SUCCESS, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
    })
    .addCase(LOGOUT_SUCCESS, (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.message = action.payload;
      state.user = null;
    })
    .addCase(SIGNUP_SUCCESS, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.message = action.payload;
    });
  builder
    .addCase(LOGIN_FAIL, (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
    })
    .addCase(LOAD_USER_FAIL, (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
    })
    .addCase(LOGOUT_FAIL, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.error = action.payload;
    })
    .addCase(SIGNUP_FAIL, (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
    });
  builder.addCase(CLEAR_AUTH_ERROR, (state, action) => {
    state.error = null;
  });
  builder.addCase(CLEAR_AUTH_MESSAGE, (state, action) => {
    state.message = '';
  });
});
