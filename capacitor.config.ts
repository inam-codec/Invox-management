import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.xotific.billing',
  appName: 'Xotific Billing',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
