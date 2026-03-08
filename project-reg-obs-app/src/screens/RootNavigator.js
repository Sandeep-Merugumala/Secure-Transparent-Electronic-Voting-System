import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAccounts } from '../context/AccountContext';
import { View, ActivityIndicator } from 'react-native';

import LandingScreen from './LandingScreen';
import LoginScreen from './LoginScreen';
import DashboardScreen from './DashboardScreen';
import RegisterScreen from './RegisterScreen';
import TrackStatusScreen from './TrackStatusScreen';
import ProfileScreen from './ProfileScreen';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
    const { isReady, accounts } = useAccounts();

    if (!isReady) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F8FAFC' }}>
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    const initialRoute = accounts.length > 0 ? 'Dashboard' : 'Landing';

    return (
        <Stack.Navigator
            screenOptions={{ headerShown: false, animation: 'fade' }}
            initialRouteName={initialRoute}
        >
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{ gestureEnabled: false }}
            />
            <Stack.Screen
                name="Profile"
                component={ProfileScreen}
                options={{ headerShown: false, presentation: 'modal' }}
            />
            <Stack.Screen name="TrackStatus" component={TrackStatusScreen} />
        </Stack.Navigator>
    );
};

export default RootNavigator;
