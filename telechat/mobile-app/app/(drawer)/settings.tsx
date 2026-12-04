import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { setToken } from '../../lib/api';
import { useMobileTheme } from '../_layout';

/**
 * Screen 6: Settings — Profile, Theme, Language, Subscription, Help
 */
export default function SettingsScreen() {
  const router = useRouter();
  const { isDark, toggleDark, language, setLanguage } = useMobileTheme();
  const websiteUrl =
    (Constants.expoConfig?.extra?.websiteUrl as string) || 'https://telechat.app';

  const handleLogout = async () => {
    await setToken(null);
    router.replace('/auth');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#09090B' : '#FAFAFA' }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.heading, { color: isDark ? '#FAFAFA' : '#09090B' }]}>
        Preferences & Account
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: isDark ? '#18181B' : '#FFFFFF',
            borderColor: isDark ? '#27272A' : '#E4E4E7',
          },
        ]}
      >
        <View style={styles.row}>
          <Text style={[styles.label, { color: isDark ? '#F4F4F5' : '#18181B' }]}>
            Dark Mode
          </Text>
          <Switch value={isDark} onValueChange={toggleDark} />
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: isDark ? '#F4F4F5' : '#18181B' }]}>
            Language
          </Text>
          <Pressable
            onPress={() =>
              setLanguage(language === 'English' ? 'Spanish' : 'English')
            }
          >
            <Text style={styles.valueLink}>{language}</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: isDark ? '#F4F4F5' : '#18181B' }]}>
            Subscription
          </Text>
          <Pressable onPress={() => Linking.openURL(`${websiteUrl}/pricing`)}>
            <Text style={styles.valueLink}>Manage Plan</Text>
          </Pressable>
        </View>

        <View style={styles.row}>
          <Text style={[styles.label, { color: isDark ? '#F4F4F5' : '#18181B' }]}>
            Help Center
          </Text>
          <Pressable onPress={() => Linking.openURL(`${websiteUrl}/contact`)}>
            <Text style={styles.valueLink}>Open Docs</Text>
          </Pressable>
        </View>
      </View>

      <Pressable style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, gap: 20 },
  heading: { fontSize: 22, fontWeight: '800' },
  card: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#27272A22',
  },
  label: { fontSize: 15, fontWeight: '600' },
  valueLink: { color: '#3B82F6', fontSize: 14, fontWeight: '600' },
  logoutBtn: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EF4444',
    paddingVertical: 14,
    alignItems: 'center',
  },
  logoutText: { color: '#EF4444', fontSize: 15, fontWeight: '700' },
});
