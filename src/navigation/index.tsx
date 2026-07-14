import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Toast from 'react-native-toast-message';
import {NavigatorParamList} from '~src/typescript/types';
import {Login} from '~src/screens/Login';
import {ProductDetails} from '~src/screens/ProductDetails';
import {Verify} from '~src/screens/Verify';
import {ForgetPassword} from '~src/screens/ForgetPassword';
import {Signup} from '~src/screens/SignUp';
import {Cart} from '~src/screens/Cart';
import {Payment} from '~src/screens/Payment';
import {Home} from '~src/screens/Home';
import {ConfirmOrder} from '~src/screens/ConfirmOrder';
import {NavigationProps} from '~src/typescript/navigation-types';
import {Profile} from '~src/screens/Profile';
import {useDispatch} from 'react-redux';
import {loadUser} from '~src/state/actions/userActions';
import {Camera} from '~src/screens/Camera';
import {ChangePassword} from '~src/screens/ChangePassword';
import {UpdateProfile} from '~src/screens/UpdateProfile';
import {Orders} from '~src/screens/OrdersScreen';
import {AdminOrders} from '~src/screens/AdminOrders';
import {AdminPanel} from '~src/screens/AdminPanel';
import {NewProduct} from '~src/screens/Admin/NewProduct';
import {Categories} from '~src/screens/Admin/Categories';
import {UpdateProduct} from '~src/screens/Admin/UpdateProduct';
import ProductImages from '~src/screens/Admin/ProductImages';

export const AppNavigator: React.FC<NavigationProps> = (props: NavigationProps) => {
  const Stack = createNativeStackNavigator<NavigatorParamList>();

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Group>
          <Stack.Screen name="home" component={Home} options={{headerShown: false}} />
          <Stack.Screen
            name="productdetails"
            component={ProductDetails}
            options={{headerShown: false}}
          />
          <Stack.Screen name="Cart" component={Cart} options={{headerShown: false}} />
          <Stack.Screen
            name="confirmorder"
            component={ConfirmOrder}
            options={{headerShown: false}}
          />
          <Stack.Screen name="Camera" component={Camera} />
          <Stack.Screen name="payment" component={Payment} options={{headerShown: false}} />
          <Stack.Screen name="Login" component={Login} options={{headerShown: false}} />
          <Stack.Screen name="Signup" component={Signup} />
          <Stack.Screen name="Profile" component={Profile} options={{headerShown: false}} />
          <Stack.Screen name="UpdateProfile" component={UpdateProfile} />
          <Stack.Screen name="ChangePassword" component={ChangePassword} />
          <Stack.Screen name="Orders" component={Orders} />

          <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
          <Stack.Screen name="Verify" component={Verify} />

          <Stack.Screen name="AdminPanel" component={AdminPanel} />
          <Stack.Screen name="Categories" component={Categories} />
          <Stack.Screen name="AdminOrders" component={AdminOrders} />
          <Stack.Screen name="NewProduct" component={NewProduct} />
          <Stack.Screen name="UpdateProduct" component={UpdateProduct} />
          <Stack.Screen name="ProductImages" component={ProductImages} />
        </Stack.Group>
      </Stack.Navigator>
      <Toast position="top" />
    </NavigationContainer>
  );
};
