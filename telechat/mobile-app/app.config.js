/**
 * TeleChat Expo App Store & Google Play Store Metadata Configuration
 */
export default ({ config }) => ({
  ...config,
  name: 'TeleChat — AI Assistant',
  slug: 'telechat',
  version: '1.0.0',
  ios: {
    ...config.ios,
    bundleIdentifier: 'com.telechat.app',
    buildNumber: '1',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
      NSCameraUsageDescription:
        'TeleChat uses the camera optionally when you upload photos for AI visual analysis.',
      NSPhotoLibraryUsageDescription:
        'TeleChat accesses your photo library when you attach images to a chat.',
    },
  },
  android: {
    ...config.android,
    package: 'com.telechat.app',
    versionCode: 1,
    permissions: ['INTERNET'],
  },
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL || 'https://api.telechat.app',
    websiteUrl: process.env.EXPO_PUBLIC_WEBSITE_URL || 'https://telechat.app',
    storeMetadata: {
      googlePlay: {
        title: 'TeleChat — AI Assistant & Chat',
        shortDescription:
          'Your intelligent AI assistant. Chat, write code, build websites, and create content instantly.',
        category: 'Productivity',
        keywords:
          'ai,chat,assistant,chatbot,website builder,code generator,ai assistant,smart ai,personal assistant',
      },
      appleAppStore: {
        name: 'TeleChat — AI Assistant',
        subtitle: 'Chat, Build & Create with AI',
        category: 'Productivity',
        keywords:
          'ai,chat,assistant,chatbot,website builder,code generator,smart ai,personal assistant',
      },
    },
  },
});
