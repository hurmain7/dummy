import {View, Text, TouchableOpacity, Image} from 'react-native';
import React, {useState} from 'react';
import {Button} from 'react-native-paper';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {NavigatorParamList} from '../typescript/types';
import {colors, defaultStyle, formHeading, formStyles as styles} from '../styles/styles';
import {useDispatch} from 'react-redux';

import {EMAIL_REGEX, SIGNIN_VALIDATION_SCHEMA} from '../utils/validation-constants';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useForm, Controller} from 'react-hook-form';
import {FormData} from '../typescript/auth-types/form-data-types';
import {CustomTextinput} from '../components/custom-components/custom-textinput';
import {login} from '~src/state/actions/userActions';
import {useMessageAndErrorUser} from '~src/hooks';
import {Footer} from '~src/components/Footer';
export const Login: React.FC<NativeStackScreenProps<NavigatorParamList, 'Login'>> = ({
  navigation,
}) => {
  const dispatch = useDispatch();
  const loading = useMessageAndErrorUser(navigation, dispatch, 'Profile');

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<FormData>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: yupResolver(SIGNIN_VALIDATION_SCHEMA),
  });

  const submitHandler = ({email, password}: FormData) => {
    dispatch(login(email, password));
  };
  return (
    <>
      <View style={{}}>
        {/* Heading */}
          <Image style={{width: '100%', height: 200}} source={require('../assets/Rectangle.png')}/>

        <View style={{}}>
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
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ForgetPassword')}>
            <Text style={styles.forget}>Forget Password?</Text>
          </TouchableOpacity>

          <Button
            loading={loading}
            textColor={colors.color2}
            // disabled={email === "" || password === ""}
            style={styles.btn}
            onPress={handleSubmit(submitHandler)}>
            Log In
          </Button>

          <Text style={styles.or}>OR</Text>

          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Footer activeRoute="Profile" />
    </>
  );
};
