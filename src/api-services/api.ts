import Axios, {AxiosInstance, AxiosRequestConfig, AxiosResponse} from 'axios';
import Config from 'react-native-config';

export const API_URL = Config.API_URL;

interface Options {
  token?: string;
  refresh_token?: string;
  formDataContentType?: string;
  timeout?: number;
}

export default class API {
  static headers(options: Options): Record<string, string> {
    let requestHeaders: Record<string, string> = {};
    if (options.token) {
      requestHeaders['Authorization'] = `Bearer ${options.token}`;
    }
    if (options.refresh_token) {
      requestHeaders['Refresh-Token'] = options.refresh_token;
    }
    if (options.formDataContentType) {
      requestHeaders['Content-Type'] = options.formDataContentType;
    }
    return requestHeaders;
  }

  static client(options: Options, blob: boolean = false): AxiosInstance {
    const config: AxiosRequestConfig = {
      baseURL: API_URL,
      timeout: options.timeout || 30000,
      headers: API.headers(options),
      withCredentials: true,
      responseType: blob ? 'blob' : 'json',
    };

    return Axios.create(config);
  }

  static get(url: string, options: Options, blob: boolean = false): Promise<AxiosResponse<any>> {
    const apiClient = API.client(options, blob);
    return apiClient.get(url);
  }

  static post(
    url: string,
    params: any,
    options: Options,
    blob: boolean = false,
  ): Promise<AxiosResponse<any>> {
    const apiClient = API.client(options, blob);
    return apiClient.post(url, params);
  }

  static put(url: string, params: any, options: Options): Promise<AxiosResponse<any>> {
    const apiClient = API.client(options);
    return apiClient.put(url, params);
  }

  static delete(url: string, params: any, options: Options): Promise<AxiosResponse<any>> {
    const apiClient = API.client(options);
    return apiClient.delete(url, {data: params});
  }

  static patch(url: string, params: any, options: Options): Promise<AxiosResponse<any>> {
    const apiClient = API.client(options);
    return apiClient.patch(url, params);
  }
}
