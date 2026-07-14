import {View, TouchableOpacity, ToastAndroid} from 'react-native';
import React from 'react';
import {Avatar} from 'react-native-paper';
import {colors} from '~src/styles/styles';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {NavigatorParamList} from '~src/typescript/types';
import {launchCamera, launchImageLibrary, ImagePickerResponse} from 'react-native-image-picker';

export const Camera: React.FC<NativeStackScreenProps<NavigatorParamList, 'Camera'>> = ({
  navigation,
  route,
}) => {
  const openImagePicker = async () => {
    try {
      const result: ImagePickerResponse = await launchImageLibrary({
        mediaType: 'photo',
      });
      const uri = result.assets[0].uri || '';

      if (route.params?.newProduct)
        return navigation.navigate('NewProduct', {
          image: uri,
        });

      if (route.params?.updateProduct)
        return navigation.navigate('ProductImages', {
          image: uri,
        });
      if (route.params?.updateProfile)
        return navigation.navigate('Profile', {
          image: uri,
        });
      else
        return navigation.navigate('Signup', {
          image: uri,
        });
    } catch (error) {
      ToastAndroid.show('Cancelled', ToastAndroid.SHORT);
    }
  };

  const clickPicture = async () => {
    try {
      const result: ImagePickerResponse = await launchCamera({mediaType: 'photo'});
      const uri = result.assets[0].uri || '';
      if (route.params?.newProduct)
        return navigation.navigate('NewProduct', {
          image: uri,
        });

      if (route.params?.updateProduct)
        return navigation.navigate('ProductImages', {
          image: uri,
        });
      if (route.params?.updateProfile)
        return navigation.navigate('Profile', {
          image: uri,
        });
      else
        return navigation.navigate('Signup', {
          image: uri,
        });
    } catch (error) {
      ToastAndroid.show('Cancelled', ToastAndroid.SHORT);
    }
  };

  return (
    <View
      style={{
        flex: 1,
      }}>
      <View
        style={{
          flexDirection: 'row',
          bottom: 10,
          width: '100%',
          justifyContent: 'space-evenly',
          position: 'absolute',
        }}>
        <MyIcon icon="image" handler={openImagePicker} />
        <MyIcon icon="camera" handler={clickPicture} />
      </View>
    </View>
  );
};

const MyIcon = ({icon, handler}) => (
  <TouchableOpacity onPress={handler}>
    <Avatar.Icon
      icon={icon}
      size={40}
      color={colors.color2}
      style={{
        backgroundColor: colors.color1,
      }}
    />
  </TouchableOpacity>
);
