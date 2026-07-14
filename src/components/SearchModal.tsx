import {
  View,
  Text,
  Platform,
  StatusBar,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  BackHandler,
} from 'react-native';
import React, {useEffect} from 'react';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {colors, defaultImg} from '../styles/styles';
import {Headline, Searchbar} from 'react-native-paper';
import {NavigatorParamList, SearchItemProps, SearchModalProps} from '../typescript/types';

const SearchModal = ({
  searchQuery,
  setActiveSearch,
  setSearchQuery,
  products,
}: SearchModalProps) => {
  const navigate = useNavigation<NavigationProp<NavigatorParamList>>();

  const backAction = () => {
    setSearchQuery('');
    setActiveSearch(false);
    return true;
  };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backAction);
    };
  }, []);

  return (
    <View
      style={{
        width: '120%',
        height: '100%',
        position: 'absolute',
        top: 0,
        zIndex: 100,
        backgroundColor: colors.color2,
        padding: 35,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
      }}>
      <SafeAreaView>
        <Searchbar
          placeholder="Search..."
          onChangeText={query => setSearchQuery(query)}
          value={searchQuery}
          style={{
            marginTop: 20,
          }}
        />

        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={{
              paddingVertical: 40,
              paddingHorizontal: 10,
            }}>
            {products.map(i => {
              return (
                <SearchItem
                  key={i._id}
                  imgSrc={i.images[0]?.url}
                  name={i.name}
                  price={i.price}
                  handler={() => navigate.navigate('ProductDetails', {id: i._id})}
                />
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const SearchItem = ({price, name, imgSrc, handler}: SearchItemProps) => (
  <TouchableOpacity onPress={handler}>
    <View
      style={{
        padding: 20,
        borderRadius: 10,
        backgroundColor: colors.color2,
        elevation: 5,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'flex-end',
        flexDirection: 'row',
        marginVertical: 30,
      }}>
      <Image
        source={{
          uri: imgSrc,
        }}
        style={{
          width: 80,
          height: 80,
          position: 'absolute',
          resizeMode: 'contain',
          top: -15,
          left: 10,
          borderTopLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      />

      <View style={{width: '80%', paddingHorizontal: 30}}>
        <Text numberOfLines={1}>{name}</Text>
        <Headline
          numberOfLines={1}
          style={{
            fontWeight: '900',
          }}>
          RS {price}
        </Headline>
      </View>
    </View>
  </TouchableOpacity>
);

export default SearchModal;
