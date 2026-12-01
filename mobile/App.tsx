import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TabBar } from './src/components/TabBar';
import { ToastProvider } from './src/utils/Toast';
import HomeScreen from './src/screen/HomeScreen';
import DiscoverScreen from './src/screen/DiscoverExploreScreen';
import CreateScreen from './src/screen/CreateScreen';
import MarketScreen from './src/screen/MarketScreen';
import ProfileScreen from './src/screen/ProfileScreen';
import { AppThemeProvider, useAppTheme } from './src/theme/AppTheme';

const Tab = createBottomTabNavigator();

function AppNavigation() {
  const { mode, colors } = useAppTheme();
  const baseTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.bg,
      card: colors.navBg,
      text: colors.text,
      border: colors.line,
      primary: colors.accent,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <Tab.Navigator
        tabBar={(props) => <TabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Discover" component={DiscoverScreen} />
        <Tab.Screen name="Create" component={CreateScreen} />
        <Tab.Screen name="Market" component={MarketScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppThemeProvider>
        <ToastProvider>
          <AppNavigation />
        </ToastProvider>
      </AppThemeProvider>
    </SafeAreaProvider>
  );
}
