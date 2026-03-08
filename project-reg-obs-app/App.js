import * as React from 'react';
import './src/styles';
import { NavigationContainer, createNavigationContainerRef, CommonActions } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AccountProvider } from './src/context/AccountContext';
import RootNavigator from './src/screens/RootNavigator';

export const navigationRef = createNavigationContainerRef();

export function resetToScreen(name) {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name }] })
    );
  }
}

function App() {
  return (
    <SafeAreaProvider>
      <AccountProvider>
        <NavigationContainer ref={navigationRef}>
          <RootNavigator />
        </NavigationContainer>
      </AccountProvider>
    </SafeAreaProvider>
  );
}

export default App;
