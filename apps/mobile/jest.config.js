module.exports = {
  preset: '@react-native/jest-preset',
  setupFilesAfterEnv: ['react-native-gesture-handler/jestSetup'],
  // pnpm resolves packages through node_modules/.pnpm, so allow React
  // Native's preset and polyfills to pass through Babel there as well.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native[^/]*|@react-native(-community)?|@react-navigation|\\.pnpm)/)',
  ],
};
