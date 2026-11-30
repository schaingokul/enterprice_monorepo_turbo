// Make React Native's networking globals available before Reactotron calls
// its default `new WebSocket(...)` socket factory.
import 'react-native/Libraries/Core/InitializeCore';
import Reactotron from 'reactotron-react-native';

if (__DEV__ && typeof WebSocket !== 'undefined') {
  Reactotron.configure({
    name: 'Smart HRMS Mobile',
  })
    .useReactNative({
      log: false,
      errors: false,
      asyncStorage: false,
      editor: false,
      overlay: false,
      devTools: false,
      networking: true,
    })
    .connect();
}

export default Reactotron;
