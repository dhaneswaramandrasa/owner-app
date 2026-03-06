import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { HariIniScreen } from '@/screens/HariIniScreen';
import { UangScreen } from '@/screens/UangScreen';
import { PelangganScreen } from '@/screens/PelangganScreen';
import { TimTokoScreen } from '@/screens/TimTokoScreen';
import { AksiScreen } from '@/screens/AksiScreen';
import { MainTabParamList } from '@/types/navigation.types';
import { colors } from '@/theme/colors';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TabIcon = ({ icon, focused }: { icon: string; focused: boolean }) => (
  <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{icon}</Text>
);

export const MainTabNavigator: React.FC = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.tabInactive,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
        borderTopWidth: 1,
        height: 70,
        paddingBottom: 10,
        paddingTop: 6,
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '500',
        marginTop: 2,
      },
    }}
  >
    <Tab.Screen
      name="HariIni"
      component={HariIniScreen}
      options={{
        tabBarLabel: 'Hari Ini',
        tabBarIcon: ({ focused }) => <TabIcon icon="🏠" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Uang"
      component={UangScreen}
      options={{
        tabBarLabel: 'Uang',
        tabBarIcon: ({ focused }) => <TabIcon icon="💳" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Pelanggan"
      component={PelangganScreen}
      options={{
        tabBarLabel: 'Pelanggan',
        tabBarIcon: ({ focused }) => <TabIcon icon="👥" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="TimToko"
      component={TimTokoScreen}
      options={{
        tabBarLabel: 'Tim & Toko',
        tabBarIcon: ({ focused }) => <TabIcon icon="🏪" focused={focused} />,
      }}
    />
    <Tab.Screen
      name="Aksi"
      component={AksiScreen}
      options={{
        tabBarLabel: 'Aksi',
        tabBarIcon: ({ focused }) => <TabIcon icon="✦" focused={focused} />,
      }}
    />
  </Tab.Navigator>
);
