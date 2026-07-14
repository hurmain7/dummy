import API from './api';
import * as Types from '~src/typescript/api-types';

export class ProductApi {
  async getAllProducts(keyword: string, category: string): Promise<Types.GetAllProductsResponse> {
    try {
      const response = await API.get(`/product/all?keyword=${keyword}&category=${category}`, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async getAdminProducts(): Promise<Types.GetAdminProductsResponse> {
    try {
      const response = await API.get('/product/admin', {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async getProductDetails(id: string): Promise<Types.GetProductDetailsResponse> {
    try {
      const response = await API.get(`/product/single/${id}`, {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async getCategories(): Promise<Types.GetAllCategoryResponse> {
    try {
      const response = await API.get('/product/categories', {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }
}
