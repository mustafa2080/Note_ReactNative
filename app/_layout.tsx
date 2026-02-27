import { useEffect } from 'react';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import i18n from '../src/localization';
import { useNotesStore } from '../src/store/notesStore';
import { useAuthStore } from '../src/store/authStore';
import { useTheme } from '../src/hooks/useTheme';
import 'react-native-reanimated';

function AppInitializer({ children }: { children: React.ReactNode }) {
  const initNotes = useNotesStore((state) => state.initialize);
  const isNotesInitialized = useNotesStore((state) => state.isInitialized);
  const settings = useNotesStore((state) => state.settings);

  const initAuth = useAuthStore((state) => state.initialize);
  const isAuthInitialized = useAuthStore((state) => state.isInitialized);
  const session = useAuthStore((state) => state.session);

  // تهيئة الـ Auth أولاً
  useEffect(() => {
    initAuth();
  }, []);

  // بعد معرفة حالة الـ session نبدأ تهيئة الـ notes ونعمل redirect
  useEffect(() => {
    if (!isAuthInitialized) return;

    if (session) {
      initNotes();
      router.replace('/(tabs)');
    } else {
      router.replace('/login');
    }
  }, [isAuthInitialized, session]);

  useEffect(() => {
    if (isNotesInitialized) {
      i18n.changeLanguage(settings.language);
    }
  }, [isNotesInitialized, settings.language]);

  return <>{children}</>;
}

function RootNavigator() {
  const { isDark } = useTheme();

  return (
    <>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        {/* Auth screens */}
        <Stack.Screen name="login" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="register" options={{ headerShown: false, animation: 'slide_from_right' }} />

        {/* App screens */}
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
