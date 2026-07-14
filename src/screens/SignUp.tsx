import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import {
  colors,
  defaultStyle,
  formHeading,
  formStyles as styles,
  defaultImg,
} from '../styles/styles';
import {Avatar, Button} from 'react-native-paper';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {NavigatorParamList} from '../typescript/types';
import {CustomTextinput} from '../components/custom-components/custom-textinput';
import {yupResolver} from '@hookform/resolvers/yup';
import {useForm} from 'react-hook-form';
import {SIGNUP_VALIDATION_SCHEMA} from '../utils/validation-constants';
import {useMessageAndErrorUser} from '~src/hooks';
import mime from 'mime';
import {useDispatch} from 'react-redux';
import {Footer} from '~src/components/Footer';
import {register} from '~src/state/actions/userActions';
import {SignupUserParams} from '~src/typescript/api-types';

export const Signup: React.FC<NativeStackScreenProps<NavigatorParamList, 'Signup'>> = ({
  navigation,
  route,
}) => {
  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<{}>({
    resolver: yupResolver(SIGNUP_VALIDATION_SCHEMA),
    mode: 'all',
  });

  const [avatar, setAvatar] = useState('');
  const dispatch = useDispatch();

  const submitHandler = ({
    name,
    email,
    password,
    address,
    city,
    country,
    pincode,
  }: SignupUserParams) => {
    const myForm = new FormData();

    myForm.append('name', name);
    myForm.append('email', email);
    myForm.append('password', password);
    myForm.append('address', address);
    myForm.append('city', city);
    myForm.append('country', country);
    myForm.append('pinCode', pincode.toString());

    if (avatar !== '') {
      myForm.append('file', {
        uri: avatar,
        type: mime.getType(avatar),
        name: avatar.split('/').pop(),
      });
    }

    dispatch(register(myForm));
  };

  const loading = useMessageAndErrorUser(navigation, dispatch, 'Profile');

  useEffect(() => {
    if (route.params?.image) setAvatar(route.params.image);
  }, [route.params]);

  return (
    <>
      <View style={defaultStyle}>
        {/* Heading */}
        <View style={{marginBottom: 20}}>
          <Text style={formHeading}>Sign Up</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{
            padding: 20,
            elevation: 10,
            borderRadius: 10,
            backgroundColor: colors.color3,
          }}>
          <View style={{minHeight: 900}}>
            <Avatar.Image
              style={{
                alignSelf: 'center',
                backgroundColor: colors.color1,
              }}
              size={80}
              source={{
                uri: avatar ? avatar : defaultImg,
              }}
            />
            <TouchableOpacity onPress={() => navigation.navigate('Camera', {})}>
              <Button textColor={colors.color1}>Change Photo</Button>
            </TouchableOpacity>

            <CustomTextinput name={'name'} control={control} placeholder={'Name'} />
            <CustomTextinput
              name={'email'}
              control={control}
              placeholder={'Email'}
              keyboardType="email-address"
            />
            <CustomTextinput
              name={'password'}
              control={control}
              placeholder={'Password'}
              secureTextEntry
            />
            <CustomTextinput
              name={'address'}
              control={control}
              placeholder={'Address'}
              isRequired={false}
            />
            <CustomTextinput
              name={'city'}
              control={control}
              placeholder={'City'}
              isRequired={false}
            />
            <CustomTextinput
              name={'country'}
              control={control}
              placeholder={'Country'}
              isRequired={false}
            />
            <CustomTextinput name={'pincode'} control={control} placeholder={'Pin Code'} />

            <Button
              loading={loading}
              textColor={colors.color2}
              // disabled={disableBtn}
              style={styles.btn}
              onPress={handleSubmit(submitHandler)}>
              Sign Up
            </Button>

            <Text style={styles.or}>OR</Text>

            <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      <Footer activeRoute="Profile" />
    </>
  );
};
