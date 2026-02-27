<<<<<<< HEAD
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { useAuthStore } from '../../src/store/authStore';
import { FONT_SIZE, FONT_WEIGHT } from '../../src/theme';

function ProfileTabIcon({ color, focused }: { color: string; focused: boolean }) {
  const { user } = useAuthStore();
  const avatarUrl = user?.user_metadata?.avatar_url;

  if (avatarUrl) {
    return (
      <View style={{
        width: 26, height: 26, borderRadius: 13,
        borderWidth: focused ? 2 : 1, borderColor: color,
        overflow: 'hidden',
      }}>
        <Image source={{ uri: avatarUrl }} style={{ width: 26, height: 26 }} />
      </View>
    );
  }
  return <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />;
}

=======
import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/hooks/useTheme';
import { FONT_SIZE, FONT_WEIGHT } from '../../src/theme';

>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
export default function TabLayout() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();

<<<<<<< HEAD
  const bottomPadding = Platform.OS === 'ios'
    ? insets.bottom
    : Math.max(insets.bottom, 8);
=======
  // على Android، insets.bottom بيكون 0 لو gesture nav مش موجود
  // و ~24-48 لو موجود — بنضيف padding كافي في الحالتين
  const bottomPadding = Platform.OS === 'ios'
    ? insets.bottom          // iOS بياخد الـ safe area تلقائي
    : Math.max(insets.bottom, 8);  // Android: على الأقل 8px فوق الـ nav bar
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

  const tabBarHeight = Platform.OS === 'ios'
    ? 50 + insets.bottom
    : 58 + bottomPadding;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: tabBarHeight,
          paddingBottom: bottomPadding,
          paddingTop: 8,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: isDark ? 0.3 : 0.08,
          shadowRadius: 12,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarLabelStyle: {
          fontSize: FONT_SIZE.xs,
          fontWeight: FONT_WEIGHT.medium,
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Notes',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'document-text' : 'document-text-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'bar-chart' : 'bar-chart-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'settings' : 'settings-outline'} size={24} color={color} />
          ),
        }}
      />
<<<<<<< HEAD
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <ProfileTabIcon color={color} focused={focused} />
          ),
        }}
      />
      {/* Hidden: not shown in tab bar */}
      <Tabs.Screen name="explore" options={{ href: null }} />
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
    </Tabs>
  );
}
