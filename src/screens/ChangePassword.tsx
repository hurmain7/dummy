import {View, Text} from 'react-native';
import React, {useState} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  colors,
  defaultStyle,
  formHeading,
  inputOptions,
  formStyles as styles,
} from '../styles/styles';
import {Button, TextInput} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import Header from '~src/components/Header';
import {NavigatorParamList} from '~src/typescript/types';
import {updatePassword} from '~src/state/actions/otherActions';

export const ChangePassword: React.FC<
  NativeStackScreenProps<NavigatorParamList, 'ChangePassword'>
> = ({navigation, route}) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const dispatch = useDispatch();
  const loading = dispatch;

  const submitHandler = () => {
    dispatch(updatePassword({oldPassword, newPassword}));
    setOldPassword('');
    setNewPassword('');
  };
  return (
    <View style={defaultStyle}>
      {/* <Header back={true} /> */}
      {/* Heading */}
      <View style={{marginBottom: 20, paddingTop: 70}}>
        <Text style={formHeading}>Change Password</Text>
      </View>

      <View style={styles.container}>
        <TextInput
          {...inputOptions}
          placeholder="Old Password"
          secureTextEntry={true}
          value={oldPassword}
          onChangeText={setOldPassword}
        />
        <TextInput
          {...inputOptions}
          placeholder="New Password"
          secureTextEntry={true}
          value={newPassword}
          onChangeText={setNewPassword}
        />

        <Button
          loading={loading}
          textColor={colors.color2}
          disabled={oldPassword === '' || newPassword === ''}
          style={styles.btn}
          onPress={submitHandler}>
          Change
        </Button>
      </View>
    </View>
  );
};
