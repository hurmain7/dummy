import {AuthApi} from '~src/api-services/auth-api';
import {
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
import {
  GetLoginResult,
  GetLoginUserResult,
  GetLogoutUserResult,
  GetSignupUserResult,
} from '~src/typescript/api-types';
const Auth = new AuthApi();

export const login = (email, password) => async dispatch => {
  try {
    dispatch({type: LOGIN_REQUEST});
    // const response: GetLoginResult = await Auth.login({email, password});
    // dispatch({type: LOGIN_SUCCESS, payload: response.data.message});
    dispatch({type: LOGIN_SUCCESS, payload: "login success"});
  } catch (error) {
    dispatch({type: LOGIN_FAIL, payload: error.response.data.message});
  }
};

export const loadUser = () => async dispatch => {
  try {
    dispatch({type: LOAD_USER_REQUEST});
    const response: GetLoginUserResult = await Auth.getAuthUserProfile();
    dispatch({type: LOAD_USER_SUCCESS, payload: response.data.user});
  } catch (error) {
    dispatch({type: LOAD_USER_FAIL, payload: error.response.data.message});
  }
};

export const logout = () => async dispatch => {
  try {
    dispatch({
      type: LOGOUT_REQUEST,
    });
    const response: GetLogoutUserResult = await Auth.logOut();

    dispatch({
      type: LOGOUT_SUCCESS,
      payload: response.data.message,
    });
  } catch (error) {
    dispatch({
      type: LOGOUT_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const register = formData => async dispatch => {
  try {
    dispatch({
      type: SIGNUP_REQUEST,
    });

    const response: GetSignupUserResult = await Auth.register(formData);

    dispatch({
      type: SIGNUP_SUCCESS,
      payload: response.data.message,
    });
  } catch (error) {
    dispatch({
      type: SIGNUP_FAIL,
      payload: error.response.data.message,
    });
  }
};
