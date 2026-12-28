/// <reference types="@capacitor-firebase/authentication" />

import type { CapacitorConfig } from '@capacitor/cli';

const useNativeGoogleAuth = process.env.VITE_NATIVE_GOOGLE_AUTH === 'true';

const config: CapacitorConfig = {
  appId: 'com.xotific.billing',
  appName: 'Xotific Billing',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  ...(useNativeGoogleAuth
    ? {
        plugins: {
          FirebaseAuthentication: {
            skipNativeAuth: true,
            providers: ['google.com'],
          },
        },
      }
    : {
        android: {
          includePlugins: [],
        },
      }),
};

export default config;
