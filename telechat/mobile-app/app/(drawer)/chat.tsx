import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { mobileApi } from '../../lib/api';
import { useMobileTheme } from '../_layout';

interface MessageItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const MODES = ['chat', 'website', 'code', 'analysis'] as const;

/**
 * Screen 4: Chat — Full Conversation Interface
 */
export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { isDark } = useMobileTheme();
  const [conversationId, setConversationId] = useState<string | undefined>(id);
  const [mode, setMode] = useState<(typeof MODES)[number]>('chat');
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) {
      setConversationId(undefined);
      setMessages([]);
      return;
    }
    mobileApi
      .getConversation(id)
      .then((res) => {
        setConversationId(res.conversation._id);
        setMessages(
          res.conversation.messages.map((m, idx) => ({
            id: `${idx}`,
            role: m.role,
            content: m.content,
          }))
        );
      })
      .catch(() => {});
  }, [id]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const text = input.trim();
    setInput('');
    setMessages((prev) => [
      ...prev,
      { id: `u_${Date.now()}`, role: 'user', content: text },
    ]);
    setLoading(true);
    try {
      const res = await mobileApi.sendMessage({ conversationId, message: text, mode });
      setConversationId(res.conversation._id);
      setMessages((prev) => [
        ...prev,
        { id: `a_${Date.now()}`, role: 'assistant', content: res.reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content: err instanceof Error ? err.message : 'Unable to send message.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: isDark ? '#09090B' : '#FAFAFA' }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      {/* Mode Bar */}
      <View style={styles.modeBar}>
        {MODES.map((m) => (
          <Pressable
            key={m}
            onPress={() => setMode(m)}
            style={[
              styles.modeBtn,
              mode === m && { backgroundColor: '#2563EB' },
            ]}
          >
            <Text style={[styles.modeText, mode === m && { color: '#FFFFFF' }]}>
              {m.toUpperCase()}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: isDark ? '#FAFAFA' : '#09090B' }]}>
              TeleChat AI Assistant
            </Text>
            <Text style={styles.emptySub}>
              Ask a question, write code, or describe a website to generate.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user'
                ? styles.userBubble
                : [
                    styles.aiBubble,
                    {
                      backgroundColor: isDark ? '#18181B' : '#FFFFFF',
                      borderColor: isDark ? '#27272A' : '#E4E4E7',
                    },
                  ],
            ]}
          >
            <Text
              style={{
                color:
                  item.role === 'user'
                    ? '#FFFFFF'
                    : isDark
                    ? '#F4F4F5'
                    : '#18181B',
                fontSize: 15,
                lineHeight: 22,
              }}
            >
              {item.content}
            </Text>
          </View>
        )}
      />

      {loading && <ActivityIndicator style={{ marginBottom: 8 }} color="#2563EB" />}

      <View
        style={[
          styles.composer,
          {
            backgroundColor: isDark ? '#18181B' : '#FFFFFF',
            borderColor: isDark ? '#27272A' : '#E4E4E7',
          },
        ]}
      >
        <TextInput
          style={[styles.input, { color: isDark ? '#FAFAFA' : '#09090B' }]}
          placeholder="Message TeleChat..."
          placeholderTextColor="#71717A"
          value={input}
          onChangeText={setInput}
          multiline
        />
        <Pressable style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  modeBar: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 10 },
  modeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#27272A',
  },
  modeText: { color: '#D4D4D8', fontSize: 11, fontWeight: '700' },
  listContent: { padding: 16, gap: 12, flexGrow: 1 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingTop: 80, gap: 8 },
  emptyTitle: { fontSize: 22, fontWeight: '800' },
  emptySub: { color: '#71717A', fontSize: 14, textAlign: 'center', maxWidth: 260 },
  bubble: { borderRadius: 16, padding: 14, maxWidth: '88%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#2563EB' },
  aiBubble: { alignSelf: 'flex-start', borderWidth: 1 },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    margin: 12,
    padding: 8,
    borderRadius: 16,
    borderWidth: 1,
    gap: 8,
  },
  input: { flex: 1, maxHeight: 110, paddingHorizontal: 8, paddingVertical: 8, fontSize: 15 },
  sendBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  sendText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});
