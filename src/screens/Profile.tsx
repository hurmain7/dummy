import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React, {useEffect, useState} from 'react';
import {colors, defaultImg, defaultStyle, formHeading} from '../styles/styles';
import {Avatar, Button} from 'react-native-paper';
import ButtonBox from '../components/ButtonBox';
import Loader from '../components/Loader';
import {useDispatch, useSelector} from 'react-redux';
import {useIsFocused} from '@react-navigation/native';
import mime from 'mime';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {NavigatorParamList} from '~src/typescript/types';
import {Footer} from '~src/components/Footer';
import {useMessageAndErrorOther, useMessageAndErrorUser} from '~src/hooks';
import {loadUser, logout} from '~src/state/actions/userActions';
import {updatePic} from '~src/state/actions/otherActions';

export const Profile: React.FC<NativeStackScreenProps<NavigatorParamList, 'Profile'>> = ({
  navigation,
  route,
}) => {
  const {user} = useSelector(state => state.user);
  // const user = {name: 'hk', role: 'admin', avatar: '', email: 'hurmain7@gmail.com'};
  const [avatar, setAvatar] = useState(defaultImg);

  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const loading = useMessageAndErrorUser(navigation, dispatch, 'Login');

  const logoutHandler = () => {
    dispatch(logout());
  };

  const navigateHandler = text => {
    switch (text) {
      case 'Admin':
        navigation.navigate('AdminPanel');
        break;
      case 'Orders':
        navigation.navigate('Orders');
        break;
      case 'Profile':
        navigation.navigate('UpdateProfile');
        break;
      case 'Password':
        navigation.navigate('ChangePassword');
        break;
      case 'Sign Out':
        logoutHandler();
        break;
      default:
      case 'Orders':
        navigation.navigate('Orders');
        break;
    }
  };

  const loadingPic = useMessageAndErrorOther(dispatch, null, null, loadUser);

  useEffect(() => {
    if (route.params?.image) {
      setAvatar(route.params.image);
      // dispatch updatePic Here
      const myForm = new FormData();
      myForm.append('file', {
        uri: route.params.image,
        type: mime.getType(route.params.image),
        name: route.params.image.split('/').pop(),
      });
      dispatch(updatePic(myForm));
    }

    dispatch(loadUser());
  }, [route.params, dispatch]);

  useEffect(() => {
    if (user?.avatar) {
      setAvatar(user.avatar.url);
    }
  }, [user]);
  return (
    <>
      <View style={defaultStyle}>
        {/* Heading */}
        <View style={{marginBottom: 20}}>
          <Text style={formHeading}>Profile</Text>
        </View>

        {/* Loading */}

        {!loading ? (
          <Loader />
        ) : (
          <>
            <View style={styles.container}>
              <Avatar.Image
                source={{
                  uri: avatar,
                }}
                size={100}
                style={{backgroundColor: colors.color1}}
              />

              <TouchableOpacity
                disabled={loadingPic}
                onPress={() => {
                  navigation.navigate('Camera', {updateProfile: true});
                }}>
                <Button disabled={loadingPic} loading={loadingPic} textColor={colors.color1}>
                  Change Photo
                </Button>
              </TouchableOpacity>

              <Text style={styles.name}>{user?.name}</Text>
              <Text
                style={{
                  fontWeight: '300',
                  color: colors.color2,
                }}>
                {user?.email}
              </Text>
            </View>

            <View>
              <View
                style={{
                  flexDirection: 'row',
                  margin: 10,
                  justifyContent: 'space-between',
                }}>
                <ButtonBox
                  handler={navigateHandler}
                  text={'Orders'}
                  icon={'format-list-bulleted-square'}
                />
                {user?.role === 'admin' && (
                  <ButtonBox
                    handler={navigateHandler}
                    icon={'view-dashboard'}
                    text={'Admin'}
                    reverse={true}
                  />
                )}
                <ButtonBox handler={navigateHandler} text={'Profile'} icon={'pencil'} />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  margin: 10,
                  justifyContent: 'space-evenly',
                }}>
                <ButtonBox handler={navigateHandler} text={'Password'} icon={'pencil'} />
                <ButtonBox handler={navigateHandler} text={'Sign Out'} icon={'exit-to-app'} />
              </View>
            </View>
          </>
        )}
      </View>

      <Footer />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    elevation: 7,
    backgroundColor: colors.color3,
    padding: 30,
    borderRadius: 10,
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '500',
    marginTop: 10,
    color: colors.color2,
  },
});
