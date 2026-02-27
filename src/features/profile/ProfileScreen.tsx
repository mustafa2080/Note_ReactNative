import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Dimensions,
    Image, Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, {
    FadeIn,
    FadeInDown
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore } from '../../store/authStore';
import { useNotesStore } from '../../store/notesStore';
import { COLORS, FONT_SIZE, FONT_WEIGHT, RADIUS, SHADOW, SPACING } from '../../theme';
import { supabase } from '../../utils/supabase';

const { width: SCREEN_W } = Dimensions.get('window');
const COVER_HEIGHT = 200;
const AVATAR_SIZE = 96;

// Stats card component
function StatCard({ value, label, color }: { value: number; label: string; color: string }) {
    const { colors } = useTheme();
    return (
        <View style={[statStyles.card, { backgroundColor: colors.card, borderColor: color + '30' }]}>
            <Text style={[statStyles.value, { color }]}>{value}</Text>
            <Text style={[statStyles.label, { color: colors.textTertiary }]}>{label}</Text>
        </View>
    );
}
const statStyles = StyleSheet.create({
    card: {
        flex: 1, alignItems: 'center', paddingVertical: SPACING.md,
        borderRadius: RADIUS.xl, borderWidth: 1.5,
    },
    value: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.extrabold },
    label: { fontSize: FONT_SIZE.xs, marginTop: 2, fontWeight: FONT_WEIGHT.medium },
});

