import {
  ADD_CATEGORY_FAIL,
  ADD_CATEGORY_REQUEST,
  ADD_CATEGORY_SUCCESS,
  ADD_PRODUCT_FAIL,
  ADD_PRODUCT_REQUEST,
  ADD_PRODUCT_SUCCESS,
  DELETE_CATEGORY_FAIL,
  DELETE_CATEGORY_REQUEST,
  DELETE_CATEGORY_SUCCESS,
  DELETE_PRODUCT_FAIL,
  DELETE_PRODUCT_IMAGE_FAIL,
  DELETE_PRODUCT_IMAGE_REQUEST,
  DELETE_PRODUCT_IMAGE_SUCCESS,
  DELETE_PRODUCT_REQUEST,
  DELETE_PRODUCT_SUCCESS,
  PLACE_ORDER_FAIL,
  PLACE_ORDER_REQUEST,
  PLACE_ORDER_SUCCESS,
  PROCESS_ORDER_FAIL,
  PROCESS_ORDER_REQUEST,
  PROCESS_ORDER_SUCCESS,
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
import {OtherApi} from '~src/api-services/other-api';
import * as Types from '~src/typescript/api-types';
const Other = new OtherApi();

export const updatePic = formData => async dispatch => {
  try {
    dispatch({
      type: UPDATE_PIC_REQUEST,
    });

    const {data} = await Other.updateAuthUserPic(formData);

    dispatch({
      type: UPDATE_PIC_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_PIC_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const updatePassword = (params: Types.UpdatePasswordParams) => async dispatch => {
  try {
    dispatch({
      type: UPDATE_PASSWORD_REQUEST,
    });

    const {data} = await Other.updateAuthUserPassword(params);

    dispatch({
      type: UPDATE_PASSWORD_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_PASSWORD_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const updateProfile = (params: Types.UpdateProfileParams) => async dispatch => {
  try {
    dispatch({
      type: UPDATE_PROFILE_REQUEST,
    });

    const {data} = await Other.updateAuthUserProfile(params);

    dispatch({
      type: UPDATE_PROFILE_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_PROFILE_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const placeOrder = (orderItem: Types.OrderItemParams) => async dispatch => {
  try {
    dispatch({
      type: PLACE_ORDER_REQUEST,
    });

    const {data} = await Other.placeOrder(orderItem);

    dispatch({
      type: PLACE_ORDER_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: PLACE_ORDER_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const processOrder = orderId => async dispatch => {
  try {
    dispatch({
      type: PROCESS_ORDER_REQUEST,
    });

    const {data} = await Other.processOrder(orderId);

    dispatch({
      type: PROCESS_ORDER_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: PROCESS_ORDER_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const addCategory = category => async dispatch => {
  try {
    dispatch({
      type: ADD_CATEGORY_REQUEST,
    });

    const {data} = await Other.addCategory(category);

    dispatch({
      type: ADD_CATEGORY_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: ADD_CATEGORY_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const deleteCategory = id => async dispatch => {
  try {
    dispatch({
      type: DELETE_CATEGORY_REQUEST,
    });

    const {data} = await Other.deleteCategory(id);

    dispatch({
      type: DELETE_CATEGORY_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: DELETE_CATEGORY_FAIL,
      payload: error.response.data.message,
    });
  }
};
export const createProduct = (productParams: Types.Product) => async dispatch => {
  try {
    dispatch({
      type: ADD_PRODUCT_REQUEST,
    });

    const {data} = await Other.createProduct(productParams);

    dispatch({
      type: ADD_PRODUCT_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: ADD_PRODUCT_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const updateProduct = (id, productParams: Types.UpdateProductParams) => async dispatch => {
  try {
    dispatch({
      type: UPDATE_PRODUCT_REQUEST,
    });

    const {data} = await Other.updateProduct(id, productParams);

    dispatch({
      type: UPDATE_PRODUCT_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_PRODUCT_FAIL,
      payload: error.response.data.message,
    });
  }
};
export const updateProductImage = (productId, imageFile: Types.ImageFile) => async dispatch => {
  try {
    dispatch({
      type: UPDATE_PRODUCT_IMAGE_REQUEST,
    });

    const {data} = await Other.updateProductImage(productId, imageFile);

    dispatch({
      type: UPDATE_PRODUCT_IMAGE_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: UPDATE_PRODUCT_IMAGE_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const deleteProductImage = (productId, imageId) => async dispatch => {
  try {
    dispatch({
      type: DELETE_PRODUCT_IMAGE_REQUEST,
    });

    const {data} = await Other.deleteProductImage(productId, imageId);

    dispatch({
      type: DELETE_PRODUCT_IMAGE_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: DELETE_PRODUCT_IMAGE_FAIL,
      payload: error.response.data.message,
    });
  }
};

export const deleteProduct = productId => async dispatch => {
  try {
    dispatch({
      type: DELETE_PRODUCT_REQUEST,
    });

    const {data} = await Other.deleteProduct(productId);

    dispatch({
      type: DELETE_PRODUCT_SUCCESS,
      payload: data.message,
    });
  } catch (error) {
    dispatch({
      type: DELETE_PRODUCT_FAIL,
      payload: error.response.data.message,
    });
  }
};
