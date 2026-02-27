import { useEffect } from 'react';
<<<<<<< HEAD
import { Stack, router } from 'expo-router';
=======
import { Stack } from 'expo-router';
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, initialWindowMetrics } from 'react-native-safe-area-context';
import { I18nextProvider } from 'react-i18next';
import i18n from '../src/localization';
import { useNotesStore } from '../src/store/notesStore';
<<<<<<< HEAD
import { useAuthStore } from '../src/store/authStore';
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
import { useTheme } from '../src/hooks/useTheme';
import 'react-native-reanimated';

function AppInitializer({ children }: { children: React.ReactNode }) {
<<<<<<< HEAD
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
=======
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
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d

  return <>{children}</>;
}

function RootNavigator() {
  const { isDark } = useTheme();

  return (
    <>
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
<<<<<<< HEAD
        {/* Auth screens */}
        <Stack.Screen name="login" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen name="register" options={{ headerShown: false, animation: 'slide_from_right' }} />

        {/* App screens */}
=======
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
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
<<<<<<< HEAD
=======
      {/* initialWindowMetrics ضروري مع edgeToEdgeEnabled عشان
          يحسب الـ insets صح من أول render على Android */}
>>>>>>> 79cd34db00cf13329b6a330a8f374533c5d4723d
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
