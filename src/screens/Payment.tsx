import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {Button, RadioButton} from 'react-native-paper';
import {useDispatch, useSelector} from 'react-redux';
// import {RetrievePaymentIntentResult, useStripe} from '@stripe/stripe-react-native';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Loader from '../components/Loader';
import {NavigatorParamList} from '../typescript/types';
import {colors, defaultStyle} from '../styles/styles';
import Heading from '../components/Heading';
import Header from '~src/components/Header';
import {shippingInfo} from '~src/typescript/api-types';
import {CLEAR_CART} from '~src/state/action-types';
import {OtherApi} from '~src/api-services/other-api';
import {useMessageAndErrorOther} from '~src/hooks';

const OtherApiInstance = new OtherApi();
export const Payment: React.FC<NativeStackScreenProps<NavigatorParamList, 'payment'>> = ({
  navigation,
  route,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('COD');
  const [loaderLoading, setLoaderLoading] = useState(false);

  const dispatch = useDispatch();
  // const stripe = useStripe();

  const {isAuthenticated, user} = useSelector(state => state.user);
  const {cartItems} = useSelector(state => state.cart);

  const redirectToLogin = () => {
    navigation.navigate('Login');
  };
  const codHandler = (paymentInfo?: {id: string; status: string}) => {
    const shippingInfo: shippingInfo = {
      address: user?.address,
      city: user?.city,
      country: user?.country,
      pinCode: user?.pinCode,
    };

    const itemsPrice = route.params.itemsPrice;
    const shippingCharges = route.params.shippingCharges;
    const taxPrice = route.params.tax;
    const totalAmount = route.params.totalAmount;

    dispatch(
      placeOrder({
        orderItems: cartItems,
        shippingInfo,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingCharges,
        totalAmount,
        paymentInfo,
      }),
    );
  };
  const onlineHandler = async () => {
    try {
      const {
        data: {client_secret},
      } = await OtherApiInstance.payOrder({totalAmount: route.params.totalAmount});
      const init = await stripe.initPaymentSheet({
        paymentIntentClientSecret: client_secret,
        merchantDisplayName: '6PackEcom',
      });
      if (init.error) return Toast.show({type: 'error', text1: init.error.message});
      const presentSheet = await stripe.presentPaymentSheet();
      setLoaderLoading(true);
      if (presentSheet.error) {
        setLoaderLoading(false);
        return Toast.show({type: 'error', text1: presentSheet.error.message});
      }
      const {paymentIntent}: RetrievePaymentIntentResult =
        await stripe.retrievePaymentIntent(client_secret);
      if (paymentIntent?.status === 'Succeeded') {
        codHandler({id: paymentIntent.id, status: paymentIntent.status});
      }
    } catch (error) {
      return Toast.show({
        type: 'error',
        text1: 'Some Error',
        text2: error,
      });
    }
  };

  const loading = useMessageAndErrorOther(dispatch, navigation, 'Profile', () => ({
    type: CLEAR_CART,
  }));

  return loaderLoading ? (
    <Loader />
  ) : (
    <View style={defaultStyle}>
      <Header back />
      <Heading
        containerStyle={{
          paddingTop: 70,
        }}
        text1="Payment"
        text2="Method"
      />

      <View style={styles.container}>
        <RadioButton.Group onValueChange={setPaymentMethod} value={paymentMethod}>
          <View style={styles.radioStyle}>
            <Text style={styles.radioStyleText}>Cash On Delivery</Text>
            <RadioButton color={colors.color1} value={'COD'} />
          </View>
          <View style={styles.radioStyle}>
            <Text style={styles.radioStyleText}>ONLINE</Text>
            <RadioButton color={colors.color1} value={'ONLINE'} />
          </View>
        </RadioButton.Group>
      </View>

      <TouchableOpacity
        disabled={loading}
        onPress={
          !isAuthenticated
            ? redirectToLogin
            : paymentMethod === 'COD'
            ? () => codHandler()
            : onlineHandler
        }>
        <Button
          loading={loading}
          disabled={loading}
          style={styles.btn}
          textColor={colors.color2}
          icon={paymentMethod === 'COD' ? 'check-circle' : 'circle-multiple-outline'}>
          {paymentMethod === 'COD' ? 'Place Order' : 'Pay'}
        </Button>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.color3,
    padding: 30,
    borderRadius: 10,
    marginVertical: 20,
    flex: 1,
    justifyContent: 'center',
  },

  radioStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 5,
  },
  radioStyleText: {
    fontWeight: '600',
    fontSize: 18,
    textTransform: 'uppercase',
    color: colors.color2,
  },
  btn: {
    backgroundColor: colors.color3,
    borderRadius: 100,
    margin: 10,
    padding: 5,
  },
});
