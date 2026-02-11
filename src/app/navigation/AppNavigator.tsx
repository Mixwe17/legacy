import React from 'react';
import {NavigationContainer, DefaultTheme} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTranslation} from 'react-i18next';

import {RootStackParamList} from '@/app/navigation/types';
import {CustomerDetailScreen} from '@/features/customers/screens/CustomerDetailScreen';
import {HomeScreen} from '@/features/customers/screens/HomeScreen';
import {colors} from '@/theme/colors';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.card,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.brand,
  },
};

export function AppNavigator(): React.JSX.Element {
  const {t} = useTranslation();

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTitleStyle: {
            fontWeight: '700',
          },
        }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{title: t('customers')}} />
        <Stack.Screen
          name="CustomerDetail"
          component={CustomerDetailScreen}
          options={{title: t('customerDetail')}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
