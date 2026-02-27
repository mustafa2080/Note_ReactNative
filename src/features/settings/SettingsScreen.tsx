import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Switch, Alert, ActivityIndicator, TextInput, Modal as RNModal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useNotesStore } from '../../store/notesStore';
import { useTheme } from '../../hooks/useTheme';
import { authService } from '../../services/firebase/auth';
import { syncService } from '../../services/firebase/sync';
import { scheduleDailyMotivation, cancelDailyMotivation, requestNotificationPermission } from '../../services/notifications';
import { SPACING, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW, COLORS } from '../../theme';
import { AppSettings } from '../../types';
import i18n from '../../localization';
import { I18nManager } from 'react-native';

const ACCENT_COLORS = ['#5B67F1', '#EF4444', '#22C55E', '#FFB547', '#8B5CF6', '#06B6D4', '#EC4899', '#F97316'];

interface SettingRowProps {
  icon: string;
  iconColor?: string;
  label: string;
  description?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  danger?: boolean;
}

function SettingRow({ icon, iconColor, label, description, right, onPress, danger }: SettingRowProps) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      disabled={!onPress && !right}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View style={[styles.rowIcon, { backgroundColor: (iconColor ?? colors.primary) + '18' }]}>
        <Ionicons name={icon as any} size={18} color={iconColor ?? colors.primary} />
      </View>
      <View style={styles.rowContent}>
        <Text style={[styles.rowLabel, { color: danger ? colors.danger : colors.textPrimary }]}>{label}</Text>
        {description && <Text style={[styles.rowDesc, { color: colors.textTertiary }]}>{description}</Text>}
      </View>
      {right ?? (onPress && <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />)}
    </TouchableOpacity>
  );
}

function SectionHeader({ title }: { title: string }) {
  const { colors } = useTheme();
  return (
    <Text style={[styles.sectionHeader, { color: colors.textTertiary }]}>{title.toUpperCase()}</Text>
  );
}

