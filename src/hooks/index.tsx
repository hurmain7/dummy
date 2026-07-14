import {useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {CLEAR_AUTH_ERROR, CLEAR_AUTH_MESSAGE} from '~src/state/action-types';
import {loadUser} from '~src/state/actions/userActions';
import {ProductApi} from '~src/api-services/product-api';
import {OtherApi} from '~src/api-services/other-api';
import {Order} from '~src/typescript/api-types';
import {getAdminProducts} from '~src/state/actions/productActions';
const ProductsApiInstance = new ProductApi();
const OtherApiInstance = new OtherApi();

export const useMessageAndErrorUser = (navigation, dispatch, navigateTo = 'Profile') => {
  const {loading, message, error} = useSelector(state => state.user);

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: error,
      });
      dispatch({type: CLEAR_AUTH_ERROR});
    }
    if (message) {
      navigation.reset({
        index: 0,
        routes: [{name: navigateTo}],
      });
      Toast.show({
        type: 'success',
        text1: message,
      });
      dispatch({type: CLEAR_AUTH_MESSAGE});
      dispatch(loadUser());
    }
  }, [message, error, dispatch]);
  return loading;
};

export const useMessageAndErrorOther = (
  dispatch?: any,
  navigation?: any,
  navigateTo?: string,
  func?: () => void,
) => {
  const {loading, message, error} = useSelector(state => state.other);

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: error,
      });
      dispatch({
        type: CLEAR_AUTH_ERROR,
      });
    }

    if (message) {
      Toast.show({
        type: 'success',
        text1: message,
      });
      dispatch({
        type: CLEAR_AUTH_MESSAGE,
      });

      navigateTo && navigation.navigate(navigateTo);

      func && dispatch(func());
    }
  }, [error, message, dispatch]);

  return loading;
};

export const useSetCategories = (setCategories, isFocused) => {
  useEffect(() => {
    ProductsApiInstance.getCategories()
      .then(res => {
        setCategories(res.data.categories);
      })
      .catch(e => {
        Toast.show({
          type: 'error',
          text1: e.response.data.message,
        });
      });
  }, [isFocused]);
};

export const useGetOrders = (isFocused, isAdmin = false) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    OtherApiInstance.getOrders(isAdmin)
      .then(res => {
        setOrders(res.data.orders);
        setLoading(false);
      })
      .catch(e => {
        Toast.show({
          type: 'error',
          text1: e.response.data.message,
        });
        setLoading(false);
      });
  }, [isFocused]);

  return {
    loading,
    orders,
  };
};

export const useAdminProducts = (dispatch, isFocused) => {
  const {products, inStock, outOfStock, error, loading} = useSelector(state => state.product);

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: error,
      });
      dispatch({
        type: CLEAR_AUTH_ERROR,
      });
    }

    dispatch(getAdminProducts());
  }, [dispatch, isFocused, error]);

  return {
    products,
    inStock,
    outOfStock,
    loading,
  };
};
