import {View, Text, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  colors,
  defaultStyle,
  formHeading,
  inputOptions,
  formStyles as styles,
} from '../styles/styles';
import {Button, TextInput} from 'react-native-paper';
// import Footer from "../components/Footer";
// import { useDispatch } from "react-redux";
// import { forgetPassword } from "../redux/actions/otherAction";
// import { useMessageAndErrorOther } from "../utils/hooks";
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {NavigatorParamList} from '../typescript/types';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {useForm} from 'react-hook-form';
import {FormData} from '../typescript/auth-types/form-data-types';
import {SIGNIN_VALIDATION_SCHEMA} from '../utils/validation-constants';
import {CustomTextinput} from '../components/custom-components/custom-textinput';

export const ForgetPassword: React.FC<
  NativeStackScreenProps<NavigatorParamList, 'ForgetPassword'>
> = ({navigation}) => {
  const [email, setEmail] = useState('');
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
  // const dispatch = useDispatch();

  // const loading = useMessageAndErrorOther(dispatch, navigation, "verify");

  const submitHandler = () => {
    // dispatch(forgetPassword(email));
  };
  return (
    <>
      <View style={defaultStyle}>
        {/* Heading */}
        <View style={{marginBottom: 20}}>
          <Text style={formHeading}>Forget Password</Text>
        </View>

        <View style={styles.container}>
          <CustomTextinput
            name={'email'}
            control={control}
            placeholder={'Email'}
            keyboardType="email-address"
          />
          <Button
            // loading={loading}
            textColor={colors.color2}
            disabled={email === ''}
            style={styles.btn}
            onPress={handleSubmit(submitHandler)}>
            Send OTP
          </Button>

          <Text style={styles.or}>OR</Text>

          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.link}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* <Footer activeRoute="profile" /> */}
    </>
  );
};
