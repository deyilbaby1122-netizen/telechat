import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { mobileApi, setToken } from '../lib/api';

/**
 * Screen 3: Auth — Login / Sign Up
 */
export default function AuthScreen() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      const res = isSignUp
        ? await mobileApi.register(name.trim(), email.trim(), password)
        : await mobileApi.login(email.trim(), password);
      await setToken(res.token);
      router.replace('/(drawer)/chat');
    } catch (err) {
      Alert.alert(
        'Authentication Error',
        err instanceof Error ? err.message : 'Unable to sign in.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.inner}
      >
        <View style={styles.header}>
          <Text style={styles.title}>
            {isSignUp ? 'Create TeleChat Account' : 'Sign in to TeleChat'}
          </Text>
          <Text style={styles.subtitle}>
            Chat, write code, and build websites across iOS, Android, and Web.
          </Text>
        </View>

        <View style={styles.form}>
          {isSignUp && (
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#71717A"
              value={name}
              onChangeText={setName}
            />
          )}
          <TextInput
            style={styles.input}
            placeholder="Email address"
            placeholderTextColor="#71717A"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password (min 6 characters)"
            placeholderTextColor="#71717A"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Pressable
            style={[styles.button, loading && { opacity: 0.6 }]}
            disabled={loading}
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </Text>
          </Pressable>
        </View>

        <Pressable onPress={() => setIsSignUp((v) => !v)} style={styles.toggle}>
          <Text style={styles.toggleText}>
            {isSignUp
              ? 'Already have an account? Sign In'
              : 'New to TeleChat? Create a free account'}
          </Text>
        </Pressable>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090B' },
  inner: { flex: 1, justifyContent: 'center', padding: 24, gap: 24 },
  header: { gap: 8 },
  title: { color: '#FAFAFA', fontSize: 26, fontWeight: '800' },
  subtitle: { color: '#A1A1AA', fontSize: 14, lineHeight: 20 },
  form: { gap: 12 },
  input: {
    backgroundColor: '#18181B',
    borderWidth: 1,
    borderColor: '#27272A',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: '#FAFAFA',
    fontSize: 15,
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  toggle: { alignItems: 'center', paddingVertical: 8 },
  toggleText: { color: '#60A5FA', fontSize: 14, fontWeight: '600' },
});
