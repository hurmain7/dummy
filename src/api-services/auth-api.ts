import * as Types from '~src/typescript/api-types';
import API from './api';

export class AuthApi {
  async login(params: Types.LoginParams): Promise<Types.GetLoginResult> {
    try {
      const response = await API.post('/user/login', params, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async getAuthUserProfile(): Promise<Types.GetLoginUserResult> {
    try {
      // const response = await axios.get("http://192.168.1.4:6000/api/v1/user/me",{withCredentials: true})

      const response = await API.get('/user/me', {});
      //
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async logOut(): Promise<Types.GetLogoutUserResult> {
    try {
      const response = await API.get('/user/logout', {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async register(params: Types.SignupUserParams): Promise<Types.GetSignupUserResult> {
    try {
      const response = await API.post('/user/new', params, {
        formDataContentType: 'multipart/form-data',
      });
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }
}