export const ProfileScreen = () => {
    const insets = useSafeAreaInsets();
    const { colors, isDark } = useTheme();
    const { session, user, signOut, isLoading } = useAuthStore();
    const { notes, getDashboardStats } = useNotesStore();

    const [avatarUri, setAvatarUri] = useState<string | null>(null);
    const [displayName, setDisplayName] = useState('');
    const [editingName, setEditingName] = useState(false);
    const [nameInput, setNameInput] = useState('');
    const [savingName, setSavingName] = useState(false);
    const [uploadingAvatar, setUploadingAvatar] = useState(false);
    const [showImageModal, setShowImageModal] = useState(false);

    const stats = getDashboardStats();
    const totalNotes = stats.total;
    const pinnedNotes = stats.pinned;
    const archivedNotes = stats.archived;
    const thisMonthNotes = stats.thisMonth;

    // Load profile on mount
    useEffect(() => {
        if (user) {
            const name = user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'User';
            setDisplayName(name);
            setNameInput(name);
            // Load avatar from Supabase metadata
            const avatarUrl = user.user_metadata?.avatar_url;
            if (avatarUrl) setAvatarUri(avatarUrl);
        }
    }, [user]);

    const getInitials = () => {
        if (!displayName) return '?';
        const parts = displayName.trim().split(' ');
        if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
        return displayName[0].toUpperCase();
    };

    const handlePickAvatar = async (useCamera: boolean) => {
        setShowImageModal(false);
        const permFn = useCamera
            ? ImagePicker.requestCameraPermissionsAsync
            : ImagePicker.requestMediaLibraryPermissionsAsync;
        const perm = await permFn();
        if (!perm.granted) {
            Alert.alert('Permission required', 'Please allow access in settings.');
            return;
        }
        const result = useCamera
            ? await ImagePicker.launchCameraAsync({ quality: 0.7, allowsEditing: true, aspect: [1, 1] })
            : await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7, allowsEditing: true, aspect: [1, 1] });

        if (!result.canceled && result.assets.length > 0) {
            const uri = result.assets[0].uri;
            setAvatarUri(uri);
            await uploadAvatar(uri);
        }
    };

    const uploadAvatar = async (uri: string) => {
        if (!user) return;
        setUploadingAvatar(true);
        try {
            // Update user metadata in Supabase with the local URI (for a full implementation,
            // you'd upload to Supabase Storage and store the public URL)
            const { error } = await supabase.auth.updateUser({
                data: { avatar_url: uri },
            });
            if (error) throw error;
        } catch (e: any) {
            Alert.alert('Error', e.message ?? 'Could not update avatar');
        } finally {
            setUploadingAvatar(false);
        }
    };

    const handleSaveName = async () => {
        const trimmed = nameInput.trim();
        if (!trimmed) return;
        setSavingName(true);
        try {
            const { error } = await supabase.auth.updateUser({
                data: { full_name: trimmed },
            });
            if (error) throw error;
            setDisplayName(trimmed);
            setEditingName(false);
        } catch (e: any) {
            Alert.alert('Error', e.message ?? 'Could not update name');
        } finally {
            setSavingName(false);
        }
    };

    const handleSignOut = () => {
        Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Sign Out', style: 'destructive',
                onPress: async () => {
                    await signOut();
                    router.replace('/login');
                },
            },
        ]);
    };

    if (!session || !user) {
        return (
            <View style={[styles.centered, { backgroundColor: colors.background }]}>
                <Ionicons name="person-circle-outline" size={80} color={colors.textTertiary} />
                <Text style={[styles.notSignedText, { color: colors.textSecondary }]}>You are not signed in</Text>
                <TouchableOpacity style={[styles.signInBtn, { backgroundColor: colors.primary }]} onPress={() => router.replace('/login')}>
                    <Text style={styles.signInBtnText}>Sign In</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
            >
                {/* Cover / Hero */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.coverContainer}>
                    <View style={[styles.cover, { backgroundColor: colors.primary }]}>
                        {/* Decorative circles */}
                        <View style={styles.coverCircle1} />
                        <View style={styles.coverCircle2} />
                        <View style={styles.coverCircle3} />
                    </View>

                    {/* Avatar */}
                    <View style={[styles.avatarWrapper, { borderColor: colors.background }]}>
                        <TouchableOpacity
                            style={[styles.avatarContainer, { backgroundColor: colors.primary + 'CC' }]}
                            onPress={() => setShowImageModal(true)}
                            activeOpacity={0.85}
                        >
                            {avatarUri ? (
                                <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
                            ) : (
                                <Text style={styles.avatarInitials}>{getInitials()}</Text>
                            )}

                            {/* Camera badge */}
                            <View style={[styles.cameraBadge, { backgroundColor: colors.primary, borderColor: colors.background }]}>
                                {uploadingAvatar
                                    ? <ActivityIndicator size="small" color="#fff" />
                                    : <Ionicons name="camera" size={13} color="#fff" />
                                }
                            </View>
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* Name & Email */}
                <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.nameSection}>
                    {editingName ? (
                        <View style={styles.nameEditRow}>
                            <TextInput
                                style={[styles.nameInput, { color: colors.textPrimary, borderColor: colors.primary, backgroundColor: colors.card }]}
                                value={nameInput}
                                onChangeText={setNameInput}
                                autoFocus
                                onSubmitEditing={handleSaveName}
                                returnKeyType="done"
                            />
                            <TouchableOpacity onPress={handleSaveName} disabled={savingName} style={[styles.nameEditBtn, { backgroundColor: colors.primary }]}>
                                {savingName
                                    ? <ActivityIndicator size="small" color="#fff" />
                                    : <Ionicons name="checkmark" size={18} color="#fff" />
                                }
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => { setEditingName(false); setNameInput(displayName); }} style={[styles.nameEditBtn, { backgroundColor: colors.border }]}>
                                <Ionicons name="close" size={18} color={colors.textSecondary} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity style={styles.nameRow} onPress={() => setEditingName(true)}>
                            <Text style={[styles.displayName, { color: colors.textPrimary }]}>{displayName}</Text>
                            <Ionicons name="pencil" size={15} color={colors.textTertiary} style={{ marginLeft: 6, marginTop: 2 }} />
                        </TouchableOpacity>
                    )}

                    <Text style={[styles.emailText, { color: colors.textTertiary }]}>{user.email}</Text>

                    {/* Member badge */}
                    <View style={[styles.memberBadge, { backgroundColor: colors.primary + '18', borderColor: colors.primary + '40' }]}>
                        <Ionicons name="star" size={12} color={colors.primary} />
                        <Text style={[styles.memberText, { color: colors.primary }]}>
                            Member since {new Date(user.created_at).toLocaleDateString('en', { month: 'long', year: 'numeric' })}
                        </Text>
                    </View>
                </Animated.View>

                {/* Stats */}
                <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.statsSection}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>NOTES OVERVIEW</Text>
                    <View style={styles.statsGrid}>
                        <StatCard value={totalNotes} label="Total" color={colors.primary} />
                        <StatCard value={pinnedNotes} label="Pinned" color={COLORS.warning} />
                        <StatCard value={archivedNotes} label="Archived" color={COLORS.info} />
                        <StatCard value={thisMonthNotes} label="This Month" color={COLORS.success} />
                    </View>
                </Animated.View>

                {/* Account Info */}
                <Animated.View entering={FadeInDown.delay(300).springify()} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>ACCOUNT</Text>

                    <InfoRow icon="mail-outline" label="Email" value={user.email ?? '—'} colors={colors} />
                    <View style={[styles.divider, { backgroundColor: colors.border }]} />
                    <InfoRow icon="shield-checkmark-outline" label="Status"
                        value={user.email_confirmed_at ? 'Verified ✓' : 'Not verified'}
                        valueColor={user.email_confirmed_at ? COLORS.success : COLORS.warning}
                        colors={colors}
                    />
                    <View style={[styles.divider, { backgroundColor: colors.border }]} />
                    <InfoRow icon="time-outline" label="Last Sign In"
                        value={user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                        colors={colors}
                    />
                </Animated.View>

                {/* Actions */}
                <Animated.View entering={FadeInDown.delay(400).springify()} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                    <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>ACTIONS</Text>

                    <TouchableOpacity style={styles.actionRow} onPress={() => setEditingName(true)}>
                        <View style={[styles.actionIcon, { backgroundColor: colors.primary + '18' }]}>
                            <Ionicons name="person-outline" size={18} color={colors.primary} />
                        </View>
                        <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>Edit Display Name</Text>
                        <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
                    </TouchableOpacity>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <TouchableOpacity style={styles.actionRow} onPress={() => setShowImageModal(true)}>
                        <View style={[styles.actionIcon, { backgroundColor: COLORS.info + '18' }]}>
                            <Ionicons name="image-outline" size={18} color={COLORS.info} />
                        </View>
                        <Text style={[styles.actionLabel, { color: colors.textPrimary }]}>Change Profile Photo</Text>
                        <Ionicons name="chevron-forward" size={16} color={colors.textTertiary} />
                    </TouchableOpacity>

                    <View style={[styles.divider, { backgroundColor: colors.border }]} />

                    <TouchableOpacity style={styles.actionRow} onPress={handleSignOut}>
                        <View style={[styles.actionIcon, { backgroundColor: COLORS.danger + '18' }]}>
                            <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
                        </View>
                        <Text style={[styles.actionLabel, { color: COLORS.danger }]}>Sign Out</Text>
                        <Ionicons name="chevron-forward" size={16} color={COLORS.danger + '80'} />
                    </TouchableOpacity>
                </Animated.View>
            </ScrollView>

            {/* Image picker modal */}
            <Modal visible={showImageModal} transparent animationType="slide" onRequestClose={() => setShowImageModal(false)}>
                <Pressable style={styles.modalOverlay} onPress={() => setShowImageModal(false)}>
                    <Pressable onPress={() => { }} style={[styles.modalSheet, { backgroundColor: colors.surface }]}>
                        <View style={[styles.modalHandle, { backgroundColor: colors.border }]} />
                        <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Change Profile Photo</Text>

                        <TouchableOpacity style={[styles.modalOption, { borderColor: colors.border }]} onPress={() => handlePickAvatar(true)}>
                            <View style={[styles.modalOptionIcon, { backgroundColor: colors.primary + '18' }]}>
                                <Ionicons name="camera-outline" size={22} color={colors.primary} />
                            </View>
                            <Text style={[styles.modalOptionText, { color: colors.textPrimary }]}>Take Photo</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.modalOption, { borderColor: colors.border }]} onPress={() => handlePickAvatar(false)}>
                            <View style={[styles.modalOptionIcon, { backgroundColor: COLORS.info + '18' }]}>
                                <Ionicons name="image-outline" size={22} color={COLORS.info} />
                            </View>
                            <Text style={[styles.modalOptionText, { color: colors.textPrimary }]}>Choose from Gallery</Text>
                        </TouchableOpacity>

                        {avatarUri && (
                            <TouchableOpacity
                                style={[styles.modalOption, { borderColor: colors.border }]}
                                onPress={() => { setAvatarUri(null); uploadAvatar(''); setShowImageModal(false); }}
                            >
                                <View style={[styles.modalOptionIcon, { backgroundColor: COLORS.danger + '18' }]}>
                                    <Ionicons name="trash-outline" size={22} color={COLORS.danger} />
                                </View>
                                <Text style={[styles.modalOptionText, { color: COLORS.danger }]}>Remove Photo</Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity style={[styles.cancelBtn, { backgroundColor: colors.border }]} onPress={() => setShowImageModal(false)}>
                            <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Cancel</Text>
                        </TouchableOpacity>
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    );
};

