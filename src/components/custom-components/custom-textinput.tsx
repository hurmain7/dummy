import {View, Text, StyleProp, TextStyle, KeyboardType, StyleSheet, ViewStyle} from 'react-native';
import React, {useState} from 'react';
import {Controller, Control, RegisterOptions} from 'react-hook-form';
import {TextInput} from 'react-native-paper';
import {colors} from '../../styles/styles';

type Props = {
  control: any;
  name: string;
  placeholder?: string;
  inputStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  mode?: 'flat' | 'outlined';
  secureTextEntry?: boolean;
  keyboardType?: KeyboardType;
  rules?: RegisterOptions;
  isRequired?: boolean;
  hideIcons?: boolean;
};

export const CustomTextinput = ({
  rules = {},
  control,
  name,
  placeholder,
  keyboardType,
  mode = 'outlined',
  inputStyle,
  containerStyle,
  isRequired = true,
  hideIcons = false,
  secureTextEntry,
  ...props
}: Props) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <Controller
      rules={rules}
      control={control}
      name={name}
      render={({field: {value, onChange, onBlur}, fieldState: {error}}) => (
        <View style={[styles.container, containerStyle]}>
          {isRequired && <Text style={{color: 'white', top: 10}}>*</Text>}
          <TextInput
            secureTextEntry={name === 'password' ? !showPassword : secureTextEntry}
            outlineColor="black"
            activeOutlineColor={error ? 'red' : colors.color3}
            mode={mode}
            style={[styles.input, inputStyle]}
            placeholder={placeholder}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            keyboardType={keyboardType}
            right={
              hideIcons ? null : secureTextEntry ? (
                <TextInput.Icon
                  size={20}
                  style={{top: 5}}
                  icon={showPassword ? 'eye' : 'eye-off'}
                  onPress={() => setShowPassword(prev => !prev)}
                />
              ) : (
                <TextInput.Icon
                  size={20}
                  style={{top: 5}}
                  iconColor={error || !value ? 'black' : '#37B9AA'}
                  icon="check-circle"
                />
              )
            }
            {...props}
          />
          {error ? <Text style={{color: 'red'}}>{error.message || 'Error'}</Text> : null}
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: {},
  input: {
    height: 25,
    marginVertical: 10,
    // margin: 12,
    padding: 8,
  },
});
