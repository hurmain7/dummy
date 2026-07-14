import React, {useEffect, useState} from 'react';
import {Provider} from 'react-redux';
import { StyleSheet} from 'react-native';
import {AppNavigator} from './src/navigation';
import { SafeAreaView } from 'react-native-safe-area-context';
import { store } from './src/state/store';

function App() {
  // const [isAppReady, setIsAppReady] = useState(false);
  // useEffect(() => {
  //   const setup = async () => {
  //     // const isSetupReady =  await createEnvironment()
  //     setIsAppReady(true);
  //   };
  //   setup();
  // }, []);

  // if (!isAppReady) return;

  return (
    <SafeAreaView style={styles.container}>
        <Provider store={store}>
          <AppNavigator />
        </Provider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});


export default App;