// Helper component for info rows
function InfoRow({ icon, label, value, valueColor, colors }: { icon: string; label: string; value: string; valueColor?: string; colors: any }) {
    return (
        <View style={styles.infoRow}>
            <Ionicons name={icon as any} size={18} color={colors.textTertiary} style={{ width: 24 }} />
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>{label}</Text>
            <Text style={[styles.infoValue, { color: valueColor ?? colors.textPrimary }]} numberOfLines={1}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: SPACING.md },
    notSignedText: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.medium },
    signInBtn: { paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, borderRadius: RADIUS.lg },
    signInBtnText: { color: '#fff', fontWeight: FONT_WEIGHT.bold, fontSize: FONT_SIZE.base },

    // Cover
    coverContainer: { position: 'relative', marginBottom: AVATAR_SIZE / 2 + SPACING.sm },
    cover: {
        height: COVER_HEIGHT,
        overflow: 'hidden',
    },
    coverCircle1: {
        position: 'absolute', width: 260, height: 260, borderRadius: 130,
        backgroundColor: 'rgba(255,255,255,0.07)', top: -80, right: -60,
    },
    coverCircle2: {
        position: 'absolute', width: 180, height: 180, borderRadius: 90,
        backgroundColor: 'rgba(255,255,255,0.05)', top: 60, left: -40,
    },
    coverCircle3: {
        position: 'absolute', width: 100, height: 100, borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.08)', bottom: 20, right: 80,
    },

    // Avatar
    avatarWrapper: {
        position: 'absolute', bottom: -AVATAR_SIZE / 2,
        left: SPACING.lg, borderRadius: RADIUS.full,
        borderWidth: 4, zIndex: 10,
        ...SHADOW.lg,
    },
    avatarContainer: {
        width: AVATAR_SIZE, height: AVATAR_SIZE, borderRadius: RADIUS.full,
        justifyContent: 'center', alignItems: 'center', overflow: 'hidden',
    },
    avatarImage: { width: AVATAR_SIZE, height: AVATAR_SIZE, borderRadius: RADIUS.full },
    avatarInitials: { fontSize: 36, fontWeight: FONT_WEIGHT.bold, color: '#fff' },
    cameraBadge: {
        position: 'absolute', bottom: 4, right: 4,
        width: 26, height: 26, borderRadius: RADIUS.full,
        justifyContent: 'center', alignItems: 'center',
        borderWidth: 2,
    },

    // Name section
    nameSection: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.sm, gap: SPACING.xs },
    nameRow: { flexDirection: 'row', alignItems: 'center' },
    displayName: { fontSize: FONT_SIZE.xxl, fontWeight: FONT_WEIGHT.extrabold },
    nameEditRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
    nameInput: {
        flex: 1, fontSize: FONT_SIZE.xl, fontWeight: FONT_WEIGHT.bold,
        borderWidth: 1.5, borderRadius: RADIUS.lg,
        paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm,
    },
    nameEditBtn: {
        width: 38, height: 38, borderRadius: RADIUS.md,
        justifyContent: 'center', alignItems: 'center',
    },
    emailText: { fontSize: FONT_SIZE.sm },
    memberBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 5,
        alignSelf: 'flex-start', paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs, borderRadius: RADIUS.full, borderWidth: 1,
        marginTop: SPACING.xs,
    },
    memberText: { fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.semibold },

    // Stats
    statsSection: { paddingHorizontal: SPACING.base, marginTop: SPACING.lg, gap: SPACING.sm },
    statsGrid: { flexDirection: 'row', gap: SPACING.sm },
    sectionTitle: {
        fontSize: FONT_SIZE.xs, fontWeight: FONT_WEIGHT.bold,
        letterSpacing: 0.8, marginBottom: SPACING.xs,
    },

    // Card
    card: {
        marginHorizontal: SPACING.base, marginTop: SPACING.base,
        borderRadius: RADIUS.xl, borderWidth: StyleSheet.hairlineWidth,
        padding: SPACING.base, gap: SPACING.sm,
    },
    divider: { height: StyleSheet.hairlineWidth, marginVertical: SPACING.xs },

    // Info rows
    infoRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, paddingVertical: SPACING.xs },
    infoLabel: { fontSize: FONT_SIZE.sm, width: 100 },
    infoValue: { flex: 1, fontSize: FONT_SIZE.sm, fontWeight: FONT_WEIGHT.medium, textAlign: 'right' },

    // Action rows
    actionRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md, paddingVertical: SPACING.sm },
    actionIcon: { width: 36, height: 36, borderRadius: RADIUS.md, justifyContent: 'center', alignItems: 'center' },
    actionLabel: { flex: 1, fontSize: FONT_SIZE.base },

    // Modal
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalSheet: {
        borderTopLeftRadius: RADIUS.xl * 1.5, borderTopRightRadius: RADIUS.xl * 1.5,
        padding: SPACING.lg, gap: SPACING.sm, paddingBottom: SPACING.xxl,
    },
    modalHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: SPACING.sm },
    modalTitle: { fontSize: FONT_SIZE.lg, fontWeight: FONT_WEIGHT.bold, marginBottom: SPACING.xs },
    modalOption: {
        flexDirection: 'row', alignItems: 'center', gap: SPACING.md,
        paddingVertical: SPACING.md, borderBottomWidth: StyleSheet.hairlineWidth,
    },
    modalOptionIcon: { width: 42, height: 42, borderRadius: RADIUS.md, justifyContent: 'center', alignItems: 'center' },
    modalOptionText: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.medium },
    cancelBtn: { padding: SPACING.md, borderRadius: RADIUS.lg, alignItems: 'center', marginTop: SPACING.sm },
    cancelBtnText: { fontSize: FONT_SIZE.base, fontWeight: FONT_WEIGHT.semibold },
});
