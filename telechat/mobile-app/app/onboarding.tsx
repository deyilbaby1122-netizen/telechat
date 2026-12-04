import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SLIDES = [
  {
    step: '01',
    title: 'Intelligent AI Conversations',
    body: 'Ask technical questions, draft clear writing, and solve complex tasks in seconds.',
  },
  {
    step: '02',
    title: 'Website Builder & Code',
    body: 'Generate responsive websites and production TypeScript, Python, or React code from your phone.',
  },
  {
    step: '03',
    title: 'Synced Across Web & Mobile',
    body: 'Start a thread on iOS or Android and continue seamlessly inside the TeleChat web workspace.',
  },
];

/**
 * Screen 2: Onboarding — 3 Intro Slides + Get Started
 */
export default function OnboardingScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  const finishOnboarding = async () => {
    await AsyncStorage.setItem('telechat_onboarded', 'true');
    router.replace('/auth');
  };

  const slide = SLIDES[index];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>TeleChat</Text>
        <Pressable onPress={finishOnboarding} hitSlop={12}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.step}>{slide.step}</Text>
        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.body}>{slide.body}</Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => (
            <View
              key={s.step}
              style={[styles.dot, i === index && styles.dotActive]}
            />
          ))}
        </View>

        <Pressable
          style={styles.button}
          onPress={() => {
            if (index < SLIDES.length - 1) setIndex((i) => i + 1);
            else finishOnboarding();
          }}
        >
          <Text style={styles.buttonText}>
            {index < SLIDES.length - 1 ? 'Continue' : 'Get Started'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#09090B', padding: 24, justifyContent: 'space-between' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12 },
  brand: { color: '#FAFAFA', fontSize: 18, fontWeight: '700' },
  skip: { color: '#A1A1AA', fontSize: 14, fontWeight: '600' },
  content: { gap: 14 },
  step: { color: '#3B82F6', fontSize: 14, fontWeight: '700' },
  title: { color: '#FAFAFA', fontSize: 30, fontWeight: '800', lineHeight: 36 },
  body: { color: '#A1A1AA', fontSize: 16, lineHeight: 24 },
  footer: { gap: 20, paddingBottom: 16 },
  dots: { flexDirection: 'row', gap: 8 },
  dot: { width: 8, height: 6, borderRadius: 3, backgroundColor: '#27272A' },
  dotActive: { width: 26, backgroundColor: '#2563EB' },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
