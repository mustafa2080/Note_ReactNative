import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import i18n from '../src/localization';
import { useNotesStore } from '../src/store/notesStore';
import { useTheme } from '../src/hooks/useTheme';
import 'react-native-reanimated';

function AppInitializer({ children }: { children: React.ReactNode }) {
  const initialize = useNotesStore((state) => state.initialize);
  const isInitialized = useNotesStore((state) => state.isInitialized);
  const settings = useNotesStore((state) => state.settings);

  useEffect(() => {
    initialize();
  }, []);

  useEffect(() => {
    if (isInitialized) {
      i18n.changeLanguage(settings.language);
    }
  }, [isInitialized, settings.language]);

  return <>{children}</>;
}

function RootNavigator() {
  const { isDark } = useTheme();

  return (
    <>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="note/[id]"
          options={{ headerShown: false, animation: 'slide_from_bottom', presentation: 'modal' }}
        />
        <Stack.Screen name="modal" options={{ headerShown: false, presentation: 'modal' }} />
      </Stack>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* initialWindowMetrics ضروري مع edgeToEdgeEnabled عشان
          يحسب الـ insets صح من أول render على Android */}
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <I18nextProvider i18n={i18n}>
          <AppInitializer>
            <RootNavigator />
          </AppInitializer>
        </I18nextProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
