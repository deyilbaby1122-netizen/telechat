import React, { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { mobileApi } from '../../lib/api';
import { useMobileTheme } from '../_layout';

/**
 * Screen 5: Sidebar Drawer — New Chat, Conversation History, Website Builder link, Settings
 */
function CustomDrawerContent() {
  const router = useRouter();
  const { isDark } = useMobileTheme();
  const [history, setHistory] = useState<Array<{ _id: string; title: string }>>([]);

  useEffect(() => {
    mobileApi
      .getConversations()
      .then((res) => setHistory(res.conversations || []))
      .catch(() => {});
  }, []);

  const websiteUrl =
    (Constants.expoConfig?.extra?.websiteUrl as string) || 'https://telechat.app';

  return (
    <View style={[styles.drawer, { backgroundColor: isDark ? '#09090B' : '#FFFFFF' }]}>
      <View style={styles.drawerHeader}>
        <Text style={[styles.brand, { color: isDark ? '#FAFAFA' : '#09090B' }]}>
          TeleChat
        </Text>
        <Pressable
          style={styles.newChatBtn}
          onPress={() => router.push('/(drawer)/chat')}
        >
          <Text style={styles.newChatText}>+ New Chat</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.historyList}>
        <Text style={styles.sectionLabel}>History</Text>
        {history.length === 0 ? (
          <Text style={styles.emptyHistory}>No conversations yet.</Text>
        ) : (
          history.map((item) => (
            <Pressable
              key={item._id}
              style={styles.historyItem}
              onPress={() =>
                router.push({ pathname: '/(drawer)/chat', params: { id: item._id } })
              }
            >
              <Text
                numberOfLines={1}
                style={[styles.historyTitle, { color: isDark ? '#E4E4E7' : '#27272A' }]}
              >
                {item.title}
              </Text>
            </Pressable>
          ))
        )}
      </ScrollView>

      <View style={styles.drawerFooter}>
        <Pressable
          style={styles.footerLink}
          onPress={() => Linking.openURL(`${websiteUrl}/app`)}
        >
          <Text style={styles.linkBlue}>Open Web Website Builder</Text>
        </Pressable>
        <Pressable
          style={styles.footerLink}
          onPress={() => router.push('/(drawer)/settings')}
        >
          <Text style={[styles.footerText, { color: isDark ? '#E4E4E7' : '#18181B' }]}>
            Settings
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  const { isDark } = useMobileTheme();
  return (
    <Drawer
      drawerContent={() => <CustomDrawerContent />}
      screenOptions={{
        headerStyle: { backgroundColor: isDark ? '#09090B' : '#FFFFFF' },
        headerTintColor: isDark ? '#FAFAFA' : '#09090B',
      }}
    >
      <Drawer.Screen name="chat" options={{ title: 'TeleChat' }} />
      <Drawer.Screen name="settings" options={{ title: 'Settings' }} />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawer: { flex: 1, paddingTop: 54, paddingHorizontal: 16, paddingBottom: 24 },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  brand: { fontSize: 20, fontWeight: '800' },
  newChatBtn: { backgroundColor: '#2563EB', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  newChatText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  historyList: { flex: 1 },
  sectionLabel: { color: '#71717A', fontSize: 12, fontWeight: '600', marginBottom: 8 },
  emptyHistory: { color: '#71717A', fontSize: 13, paddingVertical: 8 },
  historyItem: { paddingVertical: 10, borderRadius: 8 },
  historyTitle: { fontSize: 14, fontWeight: '500' },
  drawerFooter: { borderTopWidth: 1, borderTopColor: '#27272A', paddingTop: 12, gap: 6 },
  footerLink: { paddingVertical: 10 },
  linkBlue: { color: '#3B82F6', fontSize: 14, fontWeight: '600' },
  footerText: { fontSize: 14, fontWeight: '600' },
});
