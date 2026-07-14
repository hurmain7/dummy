import {ProductApi} from '~src/api-services/product-api';
import {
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

const ProductApiInstance = new ProductApi();

export const getAllProducts = (keyword, category) => async dispatch => {
  try {
    dispatch({
      type: GET_ALL_PRODUCTS_REQUEST,
    });
    const response = await ProductApiInstance.getAllProducts(keyword, category);

    dispatch({
      type: GET_ALL_PRODUCTS_SUCCESS,
      payload: response.data.products,
    });
  } catch (error) {
    dispatch({
      type: GET_ALL_PRODUCTS_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const getAdminProducts = () => async dispatch => {
  try {
    dispatch({
      type: GET_ADMIN_PRODUCT_REQUEST,
    });

    const response = await ProductApiInstance.getAdminProducts();

    dispatch({
      type: GET_ADMIN_PRODUCT_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    dispatch({
      type: GET_ADMIN_PRODUCT_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const getProductDetails = id => async dispatch => {
  try {
    dispatch({
      type: GET_PRODUCT_DETAILS_REQUEST,
    });

    const response = await ProductApiInstance.getProductDetails(id);

    dispatch({
      type: GET_PRODUCT_DETAILS_SUCCESS,
      payload: response.data.product,
    });
  } catch (error) {
    dispatch({
      type: GET_PRODUCT_DETAILS_FAIL,
      payload: error.response.data.message,
    });
  }
};
