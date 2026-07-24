import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AccountsScreen from '../screens/AccountsScreen';
import AccountDetail from '../screens/AccountDetail';
import { Account } from '../models/Account';

export type RootStackParamList = {
  Accounts: undefined;
  AccountDetail: { account: Account };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerLargeTitle: false }}>
        <Stack.Screen name="Accounts" component={AccountsScreen} options={{ title: 'Cuentas' }} />
        <Stack.Screen
          name="AccountDetail"
          component={AccountDetail}
          options={{ title: 'Detalle' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
