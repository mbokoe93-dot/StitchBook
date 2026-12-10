import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import BottomNav, { TabName } from '@/shared/components/BottomNav';
import { signOut } from 'firebase/auth';
import { getFirebaseServices } from '@/shared/config/firebase';
import { useAppData } from '@/shared/data/AppDataContext';

type ProfileDialogState = {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm?: () => void;
};

const ACCOUNT_ITEMS = [
  {
    title: 'Business details',
    subtitle: 'Name, address and contact',
    icon: 'storefront-outline',
  },
  {
    title: 'Measurement templates',
    subtitle: 'Manage your custom fields',
    icon: 'reader-outline',
  },
  {
    title: 'Notifications',
    subtitle: 'Reminders and updates',
    icon: 'notifications-outline',
  },
  {
    title: 'Privacy & security',
    subtitle: 'Password and data controls',
    icon: 'lock-closed-outline',
  },
] as const;

export default function ProfileRoute(): React.JSX.Element {
  const { profile, clients, orders, measurements } = useAppData();
  const [dialog, setDialog] = useState<ProfileDialogState | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSelectTab = (tab: TabName) => {
    if (tab === 'Home') {
      router.push('/homeScreen');
    } else if (tab === 'Clients') {
      router.push('/clientsScreen');
    } else {
      router.replace('/profile');
    }
  };

  const showUnavailableScreen = (screen: string) => {
    setDialog({
      title: `${screen} not available`,
      message: 'This screen has not been connected yet.',
      confirmLabel: 'Got it',
    });
  };

  const handleConfirmedSignOut = async () => {
    setIsSigningOut(true);
    try {
      const { auth } = getFirebaseServices();
      await signOut(auth);
    } catch (error) {
      setDialog({
        title: 'Could not sign out',
        message: error instanceof Error ? error.message : 'Please try again.',
        confirmLabel: 'Got it',
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  const confirmSignOut = () => {
    setDialog({
      title: 'Sign out?',
      message: 'Are you sure you want to sign out?',
      confirmLabel: 'Sign out',
      cancelLabel: 'Cancel',
      destructive: true,
      onConfirm: handleConfirmedSignOut,
    });
  };

  const handleDialogConfirm = () => {
    const onConfirm = dialog?.onConfirm;
    setDialog(null);
    onConfirm?.();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.heading}>My profile</Text>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Settings"
            style={styles.settingsButton}
            activeOpacity={0.75}
            onPress={() => showUnavailableScreen('Settings')}
          >
            <Ionicons name="settings-outline" size={18} color={COLORS.ink} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarInitials}>
                {profile.fullName
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase() ?? '')
                  .join('')}
              </Text>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
              style={styles.editButton}
              activeOpacity={0.75}
              onPress={() => showUnavailableScreen('Profile editing')}
            >
              <Ionicons name="create-outline" size={16} color={COLORS.oxblood} />
            </TouchableOpacity>
          </View>

          <Text style={styles.name}>{profile.fullName || 'Your profile'}</Text>
          <Text style={styles.businessName}>
            {[profile.businessName, profile.city, profile.country]
              .filter(Boolean)
              .join(' · ') || profile.email}
          </Text>

          <View style={styles.stats}>
            {[
              { value: clients.length, label: 'Clients' },
              { value: orders.length, label: 'Orders' },
              { value: measurements.length, label: 'Measurements' },
            ].map((stat, index, stats) => (
              <View
                key={stat.label}
                style={[
                  styles.stat,
                  index !== stats.length - 1 && styles.statDivider,
                ]}
              >
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.accountSection}>
          <Text style={styles.sectionLabel}>ACCOUNT</Text>
          <View style={styles.accountCard}>
            {ACCOUNT_ITEMS.map((item, index) => (
              <TouchableOpacity
                key={item.title}
                accessibilityRole="button"
                style={[
                  styles.accountRow,
                  index !== ACCOUNT_ITEMS.length - 1 && styles.rowDivider,
                ]}
                activeOpacity={0.7}
                onPress={() => {
                  if (item.title === 'Business details') {
                    router.push('/business-details');
                  } else if (item.title === 'Measurement templates') {
                    router.push('/measurement-templates');
                  } else {
                    showUnavailableScreen(item.title);
                  }
                }}
              >
                <View style={styles.accountIcon}>
                  <Ionicons
                    name={item.icon}
                    size={16}
                    color={COLORS.oxblood}
                  />
                </View>
                <View style={styles.accountText}>
                  <Text style={styles.accountTitle}>{item.title}</Text>
                  <Text style={styles.accountSubtitle}>{item.subtitle}</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={COLORS.warmTaupe}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          style={styles.signOutButton}
          activeOpacity={0.75}
          disabled={isSigningOut}
          onPress={confirmSignOut}
        >
          <Ionicons name="log-out-outline" size={16} color={COLORS.oxblood} />
          <Text style={styles.signOutText}>
            {isSigningOut ? 'Signing out...' : 'Sign out'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        transparent
        visible={dialog !== null}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setDialog(null)}
      >
        <View style={styles.dialogBackdrop}>
          <View
            accessibilityRole="alert"
            style={styles.dialogCard}
          >
            <Text style={styles.dialogTitle}>{dialog?.title}</Text>
            <Text style={styles.dialogMessage}>{dialog?.message}</Text>
            <View style={styles.dialogActions}>
              {dialog?.cancelLabel && (
                <TouchableOpacity
                  accessibilityRole="button"
                  style={[styles.dialogButton, styles.cancelButton]}
                  activeOpacity={0.75}
                  onPress={() => setDialog(null)}
                >
                  <Text style={styles.cancelButtonText}>
                    {dialog.cancelLabel}
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                accessibilityRole="button"
                style={[
                  styles.dialogButton,
                  dialog?.destructive
                    ? styles.destructiveButton
                    : styles.confirmButton,
                ]}
                activeOpacity={0.75}
                onPress={handleDialogConfirm}
              >
                <Text
                  style={[
                    styles.confirmButtonText,
                    !dialog?.destructive && styles.confirmButtonTextDark,
                  ]}
                >
                  {dialog?.confirmLabel}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <BottomNav
        activeTab="Profile"
        onSelectTab={handleSelectTab}
        onNewPress={() => router.push('/catalogue')}
      />
    </SafeAreaView>
  );
}

const COLORS = {
  background: '#F7F1E9',
  ink: '#281D1F',
  oxblood: '#7A2033',
  card: '#7A2033',
  cardHighlight: '#893747',
  cream: '#F3E7DF',
  muted: '#9E8D86',
  border: '#E8DAD0',
  white: '#FFFCF8',
  warmTaupe: '#B09E96',
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 18,
  },
  header: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heading: {
    color: COLORS.ink,
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '700',
  },
  settingsButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  profileCard: {
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 17,
    borderRadius: 24,
    backgroundColor: COLORS.card,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1DECE',
    borderWidth: 3,
    borderColor: '#E8C9B6',
  },
  avatarInitials: {
    color: COLORS.oxblood,
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '700',
  },
  editButton: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 27,
    height: 27,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#E8C9B6',
  },
  name: {
    marginTop: 14,
    color: COLORS.white,
    fontFamily: 'serif',
    fontSize: 21,
    fontWeight: '700',
  },
  businessName: {
    marginTop: 4,
    color: '#E9CFCE',
    fontSize: 10,
    textAlign: 'center',
  },
  stats: {
    width: '100%',
    minHeight: 51,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 17,
    borderRadius: 14,
    backgroundColor: COLORS.cardHighlight,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
  },
  statDivider: {
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: '#B65C6C',
  },
  statValue: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  statLabel: {
    marginTop: 2,
    color: '#E8CFCE',
    fontSize: 8,
  },
  accountSection: {
    marginTop: 20,
  },
  sectionLabel: {
    marginBottom: 10,
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  accountCard: {
    overflow: 'hidden',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  accountRow: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  accountIcon: {
    width: 30,
    height: 30,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
    backgroundColor: COLORS.cream,
  },
  accountText: {
    flex: 1,
  },
  accountTitle: {
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '700',
  },
  accountSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 9,
  },
  signOutButton: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5BDB9',
    backgroundColor: COLORS.white,
  },
  signOutText: {
    color: COLORS.oxblood,
    fontSize: 12,
    fontWeight: '700',
  },
  dialogBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(32, 21, 22, 0.42)',
  },
  dialogCard: {
    width: '100%',
    maxWidth: 360,
    padding: 22,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },
  dialogTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  dialogMessage: {
    marginTop: 9,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  dialogActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 22,
  },
  dialogButton: {
    minWidth: 86,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 22,
  },
  cancelButton: {
    backgroundColor: COLORS.cream,
  },
  cancelButtonText: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: COLORS.cream,
  },
  destructiveButton: {
    backgroundColor: COLORS.oxblood,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  confirmButtonTextDark: {
    color: COLORS.oxblood,
  },
});