export const SettingsScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const { settings, updateSettings, notes, loadNotes } = useNotesStore();

  const [user, setUser] = useState(authService.getCurrentUser());
  const [isSyncing, setIsSyncing] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  useEffect(() => {
    LocalAuthentication.hasHardwareAsync().then(setBiometricAvailable);
    const unsub = authService.onAuthStateChanged(setUser);
    return unsub;
  }, []);

  const handleTheme = (theme: AppSettings['theme']) => {
    updateSettings({ theme });
  };

  const handleLanguage = async (lang: AppSettings['language']) => {
    await i18n.changeLanguage(lang);
    I18nManager.allowRTL(lang === 'ar');
    I18nManager.forceRTL(lang === 'ar');
    updateSettings({ language: lang });
  };

  const handleAccentColor = (color: string) => {
    updateSettings({ accentColor: color });
  };

  const handleBiometric = async (val: boolean) => {
    if (val) {
      const result = await LocalAuthentication.authenticateAsync({ promptMessage: 'Authenticate to enable biometric lock' });
      if (!result.success) return;
    }
    updateSettings({ biometricEnabled: val });
  };

  const handleDailyReminder = async (val: boolean) => {
    if (val) {
      const granted = await requestNotificationPermission();
      if (!granted) {
        Alert.alert('Permission denied', 'Please allow notifications in settings.');
        return;
      }
      const [h, m] = settings.dailyReminderTime.split(':').map(Number);
      await scheduleDailyMotivation(h, m);
    } else {
      await cancelDailyMotivation();
    }
    updateSettings({ dailyReminderEnabled: val });
  };

  const handleSync = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setIsSyncing(true);
    try {
      const merged = await syncService.syncAll(user.uid, notes);
      Alert.alert('✅ Sync complete', `${merged.length} notes synced.`);
      await loadNotes();
    } catch (e: any) {
      Alert.alert('Sync failed', e.message);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSignOut = async () => {
    Alert.alert('Sign Out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out', style: 'destructive', onPress: async () => {
          await authService.signOut();
          setUser(null);
        },
      },
    ]);
  };

  const handleAuth = async () => {
    if (!email.trim() || !password.trim()) {
      setAuthError('Email and password are required.');
      return;
    }
    setAuthLoading(true);
    setAuthError('');
    try {
      let loggedIn;
      if (authMode === 'register') {
        if (!displayName.trim()) { setAuthError('Name is required.'); setAuthLoading(false); return; }
        loggedIn = await authService.register(email.trim(), password, displayName.trim());
      } else {
        loggedIn = await authService.login(email.trim(), password);
      }
      setUser(loggedIn);
      setShowAuthModal(false);
      setEmail(''); setPassword(''); setDisplayName('');
    } catch (e: any) {
      setAuthError(e.message ?? 'Authentication failed');
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <>
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.springify()}
          style={[styles.header, { paddingTop: insets.top + SPACING.base, backgroundColor: colors.surface, borderBottomColor: colors.border }]}
        >
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Settings</Text>
        </Animated.View>

        {/* Profile card */}
        <Animated.View entering={FadeInDown.delay(50).springify()} style={[styles.profileCard, { backgroundColor: colors.card }, SHADOW.md]}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0)?.toUpperCase() ?? user?.email?.charAt(0)?.toUpperCase() ?? '?'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.textPrimary }]}>
              {user?.displayName ?? 'Guest User'}
            </Text>
            <Text style={[styles.profileEmail, { color: colors.textTertiary }]}>
              {user?.email ?? 'Not signed in'}
            </Text>
          </View>
          {!user && (
            <TouchableOpacity
              style={[styles.signInBtn, { backgroundColor: colors.primary }]}
              onPress={() => setShowAuthModal(true)}
            >
              <Text style={styles.signInBtnText}>Sign In</Text>
            </TouchableOpacity>
          )}
        </Animated.View>

        <View style={styles.body}>
          {/* Appearance */}
          <Animated.View entering={FadeInDown.delay(100).springify()} style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SectionHeader title="Appearance" />

            <Text style={[styles.subLabel, { color: colors.textSecondary }]}>Theme</Text>
            <View style={styles.segmented}>
              {(['light', 'dark', 'system'] as const).map(t => (
                <TouchableOpacity
                  key={t}
                  style={[styles.segment, settings.theme === t && { backgroundColor: colors.primary }]}
                  onPress={() => handleTheme(t)}
                >
                  <Ionicons
                    name={t === 'light' ? 'sunny' : t === 'dark' ? 'moon' : 'phone-portrait'}
                    size={14}
                    color={settings.theme === t ? '#fff' : colors.textSecondary}
                  />
                  <Text style={[styles.segmentText, { color: settings.theme === t ? '#fff' : colors.textSecondary }]}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <Text style={[styles.subLabel, { color: colors.textSecondary }]}>Language</Text>
            <View style={styles.langRow}>
              {(['en', 'ar'] as const).map(lang => (
                <TouchableOpacity
                  key={lang}
                  style={[styles.langBtn, settings.language === lang && { backgroundColor: colors.primary, borderColor: colors.primary }, { borderColor: colors.border }]}
                  onPress={() => handleLanguage(lang)}
                >
                  <Text style={[styles.langText, { color: settings.language === lang ? '#fff' : colors.textPrimary }]}>
                    {lang === 'en' ? '🇺🇸 English' : '🇸🇦 العربية'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[styles.divider, { backgroundColor: colors.border }]} />

            <Text style={[styles.subLabel, { color: colors.textSecondary }]}>Accent Color</Text>
            <View style={styles.colorRow}>
              {ACCENT_COLORS.map(c => (
                <TouchableOpacity
                  key={c}
                  style={[styles.colorSwatch, { backgroundColor: c }, settings.accentColor === c && styles.selectedSwatch]}
                  onPress={() => handleAccentColor(c)}
                >
                  {settings.accentColor === c && (
                    <Ionicons name="checkmark" size={14} color="#fff" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Security */}
          <Animated.View entering={FadeInDown.delay(200).springify()} style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SectionHeader title="Security" />
            {biometricAvailable && (
              <SettingRow
                icon="finger-print"
                iconColor={COLORS.success}
                label="Biometric Lock"
                description="Use fingerprint or Face ID to unlock"
                right={
                  <Switch
                    value={settings.biometricEnabled}
                    onValueChange={handleBiometric}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#fff"
                  />
                }
              />
            )}
          </Animated.View>

          {/* Notifications */}
          <Animated.View entering={FadeInDown.delay(250).springify()} style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SectionHeader title="Notifications" />
            <SettingRow
              icon="notifications"
              iconColor={COLORS.warning}
              label="Daily Reminder"
              description="Receive a daily motivation notification at 9:00 AM"
              right={
                <Switch
                  value={settings.dailyReminderEnabled}
                  onValueChange={handleDailyReminder}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#fff"
                />
              }
            />
          </Animated.View>

          {/* Account & Sync */}
          <Animated.View entering={FadeInDown.delay(300).springify()} style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SectionHeader title="Account & Sync" />
            <SettingRow
              icon="cloud-upload"
              iconColor={colors.primary}
              label={isSyncing ? 'Syncing...' : 'Sync Notes'}
              description={user ? `Signed in as ${user.email}` : 'Sign in to sync your notes'}
              onPress={handleSync}
              right={isSyncing ? <ActivityIndicator size="small" color={colors.primary} /> : undefined}
            />
            {user && (
              <SettingRow
                icon="log-out"
                iconColor={COLORS.danger}
                label="Sign Out"
                onPress={handleSignOut}
                danger
              />
            )}
          </Animated.View>

          {/* About */}
          <Animated.View entering={FadeInDown.delay(350).springify()} style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <SectionHeader title="About" />
            <SettingRow icon="information-circle" label="MemoMaster Pro" description="Version 1.0.0" />
            <SettingRow icon="code-slash" label="Built with Expo + TypeScript" description="Clean architecture · Offline-first" />
          </Animated.View>
        </View>
      </ScrollView>

      {/* Auth Modal */}
      <RNModal visible={showAuthModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                {authMode === 'login' ? 'Sign In' : 'Create Account'}
              </Text>
              <TouchableOpacity onPress={() => { setShowAuthModal(false); setAuthError(''); }}>
                <Ionicons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {authMode === 'register' && (
              <TextInput
                style={[styles.authInput, { color: colors.textPrimary, backgroundColor: colors.card, borderColor: colors.border }]}
                placeholder="Full name"
                placeholderTextColor={colors.textTertiary}
                value={displayName}
                onChangeText={setDisplayName}
              />
            )}
            <TextInput
              style={[styles.authInput, { color: colors.textPrimary, backgroundColor: colors.card, borderColor: colors.border }]}
              placeholder="Email"
              placeholderTextColor={colors.textTertiary}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={[styles.authInput, { color: colors.textPrimary, backgroundColor: colors.card, borderColor: colors.border }]}
              placeholder="Password"
              placeholderTextColor={colors.textTertiary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            {authError !== '' && (
              <Text style={[styles.authError, { color: colors.danger }]}>{authError}</Text>
            )}

            <TouchableOpacity
              style={[styles.authBtn, { backgroundColor: colors.primary }]}
              onPress={handleAuth}
              disabled={authLoading}
            >
              {authLoading
                ? <ActivityIndicator color="#fff" />
                : <Text style={styles.authBtnText}>{authMode === 'login' ? 'Sign In' : 'Create Account'}</Text>
              }
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { setAuthMode(m => m === 'login' ? 'register' : 'login'); setAuthError(''); }}>
              <Text style={[styles.authSwitch, { color: colors.primary }]}>
                {authMode === 'login' ? "Don't have an account? Register" : 'Already have an account? Sign In'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </RNModal>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: SPACING.base,
    paddingBottom: SPACING.base,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: { fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.extrabold },
  profileCard: {
    margin: SPACING.base,
    borderRadius: RADIUS.xl,
    padding: SPACING.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatar: {
    width: 52, height: 52, borderRadius: RADIUS.full,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { color: '#fff', fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold },
  profileInfo: { flex: 1 },
  profileName: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.semibold },
  profileEmail: { fontSize: FONT_SIZE.sm, marginTop: 2 },
  signInBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.md,
  },
  signInBtnText: { color: '#fff', fontWeight: FONT_WEIGHT.semibold, fontSize: FONT_SIZE.sm },
  body: { paddingHorizontal: SPACING.base, gap: SPACING.base, paddingTop: 0 },
  section: {
    borderRadius: RADIUS.xl,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    padding: SPACING.base,
    gap: SPACING.sm,
  },
  sectionHeader: {
    fontSize: FONT_SIZE.xs,
    fontWeight: FONT_WEIGHT.bold,
    letterSpacing: 0.8,
    marginBottom: SPACING.xs,
  },
  subLabel: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  segmented: { flexDirection: 'row', gap: SPACING.xs },
  segment: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: SPACING.sm, borderRadius: RADIUS.md, gap: 4,
    backgroundColor: 'rgba(0,0,0,0.04)',
  },
  segmentText: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  divider: { height: StyleSheet.hairlineWidth },
  langRow: { flexDirection: 'row', gap: SPACING.sm },
  langBtn: {
    flex: 1, paddingVertical: SPACING.sm, borderRadius: RADIUS.md,
    alignItems: 'center', borderWidth: 1,
  },
  langText: { fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
  colorRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  colorSwatch: {
    width: 34, height: 34, borderRadius: RADIUS.full,
    justifyContent: 'center', alignItems: 'center',
  },
  selectedSwatch: { borderWidth: 2.5, borderColor: '#fff', ...SHADOW.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, paddingVertical: SPACING.sm },
  rowIcon: { width: 36, height: 36, borderRadius: RADIUS.md, justifyContent: 'center', alignItems: 'center' },
  rowContent: { flex: 1 },
  rowLabel: { fontSize: FONT_SIZE.base },
  rowDesc: { fontSize: FONT_SIZE.xs, marginTop: 2 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
  modalCard: {
    borderTopLeftRadius: RADIUS.xl * 1.5,
    borderTopRightRadius: RADIUS.xl * 1.5,
    padding: SPACING.lg,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  modalTitle: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold },
  authInput: {
    borderWidth: 1, borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm + 2,
    fontSize: FONT_SIZE.base,
  },
  authError: { fontSize: FONT_SIZE.sm, textAlign: 'center' },
  authBtn: { paddingVertical: SPACING.md, borderRadius: RADIUS.lg, alignItems: 'center' },
  authBtnText: { color: '#fff', fontWeight: FONT_WEIGHT.bold, fontSize: FONT_SIZE.base },
  authSwitch: { textAlign: 'center', fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium },
});
