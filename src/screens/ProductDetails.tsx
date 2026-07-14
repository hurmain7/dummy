import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {colors, defaultStyle} from '../styles/styles';
import Header from '../components/Header';
// import Carousel from 'react-native-snap-carousel';
import {iconOptions, WINDOW_WIDTH} from '../utils/constants';
import {Avatar, Button} from 'react-native-paper';
import {useIsFocused} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {NavigatorParamList} from '../typescript/types';
import {getProductDetails} from '~src/state/actions/productActions';
import {ADD_TO_CART} from '~src/state/action-types';

export const ProductDetails: React.FC<
  NativeStackScreenProps<NavigatorParamList, 'productdetails'>
> = ({route: {params}, navigation}) => {
  const carouselRef = useRef(null);

  const {
    product: {name, price, stock, description, images},
  } = useSelector(state => state.product);
  const isCarousel = useRef(null);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const incrementQty = () => {
    if (stock <= quantity)
      return Toast.show({
        type: 'error',
        text1: 'Maximum Value Added',
      });
    setQuantity(prev => prev + 1);
  };
  const decrementQty = () => {
    if (quantity <= 1) return;
    setQuantity(prev => prev - 1);
  };

  const addToCardHandler = () => {
    if (stock === 0)
      return Toast.show({
        type: 'error',
        text1: 'Out Of Stock',
      });
    dispatch({
      type: ADD_TO_CART,
      payload: {
        product: params.id,
        name,
        price,
        image: images[0]?.url,
        stock,
        quantity,
      },
    });
    Toast.show({
      type: 'success',
      text1: 'Added To Cart',
    });
  };

  useEffect(() => {
    dispatch(getProductDetails(params.id));
  }, [dispatch, params.id, isFocused]);

  return (
    <View
      style={{
        ...defaultStyle,
        padding: 0,
        backgroundColor: colors.color1,
      }}>
      <Header back={true} />
      {/* <Carousel
        layout="stack"
        sliderWidth={WINDOW_WIDTH}
        itemWidth={WINDOW_WIDTH}
        ref={carouselRef}
        data={images}
        renderItem={CarouselCardItem}
      /> */}

      <View
        style={{
          backgroundColor: colors.color2,
          padding: 35,
          flex: 1,
          marginTop: -380,
          borderTopLeftRadius: 55,
          borderTopRightRadius: 55,
        }}>
        <Text
          numberOfLines={2}
          style={{
            fontSize: 25,
          }}>
          {name}
        </Text>

        <Text
          style={{
            fontSize: 18,
            fontWeight: '900',
          }}>
          R.S {price}
        </Text>

        <Text
          style={{
            letterSpacing: 1,
            lineHeight: 20,
            marginVertical: 15,
          }}
          numberOfLines={8}>
          {description}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 5,
          }}>
          <Text
            style={{
              color: colors.color3,
              fontWeight: '100',
            }}>
            Quantity
          </Text>

          <View
            style={{
              width: 80,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <TouchableOpacity onPress={decrementQty}>
              <Avatar.Icon icon={'minus'} {...iconOptions} />
            </TouchableOpacity>

            <Text style={style.quantity}>{quantity}</Text>

            <TouchableOpacity onPress={incrementQty}>
              <Avatar.Icon icon={'plus'} {...iconOptions} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity activeOpacity={0.9} onPress={addToCardHandler}>
          <Button icon={'cart'} style={style.btn} textColor={colors.color2}>
            Add To Cart
          </Button>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const CarouselCardItem = ({item, index}: any) => (
  <View style={style.container} key={index}>
    <Image source={{uri: item.url}} style={style.image} />
  </View>
);

const style = StyleSheet.create({
  container: {
    backgroundColor: colors.color1,
    width: WINDOW_WIDTH,
    paddingVertical: 40,
    height: 380,
  },
  image: {
    width: WINDOW_WIDTH,
    resizeMode: 'contain',
    height: 250,
  },
  quantity: {
    backgroundColor: colors.color4,
    height: 25,
    width: 25,
    textAlignVertical: 'center',
    textAlign: 'center',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: colors.color5,
  },

  btn: {
    backgroundColor: colors.color3,
    borderRadius: 100,
    padding: 5,
    marginVertical: 35,
  },
});
