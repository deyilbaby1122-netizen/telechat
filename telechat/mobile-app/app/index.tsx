import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getToken } from '../lib/api';

/**
 * Screen 1: Splash Screen — Displays TeleChat logo and routes cleanly
 */
export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const token = await getToken();
      if (token) {
        router.replace('/(drawer)/chat');
        return;
      }
      const onboarded = await AsyncStorage.getItem('telechat_onboarded');
      if (onboarded === 'true') {
        router.replace('/auth');
      } else {
        router.replace('/onboarding');
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Text style={styles.logoLetter}>T</Text>
      </View>
      <Text style={styles.brand}>TeleChat</Text>
      <Text style={styles.tagline}>Your Intelligent AI Assistant</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  logoLetter: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '800',
  },
  brand: {
    color: '#FAFAFA',
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  tagline: {
    color: '#A1A1AA',
    fontSize: 14,
    marginTop: 6,
  },
});
