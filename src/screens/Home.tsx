import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import React, {useState, useEffect} from 'react';
import {colors, defaultStyle} from '../styles/styles';
import Header from '../components/Header';
import Heading from '../components/Heading';
import {NavigationProp, useIsFocused, useNavigation} from '@react-navigation/native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Avatar, Button} from 'react-native-paper';
import {NavigatorParamList} from '../typescript/types';
import SearchModal from '~src/components/SearchModal';
import ProductCard from '~src/components/ProductCard';
import {Footer} from '~src/components/Footer';
import {useSetCategories} from '~src/hooks';
import {getAllProducts} from '~src/state/actions/productActions';
import {useDispatch, useSelector} from 'react-redux';
import {Toast} from 'react-native-toast-message/lib/src/Toast';
import {ADD_TO_CART} from '~src/state/action-types';

// import Cart from '~src/screens'
export const Home: React.FC<NativeStackScreenProps<NavigatorParamList, 'home'>> = ({
  navigation,
}) => {
  const [activeSearch, setActiveSearch] = useState(false);
  const [category, setCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);

  const navigate = useNavigation<NavigationProp<NavigatorParamList>>();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const {products} = useSelector(state => state.product);

  const categoryButtonHandler = (id: string) => {
    setCategory(id);
  };

  const addToCardHandler = (id, name, price, image, stock) => {
    if (stock === 0)
      return Toast.show({
        type: 'error',
        text1: 'Out Of Stock',
      });
    dispatch({
      type: ADD_TO_CART,
      payload: {
        product: id,
        name,
        price,
        image,
        stock,
        quantity: 1,
      },
    });
    Toast.show({
      type: 'success',
      text1: 'Added To Cart',
    });
  };

  // useSetCategories(setCategories, isFocused);

  // useEffect(() => {
  //   const timeOutId = setTimeout(() => {
  //     dispatch(getAllProducts(searchQuery, category));
  //   }, 500);

  //   return () => {
  //     clearTimeout(timeOutId);
  //   };
  // }, [dispatch, searchQuery, category, isFocused]);

  return (
    <View style={defaultStyle}>
      <Header back />
      {activeSearch && (
        <SearchModal
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          setActiveSearch={setActiveSearch}
          products={products}
        />
      )}

      <View
        style={{
          paddingTop: 100,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
        <Heading text1="Our" text2="Products" />

        <TouchableOpacity onPress={() => setActiveSearch(prev => !prev)}>
          <Avatar.Icon
            icon={'magnify'}
            size={50}
            color={'gray'}
            style={{backgroundColor: colors.color2, elevation: 12}}
          />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: 'row',
          height: 80,
        }}>
        <ScrollView
          horizontal
          contentContainerStyle={{
            alignItems: 'center',
          }}
          showsHorizontalScrollIndicator={false}>
          {categories.map((item, index) => (
            <Button
              key={item._id}
              style={{
                backgroundColor: category === item._id ? colors.color1 : colors.color5,
                borderRadius: 100,
                margin: 5,
              }}
              onPress={() => categoryButtonHandler(item._id)}>
              <Text
                style={{
                  fontSize: 12,
                  color: category === item._id ? colors.color2 : 'gray',
                }}>
                {item.category}
              </Text>
            </Button>
          ))}
        </ScrollView>
      </View>
      <View style={{flex: 1}}>
        <ScrollView pagingEnabled horizontal showsHorizontalScrollIndicator={false}>
          {products.map((item, index) => (
            <ProductCard
              stock={item.stock}
              name={item.name}
              price={item.price}
              image={item.images[0]?.url}
              addToCardHandler={addToCardHandler}
              id={item._id}
              key={item._id}
              i={index}
              navigate={navigate}
            />
          ))}
        </ScrollView>
      </View>
      <Footer />
      {/* <Text>Home</Text> */}
    </View>
  );
};
