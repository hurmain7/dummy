import * as Types from '~src/typescript/api-types';
import API from './api';

export class OtherApi {
  async updateAuthUserPic(params): Promise<Types.GetPicUpdateResult> {
    try {
      const response = await API.put('/user/updatepic', params, {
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

  async updateAuthUserPassword(
    params: Types.UpdatePasswordParams,
  ): Promise<Types.GetPasswordUpdateResult> {
    try {
      const response = await API.put('/user/changepassword', params, {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async updateAuthUserProfile(
    params: Types.UpdateProfileParams,
  ): Promise<Types.GetProfileUpdateResult> {
    try {
      const response = await API.put('/user/updateprofile', params, {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async placeOrder(params: Types.OrderItemParams): Promise<Types.GetPicUpdateResult> {
    try {
      const response = await API.post('/order/new', params, {});
      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async payOrder(params: Types.PayOrderParams): Promise<Types.GetPayOrderResponse> {
    try {
      const response = await API.post('/order/payment', params, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async getOrders(isAdmin: boolean): Promise<Types.GetOrdersResponse> {
    try {
      const response = await API.get(`/order/${isAdmin ? 'admin' : 'my'}`, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async processOrder(orderId: string): Promise<Types.GetProcessOrderResponse> {
    try {
      const response = await API.put(`/order/single/${orderId}`, {}, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async addCategory(category: string): Promise<Types.GetAddCategoryResponse> {
    try {
      const response = await API.post(`/product/category`, {category}, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async deleteCategory(id: string): Promise<Types.GetDeleteCategoryResponse> {
    try {
      const response = await API.delete(`/product/category/${id}`, {}, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async createProduct(formData: Types.Product): Promise<Types.GetCreateProductResponse> {
    try {
      const response = await API.post(`/product/new`, formData, {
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

  async updateProduct(
    productId: string,
    params: Types.UpdateProductParams,
  ): Promise<Types.GetCreateProductResponse> {
    try {
      const response = await API.put(`/product/single/${productId}`, params, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async updateProductImage(
    productId: string,
    imageFile: Types.ImageFile,
  ): Promise<Types.GetCreateProductResponse> {
    try {
      const response = await API.post(`/product/images/${productId}`, imageFile, {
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

  async deleteProductImage(
    productId: string,
    imageId: string,
  ): Promise<Types.GetCreateProductResponse> {
    try {
      const response = await API.delete(`/product/images/${productId}?id=${imageId}`, {}, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }

  async deleteProduct(productId: string): Promise<Types.GetCreateProductResponse> {
    try {
      const response = await API.delete(`/product/single/${productId}`, {}, {});

      return {
        kind: 'ok',
        data: response.data,
      };
    } catch (error) {
      throw error;
    }
  }
}
