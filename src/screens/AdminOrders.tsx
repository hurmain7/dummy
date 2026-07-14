import {View, Text, ScrollView} from 'react-native';
import React from 'react';
import {useIsFocused} from '@react-navigation/native';
import {Headline} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import {processOrder} from '~src/state/actions/otherActions';
import Header from '~src/components/Header';
import Loader from '~src/components/Loader';
import {OrderItem} from '~src/components/OrderItem';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {NavigatorParamList} from '~src/typescript/types';
import {useGetOrders, useMessageAndErrorOther} from '~src/hooks';
import {colors, formHeading, defaultStyle} from '~src/styles/styles';

export const AdminOrders: React.FC<NativeStackScreenProps<NavigatorParamList, 'AdminOrders'>> = ({
  navigation,
}) => {
  const isFocused = useIsFocused();
  const dispatch = useDispatch();

  const {loading, orders} = useGetOrders(isFocused, true);

  const processOrderLoading = useMessageAndErrorOther(dispatch, navigation, 'AdminPanel');

  const updateHandler = id => {
    dispatch(processOrder(id));
  };
  return (
    <View
      style={{
        ...defaultStyle,
        backgroundColor: colors.color5,
      }}>
      <Header back={true} />

      {/* Heading */}
      <View style={{marginBottom: 20, paddingTop: 70}}>
        <Text style={formHeading}>All Orders</Text>
      </View>

      {loading ? (
        <Loader />
      ) : (
        <View
          style={{
            padding: 10,
            flex: 1,
          }}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {orders.length > 0 ? (
              orders.map((item, index) => (
                <OrderItem
                  key={item._id}
                  id={item._id}
                  i={index}
                  price={item.totalAmount}
                  status={item.orderStatus}
                  paymentMethod={item.paymentMethod}
                  orderedOn={item.createdAt.split('T')[0]}
                  address={`${item.shippingInfo.address}, ${item.shippingInfo.city}, ${item.shippingInfo.country} ${item.shippingInfo.pinCode}`}
                  admin={true}
                  updateHandler={updateHandler}
                  loading={processOrderLoading}
                />
              ))
            ) : (
              <Headline style={{textAlign: 'center'}}>No Orders Yet</Headline>
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};
